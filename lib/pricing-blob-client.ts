import { readFile } from 'node:fs/promises'
import {
  BlobPreconditionFailedError,
  get,
  list,
  put,
} from '@vercel/blob'
import {
  PRICING_POINTER_PATH,
  PRICING_SNAPSHOT_PREFIX,
  type PricingEnvironment,
} from './pricing-snapshot'

export interface PrivateBlobTextResult {
  text: string
  etag: string
}

export interface PrivatePricingBlobStore {
  getText(
    pathname: string,
    options: { useCache: boolean; maxBytes: number }
  ): Promise<PrivateBlobTextResult | null>
  hasAnySnapshots(): Promise<boolean>
  putExclusive(
    pathname: string,
    body: string,
    options?: { ttlDays?: number }
  ): Promise<'created' | 'exists'>
  putConditional(
    pathname: string,
    body: string,
    expectedEtag: string | null
  ): Promise<{ ok: true; etag: string } | { ok: false; conflict: true }>
}

export interface ConfiguredPricingServerEnv {
  storeId: string
  token: string
  environment: PricingEnvironment
  revalidateSecret: string
}

export type PricingBlobConfigResolution =
  | {
      status: 'configured'
      storeId: string
      token: string
      environment: PricingEnvironment
      revalidateSecret: string | null
    }
  | {
      status: 'unconfigured_prelaunch'
      reason: string
    }
  | {
      status: 'invalid'
      reason: string
    }

export type RevalidationConfigResolution =
  | { status: 'configured'; config: ConfiguredPricingServerEnv }
  | { status: 'unconfigured_prelaunch'; reason: string }
  | { status: 'invalid'; reason: string }

async function readBoundedStreamText(
  stream: ReadableStream<Uint8Array>,
  maxBytes: number
): Promise<string> {
  const reader = stream.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value) continue
      total += value.byteLength
      if (total > maxBytes) {
        throw new Error(`Private pricing blob exceeds ${maxBytes} bytes`)
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }
  const merged = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    merged.set(chunk, offset)
    offset += chunk.byteLength
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(merged)
}

export function resolvePricingEnvironment(): PricingEnvironment | null {
  const explicit = process.env.WEBSITE_PRICING_ENVIRONMENT?.trim().toLowerCase()
  if (explicit === 'qa' || explicit === 'production') return explicit
  if (process.env.VERCEL_ENV === 'production') return 'production'
  if (process.env.VERCEL_ENV === 'preview' || process.env.VERCEL_ENV === 'development') return 'qa'
  return null
}

/**
 * Resolves server-side Private Blob pricing configuration with fail-closed semantics:
 * - Returns `unconfigured_prelaunch` ONLY when ALL pricing variables are absent AND
 *   either non-production OR `WEBSITE_PRICING_PRELAUNCH=true` is explicitly declared.
 * - Returns `invalid` (causing SSR loader to throw `PRICING_CONFIG_INVALID`) whenever
 *   configuration is partial, malformed, environment-mismatched, or missing in a
 *   configured/production release. Invalid config never silently overwrites cached pricing.
 */
