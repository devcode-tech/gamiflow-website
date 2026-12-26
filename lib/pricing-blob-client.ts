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

export function getConfiguredPricingBlobConfig(): {
  storeId: string
  token: string
  environment: PricingEnvironment
} | null {
  const storeId = process.env.WEBSITE_PRICING_BLOB_STORE_ID?.replace(/^store_/, '').trim()
  const token = process.env.WEBSITE_PRICING_BLOB_READ_WRITE_TOKEN?.trim()
  const environment = resolvePricingEnvironment()

  if (
    !storeId ||
    !/^[A-Za-z0-9-]+$/.test(storeId) ||
    !token?.startsWith(`vercel_blob_rw_${storeId}_`) ||
    !environment
  ) {
    return null
  }
  return { storeId: storeId.toLowerCase(), token, environment }
}

export function getConfiguredRevalidationConfig(): ConfiguredPricingServerEnv | null {
  const blob = getConfiguredPricingBlobConfig()
  const revalidateSecret = process.env.WEBSITE_PRICING_REVALIDATE_SECRET?.trim()
  if (!blob || !revalidateSecret || revalidateSecret.length < 32) {
    return null
  }
  return { ...blob, revalidateSecret }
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
        // @vercel/blob throws BlobError when allowOverwrite:false collides with an existing blob.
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
 * Strictly disabled whenever process.env.VERCEL is present or opt-in flag is absent.
 */
export function getLocalFixtureBlobStore(): {
  store: PrivatePricingBlobStore
  environment: PricingEnvironment
} | null {
  if (process.env.VERCEL) return null
  if (process.env.WEBSITE_PRICING_ALLOW_LOCAL_FIXTURE !== 'true') return null
  const fixturePath = process.env.WEBSITE_PRICING_LOCAL_FIXTURE_FILE?.trim()
  if (!fixturePath) return null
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
