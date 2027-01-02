import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import {
  MAX_PRICING_POINTER_BYTES,
  PRICING_POINTER_PATH,
  validatePricingPointer,
  validatePricingRevalidationRequest,
  type PricingEnvironment,
} from './pricing-snapshot'
import type { PrivatePricingBlobStore } from './pricing-blob-client'

export const MAX_REVALIDATION_BODY_BYTES = 4096
export const MAX_TIMESTAMP_SKEW_MS = 60_000
export const MAX_REVALIDATIONS_PER_MINUTE = 10
export const MAX_REVALIDATIONS_PER_HOUR = 30
export const MAX_IP_BURST_PER_MINUTE = 30

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const NONCE_PREFIX = 'pricing/v1/revalidation/nonces/'
const RATE_LIMIT_PATH = 'pricing/v1/revalidation/rate-limit-state.json'

interface DurableRateLimitState {
  schemaVersion: 1
  timestampsMs: number[]
}

export interface RevalidationHandlerDeps {
  store: PrivatePricingBlobStore
  environment: PricingEnvironment
  revalidateSecret: string
  revalidatePricingCache: () => Promise<void> | void
  now?: () => number
}

export interface RevalidationHttpInput {
  rawBody: string
  headers: {
    timestamp: string | null
    nonce: string | null
    signature: string | null
    clientIp?: string | null
  }
}

export interface RevalidationHttpResult {
  status: number
  headers: Record<string, string>
  body: Record<string, unknown>
}

export function signPricingRevalidationPayload(
  secret: string,
  timestampMs: string,
  nonce: string,
  rawBody: string
): string {
  const digest = createHmac('sha256', secret)
    .update(`${timestampMs}.${nonce}.${rawBody}`, 'utf8')
    .digest('hex')
  return `v1=${digest}`
}

export function verifyPricingRevalidationSignature(
  secret: string,
  timestampMs: string,
  nonce: string,
  rawBody: string,
  providedSignature: string
): boolean {
  if (!secret || secret.length < 32 || !providedSignature.startsWith('v1=')) return false
  const expected = signPricingRevalidationPayload(secret, timestampMs, nonce, rawBody)
  const expectedBuf = Buffer.from(expected, 'utf8')
  const providedBuf = Buffer.from(providedSignature, 'utf8')
  if (expectedBuf.length !== providedBuf.length) return false
  return timingSafeEqual(expectedBuf, providedBuf)
}

function nonceBlobPath(nonce: string): string {
  const hash = createHash('sha256').update(nonce.toLowerCase(), 'utf8').digest('hex')
  return `${NONCE_PREFIX}${hash}.json`
}

/**
 * Shared durable rate limiter backed by Private Vercel Blob with `ifMatch` CAS.
 * Works consistently across concurrent serverless instances and cold starts.
 */
async function enforceDurableRateLimit(
  store: PrivatePricingBlobStore,
  nowMs: number
): Promise<{ allowed: true } | { allowed: false; retryAfterSeconds: number }> {
  const oneMinuteAgo = nowMs - 60_000
  const oneHourAgo = nowMs - 3_600_000

  for (let attempt = 0; attempt < 6; attempt++) {
    const existing = await store.getText(RATE_LIMIT_PATH, {
      useCache: false,
      maxBytes: 16 * 1024,
    })

    let timestamps: number[] = []
    if (existing) {
      try {
        const parsed = JSON.parse(existing.text) as Partial<DurableRateLimitState>
        if (Array.isArray(parsed.timestampsMs)) {
          timestamps = parsed.timestampsMs.filter(
            (t): t is number => typeof t === 'number' && Number.isFinite(t) && t > oneHourAgo && t <= nowMs + 60_000
          )
        }
      } catch {
        timestamps = []
      }
    }

    const recentMinute = timestamps.filter((t) => t > oneMinuteAgo)
    if (recentMinute.length >= MAX_REVALIDATIONS_PER_MINUTE) {
      const oldestInMinute = Math.min(...recentMinute)
      const retryAfterSeconds = Math.max(1, Math.ceil((oldestInMinute + 60_000 - nowMs) / 1000))
      return { allowed: false, retryAfterSeconds }
    }

    if (timestamps.length >= MAX_REVALIDATIONS_PER_HOUR) {
      const oldestInHour = Math.min(...timestamps)
      const retryAfterSeconds = Math.max(1, Math.ceil((oldestInHour + 3_600_000 - nowMs) / 1000))
      return { allowed: false, retryAfterSeconds }
    }

    const nextState: DurableRateLimitState = {
      schemaVersion: 1,
      timestampsMs: [...timestamps, nowMs].slice(-MAX_REVALIDATIONS_PER_HOUR),
    }

    const write = await store.putConditional(
      RATE_LIMIT_PATH,
      JSON.stringify(nextState),
      existing?.etag ?? null
    )
    if (write.ok) {
      return { allowed: true }
    }
    // CAS conflict with another serverless instance -> re-read and retry cleanly.
  }

  return { allowed: false, retryAfterSeconds: 5 }
}