export function resolvePricingBlobConfig(
  env: Record<string, string | undefined> = process.env
): PricingBlobConfigResolution {
  const storeIdRaw = env.WEBSITE_PRICING_BLOB_STORE_ID?.trim() ?? ''
  const tokenRaw = env.WEBSITE_PRICING_BLOB_READ_WRITE_TOKEN?.trim() ?? ''
  const envRaw = env.WEBSITE_PRICING_ENVIRONMENT?.trim().toLowerCase() ?? ''
  const secretRaw = env.WEBSITE_PRICING_REVALIDATE_SECRET?.trim() ?? ''
  const enabledRaw = env.WEBSITE_PRICING_ENABLED?.trim().toLowerCase() ?? ''
  const prelaunchRaw = env.WEBSITE_PRICING_PRELAUNCH?.trim().toLowerCase() ?? ''
  const fixtureRaw = env.WEBSITE_PRICING_ALLOW_LOCAL_FIXTURE?.trim().toLowerCase() ?? ''
  const legacyUrlRaw = env.NEXT_PUBLIC_PRICING_SNAPSHOT_URL?.trim() ?? ''
  const vercelEnv = env.VERCEL_ENV?.trim().toLowerCase() ?? ''
  const onVercel = Boolean(env.VERCEL)

  if ((onVercel || vercelEnv === 'production') && fixtureRaw === 'true') {
    return {
      status: 'invalid',
      reason: 'WEBSITE_PRICING_ALLOW_LOCAL_FIXTURE cannot be enabled in Vercel or production environments.',
    }
  }

  if (enabledRaw && enabledRaw !== 'true' && enabledRaw !== 'false') {
    return { status: 'invalid', reason: 'WEBSITE_PRICING_ENABLED must be "true" or "false" when set.' }
  }
  if (prelaunchRaw && prelaunchRaw !== 'true' && prelaunchRaw !== 'false') {
    return { status: 'invalid', reason: 'WEBSITE_PRICING_PRELAUNCH must be "true" or "false" when set.' }
  }
  if (enabledRaw === 'true' && prelaunchRaw === 'true') {
    return { status: 'invalid', reason: 'WEBSITE_PRICING_ENABLED=true conflicts with WEBSITE_PRICING_PRELAUNCH=true.' }
  }

  if (envRaw && envRaw !== 'qa' && envRaw !== 'production') {
    return { status: 'invalid', reason: 'WEBSITE_PRICING_ENVIRONMENT must be "qa" or "production".' }
  }
  if (vercelEnv === 'production' && envRaw === 'qa') {
    return { status: 'invalid', reason: 'WEBSITE_PRICING_ENVIRONMENT="qa" is forbidden when VERCEL_ENV="production".' }
  }
  if (vercelEnv === 'preview' && envRaw === 'production') {
    return { status: 'invalid', reason: 'WEBSITE_PRICING_ENVIRONMENT="production" is forbidden on preview deployments.' }
  }

  const anyStoreOrSecretVar = Boolean(storeIdRaw || tokenRaw || envRaw || secretRaw)
  if (enabledRaw === 'false' && anyStoreOrSecretVar) {
    return {
      status: 'invalid',
      reason: 'WEBSITE_PRICING_ENABLED=false conflicts with partially set pricing credentials.',
    }
  }

  if (!anyStoreOrSecretVar && enabledRaw !== 'true') {
    if (vercelEnv === 'production' && prelaunchRaw !== 'true') {
      return {
        status: 'invalid',
        reason:
          'Pricing configuration is missing in production release (configure WEBSITE_PRICING_BLOB_* env vars or set WEBSITE_PRICING_PRELAUNCH=true if pre-launch).',
      }
    }
    return {
      status: 'unconfigured_prelaunch',
      reason: 'Intentionally unconfigured pre-launch pricing environment.',
    }
  }

  if (legacyUrlRaw) {
    // Allow legacy var cleanup warning check? No error, just validate the W7 store strictly.
  }

  const storeId = storeIdRaw.replace(/^store_/, '').trim()
  if (!storeId || !/^[A-Za-z0-9-]+$/.test(storeId)) {
    return { status: 'invalid', reason: 'WEBSITE_PRICING_BLOB_STORE_ID is missing or invalid.' }
  }

  const requiredTokenPrefix = `vercel_blob_rw_${storeId}_`
  if (!tokenRaw || !tokenRaw.startsWith(requiredTokenPrefix) || tokenRaw.length <= requiredTokenPrefix.length + 8) {
    return {
      status: 'invalid',
      reason: 'WEBSITE_PRICING_BLOB_READ_WRITE_TOKEN is missing or does not match WEBSITE_PRICING_BLOB_STORE_ID.',
    }
  }

  const resolvedEnv: PricingEnvironment | null =
    envRaw === 'qa' || envRaw === 'production'
      ? envRaw
      : vercelEnv === 'production'
        ? 'production'
        : vercelEnv === 'preview' || vercelEnv === 'development'
          ? 'qa'
          : null

  if (!resolvedEnv) {
    return {
      status: 'invalid',
      reason: 'WEBSITE_PRICING_ENVIRONMENT must be set explicitly ("qa" or "production").',
    }
  }

  if (secretRaw && secretRaw.length < 32) {
    return {
      status: 'invalid',
      reason: 'WEBSITE_PRICING_REVALIDATE_SECRET must be at least 32 characters when provided.',
    }
  }

  if ((vercelEnv === 'production' || enabledRaw === 'true') && !secretRaw) {
    return {
      status: 'invalid',
      reason: 'WEBSITE_PRICING_REVALIDATE_SECRET is required in configured/production releases.',
    }
  }

  return {
    status: 'configured',
    storeId: storeId.toLowerCase(),
    token: tokenRaw,
    environment: resolvedEnv,
    revalidateSecret: secretRaw || null,
  }
}

export function resolveRevalidationConfig(
  env: Record<string, string | undefined> = process.env
): RevalidationConfigResolution {
  const resolution = resolvePricingBlobConfig(env)
  if (resolution.status !== 'configured') return resolution
  if (!resolution.revalidateSecret || resolution.revalidateSecret.length < 32) {
    return {
      status: 'invalid',
      reason: 'WEBSITE_PRICING_REVALIDATE_SECRET must be at least 32 characters.',
    }
  }
  return {
    status: 'configured',
    config: {
      storeId: resolution.storeId,
      token: resolution.token,
      environment: resolution.environment,
      revalidateSecret: resolution.revalidateSecret,
    },
  }
}

export function getConfiguredPricingBlobConfig(): {
  storeId: string
  token: string
  environment: PricingEnvironment
} | null {
  const resolution = resolvePricingBlobConfig()
  if (resolution.status !== 'configured') return null
  return {
    storeId: resolution.storeId,
    token: resolution.token,
    environment: resolution.environment,
  }
}