/**
 * Creates a replay-safe, environment-bound, durably rate-limited pricing
 * revalidation handler.
 *
 * Notice:
 * - Nonce uniqueness is enforced durably in Private Blob (`allowOverwrite: false`,
 *   `ttlDays: 1`), so replays are blocked across ALL serverless instances and cold starts.
 * - Authenticated rate limits are enforced durably in Private Blob via `ifMatch` CAS.
 * - A lightweight per-instance IP burst map shields against unauthenticated flood traffic
 *   before touching Private Blob.
 */
export function createPricingRevalidationHandler(deps: RevalidationHandlerDeps) {
  const nowFn = deps.now ?? (() => Date.now())
  const ipBurstMap = new Map<string, number[]>()

  function checkProcessIpBurst(ip: string, nowMs: number): boolean {
    const cutoff = nowMs - 60_000
    const recent = (ipBurstMap.get(ip) ?? []).filter((t) => t > cutoff)
    if (recent.length >= MAX_IP_BURST_PER_MINUTE) {
      ipBurstMap.set(ip, recent)
      return false
    }
    recent.push(nowMs)
    ipBurstMap.set(ip, recent)
    if (ipBurstMap.size > 500) {
      // Bound process-local map memory
      const firstKey = ipBurstMap.keys().next().value
      if (firstKey) ipBurstMap.delete(firstKey)
    }
    return true
  }

  return async function handleRevalidation(input: RevalidationHttpInput): Promise<RevalidationHttpResult> {
    const baseHeaders: Record<string, string> = { 'Cache-Control': 'no-store' }
    const nowMs = nowFn()

    // 1. Body size bound
    if (Buffer.byteLength(input.rawBody, 'utf8') > MAX_REVALIDATION_BODY_BYTES) {
      return {
        status: 413,
        headers: baseHeaders,
        body: { ok: false, code: 'PAYLOAD_TOO_LARGE' },
      }
    }

    // 2. Process-local unauthenticated IP burst shield
    const clientIp = (input.headers.clientIp ?? 'unknown').trim() || 'unknown'
    if (!checkProcessIpBurst(clientIp, nowMs)) {
      return {
        status: 429,
        headers: { ...baseHeaders, 'Retry-After': '60' },
        body: { ok: false, code: 'RATE_LIMITED' },
      }
    }

    // 3. Required authentication headers
    const timestamp = input.headers.timestamp?.trim() ?? ''
    const nonce = input.headers.nonce?.trim() ?? ''
    const signature = input.headers.signature?.trim() ?? ''

    if (!timestamp || !nonce || !signature || !UUID_RE.test(nonce)) {
      return {
        status: 401,
        headers: baseHeaders,
        body: { ok: false, code: 'UNAUTHORIZED' },
      }
    }

    // 4. Timestamp freshness window (<= 60 seconds)
    const parsedTs = Number(timestamp)
    if (!Number.isFinite(parsedTs) || Math.abs(nowMs - parsedTs) > MAX_TIMESTAMP_SKEW_MS) {
      return {
        status: 401,
        headers: baseHeaders,
        body: { ok: false, code: 'TIMESTAMP_EXPIRED' },
      }
    }

    // 5. HMAC-SHA256 signature verification (timingSafeEqual)
    if (
      !verifyPricingRevalidationSignature(
        deps.revalidateSecret,
        timestamp,
        nonce,
        input.rawBody,
        signature
      )
    ) {
      return {
        status: 401,
        headers: baseHeaders,
        body: { ok: false, code: 'INVALID_SIGNATURE' },
      }
    }

    // 6. Strict payload schema validation
    let parsedJson: unknown
    try {
      parsedJson = JSON.parse(input.rawBody)
    } catch {
      return {
        status: 400,
        headers: baseHeaders,
        body: { ok: false, code: 'INVALID_PAYLOAD' },
      }
    }

    const validated = validatePricingRevalidationRequest(parsedJson)
    if (validated.ok === false) {
      return {
        status: 400,
        headers: baseHeaders,
        body: {
          ok: false,
          code: 'INVALID_PAYLOAD',
          detail: 'reason' in validated ? validated.reason : 'Invalid revalidation payload.',
        },
      }
    }
    const payload = validated.request

    // 7. Strict QA vs Production environment isolation
    if (payload.environment !== deps.environment) {
      return {
        status: 403,
        headers: baseHeaders,
        body: { ok: false, code: 'ENVIRONMENT_MISMATCH' },
      }
    }

    // 8. Durable cross-instance replay protection (Private Blob exclusive create)
    // Checked before consuming a durable rate-limit token so replayed callbacks
    // cannot exhaust legitimate publication quota.
    const nonceResult = await deps.store.putExclusive(
      nonceBlobPath(nonce),
      JSON.stringify({
        nonce,
        eventId: payload.eventId,
        operationId: payload.operationId,
        recordedAt: new Date(nowMs).toISOString(),
      }),
      { ttlDays: 1 }
    )
    if (nonceResult === 'exists') {
      return {
        status: 409,
        headers: baseHeaders,
        body: { ok: false, code: 'REPLAY_DETECTED' },
      }
    }

    // 9. Durable cross-instance rate limit (Private Blob CAS)
    const rate = await enforceDurableRateLimit(deps.store, nowMs)
    if (rate.allowed === false) {
      const retryAfter = 'retryAfterSeconds' in rate ? rate.retryAfterSeconds : 5
      return {
        status: 429,
        headers: { ...baseHeaders, 'Retry-After': String(retryAfter) },
        body: { ok: false, code: 'RATE_LIMITED' },
      }
    }

    // 10. Authoritative uncached pointer check: block stale sequences & mismatches
    const pointerBlob = await deps.store.getText(PRICING_POINTER_PATH, {
      useCache: false,
      maxBytes: MAX_PRICING_POINTER_BYTES,
    })
    if (!pointerBlob) {
      return {
        status: 409,
        headers: baseHeaders,
        body: { ok: false, code: 'POINTER_NOT_FOUND' },
      }
    }

    let pointerJson: unknown
    try {
      pointerJson = JSON.parse(pointerBlob.text)
    } catch {
      return {
        status: 500,
        headers: baseHeaders,
        body: { ok: false, code: 'POINTER_INVALID' },
      }
    }

    const pointerCheck = validatePricingPointer(pointerJson)
    if (!pointerCheck.ok) {
      return {
        status: 500,
        headers: baseHeaders,
        body: { ok: false, code: 'POINTER_INVALID' },
      }
    }
    const currentPointer = pointerCheck.pointer

    if (currentPointer.environment !== deps.environment) {
      return {
        status: 403,
        headers: baseHeaders,
        body: { ok: false, code: 'ENVIRONMENT_MISMATCH' },
      }
    }

    if (payload.sequence < currentPointer.sequence) {
      return {
        status: 409,
        headers: baseHeaders,
        body: {
          ok: false,
          code: 'STALE_SEQUENCE',
          currentSequence: currentPointer.sequence,
        },
      }
    }

    if (
      payload.sequence !== currentPointer.sequence ||
      payload.snapshotVersion !== currentPointer.snapshotVersion
    ) {
      return {
        status: 409,
        headers: baseHeaders,
        body: {
          ok: false,
          code: 'POINTER_MISMATCH',
          currentSequence: currentPointer.sequence,
          currentSnapshotVersion: currentPointer.snapshotVersion,
        },
      }
    }

    // 11. Trigger Next.js on-demand ISR cache revalidation
    await deps.revalidatePricingCache()

    return {
      status: 200,
      headers: baseHeaders,
      body: {
        ok: true,
        revalidated: ['/', '/pricing', 'pricing-snapshot'],
        sequence: currentPointer.sequence,
        snapshotVersion: currentPointer.snapshotVersion,
        environment: deps.environment,
      },
    }
  }
}