export function getConfiguredRevalidationConfig(): ConfiguredPricingServerEnv | null {
  const resolution = resolveRevalidationConfig()
  return resolution.status === 'configured' ? resolution.config : null
}

/**
 * Production & QA Private Vercel Blob adapter (@vercel/blob@3.0.0).
 * Enforces `access: 'private'` and store-bound credentials.
 */
export function createVercelPrivateBlobStore(token: string): PrivatePricingBlobStore {
  return {
    async getText(pathname, { useCache, maxBytes }) {
      const result = await get(pathname, {
        token,
        access: 'private',
        useCache,
        abortSignal: AbortSignal.timeout(5000),
      })
      if (!result) return null
      if (result.statusCode !== 200 || !result.stream) {
        throw new Error(`Unexpected private Blob response (${result.statusCode}) for ${pathname}`)
      }
      const text = await readBoundedStreamText(result.stream, maxBytes)
      return { text, etag: result.blob.etag }
    },

    async hasAnySnapshots() {
      const listed = await list({
        token,
        prefix: PRICING_SNAPSHOT_PREFIX,
        limit: 1,
        abortSignal: AbortSignal.timeout(5000),
      })
      return listed.blobs.length > 0
    },

    async putExclusive(pathname, body, options) {
      try {
        await put(pathname, body, {
          token,
          access: 'private',
          contentType: 'application/json',
          addRandomSuffix: false,
          allowOverwrite: false,
          ...(options?.ttlDays ? { ttlDays: options.ttlDays } : {}),
          abortSignal: AbortSignal.timeout(5000),
        })
        return 'created'
      } catch (error) {
        const msg = error instanceof Error ? error.message.toLowerCase() : ''
        if (
          error instanceof BlobPreconditionFailedError ||
          msg.includes('already exists') ||
          msg.includes('overwrite') ||
          msg.includes('412') ||
          msg.includes('409')
        ) {
          return 'exists'
        }
        throw error
      }
    },

    async putConditional(pathname, body, expectedEtag) {
      try {
        const result = await put(pathname, body, {
          token,
          access: 'private',
          contentType: 'application/json',
          cacheControlMaxAge: 0,
          addRandomSuffix: false,
          allowOverwrite: expectedEtag !== null,
          ifMatch: expectedEtag ?? undefined,
          abortSignal: AbortSignal.timeout(5000),
        })
        return { ok: true, etag: result.etag }
      } catch (error) {
        const msg = error instanceof Error ? error.message.toLowerCase() : ''
        if (
          error instanceof BlobPreconditionFailedError ||
          msg.includes('precondition') ||
          msg.includes('already exists') ||
          msg.includes('412')
        ) {
          return { ok: false, conflict: true }
        }
        throw error
      }
    },
  }
}

/**
 * Local-only read-only fixture store for offline SSR verification & screenshots.
 * Strictly disabled whenever process.env.VERCEL is present or VERCEL_ENV=production.
 */
export function getLocalFixtureBlobStore(): {
  store: PrivatePricingBlobStore
  environment: PricingEnvironment
} | null {
  if (process.env.VERCEL || process.env.VERCEL_ENV === 'production') return null
  if (process.env.WEBSITE_PRICING_ALLOW_LOCAL_FIXTURE !== 'true') return null
  const fixturePath = process.env.WEBSITE_PRICING_LOCAL_FIXTURE_FILE?.trim()
  if (!fixturePath) {
    throw new Error('WEBSITE_PRICING_LOCAL_FIXTURE_FILE must be set when WEBSITE_PRICING_ALLOW_LOCAL_FIXTURE=true')
  }
  const environment = resolvePricingEnvironment() ?? 'qa'

  async function readFixture(): Promise<{
    pointer: Record<string, unknown> | null
    snapshots: Record<string, string>
  }> {
    const raw = await readFile(fixturePath!, 'utf8')
    return JSON.parse(raw) as {
      pointer: Record<string, unknown> | null
      snapshots: Record<string, string>
    }
  }

  return {
    environment,
    store: {
      async getText(pathname) {
        const fixture = await readFixture()
        if (pathname === PRICING_POINTER_PATH) {
          if (!fixture.pointer) return null
          return { text: JSON.stringify(fixture.pointer), etag: '"local-fixture"' }
        }
        const snap = fixture.snapshots[pathname]
        if (typeof snap !== 'string') return null
        return { text: snap, etag: '"local-fixture-snap"' }
      },
      async hasAnySnapshots() {
        const fixture = await readFixture()
        return Object.keys(fixture.snapshots ?? {}).length > 0
      },
      async putExclusive() {
        throw new Error('Local fixture store is read-only')
      },
      async putConditional() {
        throw new Error('Local fixture store is read-only')
      },
    },
  }
}
