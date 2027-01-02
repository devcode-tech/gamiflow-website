import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import {
  PRICING_POINTER_PATH,
  PRICING_SNAPSHOT_PREFIX,
  buildPricingSnapshotPathname,
  isValidWebsiteCtaHref,
  validatePricingPointer,
  validatePricingSnapshot,
  type PricingEnvironment,
  type PricingPointerV1,
  type PricingSnapshot,
} from '../pricing-snapshot'
import {
  resolvePricingBlobConfig,
  resolveRevalidationConfig,
  type PrivatePricingBlobStore,
} from '../pricing-blob-client'
import {
  PricingSnapshotLoadError,
  computeSha256Hex,
  loadAuthoritativePricingForPage,
  loadPricingFromStore,
} from '../pricing-loader'
import {
  createPricingRevalidationHandler,
  signPricingRevalidationPayload,
} from '../pricing-revalidation'

const TEST_SECRET = 'site-w7-test-hmac-secret-minimum-32-chars-8888'
const VALID_STORE_ID = 'store_w7teststore'
const VALID_TOKEN = 'vercel_blob_rw_w7teststore_secret_token_payload_123'

class InMemorySharedPrivateBlobStore implements PrivatePricingBlobStore {
  blobs = new Map<string, { text: string; etag: string }>()
  cachedBlobs = new Map<string, { text: string; etag: string }>()
  etagCounter = 0
  readHistory: Array<{ pathname: string; useCache: boolean }> = []
  simulateReadError: string | null = null

  putDirect(pathname: string, text: string) {
    const etag = `"etag-${++this.etagCounter}"`
    this.blobs.set(pathname, { text, etag })
    this.cachedBlobs.set(pathname, { text, etag })
    return etag
  }

  async getText(pathname: string, options: { useCache: boolean; maxBytes: number }) {
    this.readHistory.push({ pathname, useCache: options.useCache })
    if (this.simulateReadError) {
      throw new Error(this.simulateReadError)
    }
    const source = options.useCache ? this.cachedBlobs : this.blobs
    const entry = source.get(pathname)
    if (!entry) return null
    if (Buffer.byteLength(entry.text, 'utf8') > options.maxBytes) {
      throw new Error(`Blob ${pathname} exceeds ${options.maxBytes} bytes`)
    }
    return { text: entry.text, etag: entry.etag }
  }

  async hasAnySnapshots() {
    for (const key of this.blobs.keys()) {
      if (key.startsWith(PRICING_SNAPSHOT_PREFIX)) return true
    }
    return false
  }

  async putExclusive(pathname: string, body: string) {
    if (this.blobs.has(pathname)) return 'exists' as const
    this.putDirect(pathname, body)
    return 'created' as const
  }

  async putConditional(pathname: string, body: string, expectedEtag: string | null) {
    const existing = this.blobs.get(pathname)
    const currentEtag = existing?.etag ?? null
    if (expectedEtag !== currentEtag) {
      return { ok: false as const, conflict: true as const }
    }
    const etag = this.putDirect(pathname, body)
    return { ok: true as const, etag }
  }
}

function makeSnapshot(plansOverride?: PricingSnapshot['plans']): PricingSnapshot {
  return {
    schemaVersion: 1,
    snapshotVersion: randomUUID(),
    publishedAt: '2026-12-26T12:00:00.000Z',
    plans: plansOverride ?? [
      {
        planKey: 'starter',
        planName: 'Starter',
        planDescription: 'Launch branded interactive campaigns.',
        planVersion: 2,
        currency: 'USD',
        monthlyAmountMinor: 2900,
        annualAmountMinor: 27600,
        monthlyViews: 10000,
        monthlyPlays: 4000,
        activeCampaigns: 3,
        teamSeats: 2,
        activeWebhooks: 1,
        analyticsCadence: 'daily',
        removeBranding: false,
        customRewardEmail: true,
        customSender: false,
        customMediaEnabled: true,
        storageBytesLimit: 104857600,
        websiteEmbedEnabled: true,
        websiteOriginsLimit: 1,
        catalogCollections: ['core', 'pastel_skill'],
        offerGroup: 'recurring',
        displayOrder: 0,
      },
      {
        planKey: 'growth',
        planName: 'Growth',
        planDescription: 'Scale high-conversion playable experiences.',
        planVersion: 4,
        currency: 'USD',
        monthlyAmountMinor: 7900,
        annualAmountMinor: 75600,
        monthlyViews: 50000,
        monthlyPlays: 20000,
        activeCampaigns: 'unlimited',
        teamSeats: 5,
        activeWebhooks: 5,
        analyticsCadence: 'real_time',
        removeBranding: true,
        customRewardEmail: true,
        customSender: true,
        customMediaEnabled: true,
        storageBytesLimit: 1073741824,
        websiteEmbedEnabled: true,
        websiteOriginsLimit: 5,
        catalogCollections: ['core', 'pastel_skill', 'pastel_luck', 'interactive'],
        offerGroup: 'recurring',
        recommended: true,
        featured: true,
        badgeText: 'Recommended',
        displayOrder: 1,
      },
    ],
  }
}

function seedStore(
  store: InMemorySharedPrivateBlobStore,
  snapshot: PricingSnapshot,
  options?: { sequence?: number; environment?: PricingEnvironment; kind?: 'publish' | 'rollback' }
) {
  const body = JSON.stringify(snapshot)
  const sha256 = computeSha256Hex(body)
  const pathname = buildPricingSnapshotPathname(snapshot.snapshotVersion)
  store.putDirect(pathname, body)
  const pointer: PricingPointerV1 = {
    schemaVersion: 1,
    sequence: options?.sequence ?? 1,
    snapshotVersion: snapshot.snapshotVersion,
    snapshotPathname: pathname,
    snapshotSha256: sha256,
    publishedAt: snapshot.publishedAt,
    kind: options?.kind ?? 'publish',
    environment: options?.environment ?? 'qa',
  }
  store.putDirect(PRICING_POINTER_PATH, JSON.stringify(pointer))
  return { pointer, sha256, pathname, body }
}

function buildSignedRevalidationInput(
  pointer: PricingPointerV1,
  options?: {
    secret?: string
    timestampMs?: number
    nonce?: string
    sequenceOverride?: number
    snapshotVersionOverride?: string
    environmentOverride?: PricingEnvironment
    clientIp?: string
  }
) {
  const timestamp = String(options?.timestampMs ?? Date.now())
  const nonce = options?.nonce ?? randomUUID()
  const rawBody = JSON.stringify({
    eventId: randomUUID(),
    operationId: randomUUID(),
    snapshotVersion: options?.snapshotVersionOverride ?? pointer.snapshotVersion,
    sequence: options?.sequenceOverride ?? pointer.sequence,
    publishedAt: pointer.publishedAt,
    kind: pointer.kind,
    environment: options?.environmentOverride ?? pointer.environment,
  })
  const signature = signPricingRevalidationPayload(
    options?.secret ?? TEST_SECRET,
    timestamp,
    nonce,
    rawBody
  )
  return {
    rawBody,
    headers: {
      timestamp,
      nonce,
      signature,
      clientIp: options?.clientIp ?? '203.0.113.10',
    },
  }
}

test('distinguishes genuinely uninitialized store from missing pointer after previous publication', async () => {
  const store = new InMemorySharedPrivateBlobStore()
  const uninit = await loadPricingFromStore(store, 'qa')
  assert.equal(uninit.state, 'uninitialized')
  assert.equal(uninit.snapshot, null)
  assert.equal(uninit.sequence, null)
  assert.equal(store.readHistory[0]?.pathname, PRICING_POINTER_PATH)
  assert.equal(store.readHistory[0]?.useCache, false)

  const snap = makeSnapshot()
  store.putDirect(buildPricingSnapshotPathname(snap.snapshotVersion), JSON.stringify(snap))
  await assert.rejects(
    loadPricingFromStore(store, 'qa'),
    (err: unknown) =>
      err instanceof PricingSnapshotLoadError &&
      err.code === 'PRICING_POINTER_MISSING_AFTER_PUBLISH'
  )
})

test('R1 CONFIG FAILURE HANDLING: distinguishes pre-launch unconfigured environments from invalid or missing production config', async () => {
  // 1. Intentionally unconfigured local / preview environment
  assert.equal(resolvePricingBlobConfig({}).status, 'unconfigured_prelaunch')
  assert.equal(resolvePricingBlobConfig({ VERCEL_ENV: 'preview' }).status, 'unconfigured_prelaunch')

  // 2. Intentionally unconfigured production deploy requires explicit WEBSITE_PRICING_PRELAUNCH=true
  assert.equal(
    resolvePricingBlobConfig({ VERCEL_ENV: 'production', WEBSITE_PRICING_PRELAUNCH: 'true' }).status,
    'unconfigured_prelaunch'
  )
  const prelaunchState = await loadAuthoritativePricingForPage({
    VERCEL_ENV: 'production',
    WEBSITE_PRICING_PRELAUNCH: 'true',
  })
  assert.equal(prelaunchState.state, 'uninitialized')

  // 3. Production release with missing config -> MUST THROW PRICING_CONFIG_INVALID (never overwrite cached ISR pricing!)
  assert.equal(resolvePricingBlobConfig({ VERCEL_ENV: 'production' }).status, 'invalid')
  await assert.rejects(
    loadAuthoritativePricingForPage({ VERCEL_ENV: 'production' }),
    (err: unknown) =>
      err instanceof PricingSnapshotLoadError && err.code === 'PRICING_CONFIG_INVALID'
  )

  // 4. Configured release missing secret, partial store creds, bad token, mismatched env, or fixture enabled on Vercel -> MUST THROW PRICING_CONFIG_INVALID!
  for (const badEnv of [
    { WEBSITE_PRICING_ENABLED: 'true' },
    { WEBSITE_PRICING_BLOB_STORE_ID: VALID_STORE_ID },
    {
      WEBSITE_PRICING_BLOB_STORE_ID: VALID_STORE_ID,
      WEBSITE_PRICING_BLOB_READ_WRITE_TOKEN: 'vercel_blob_rw_wrongstore_123456789',
      WEBSITE_PRICING_ENVIRONMENT: 'production',
      WEBSITE_PRICING_REVALIDATE_SECRET: TEST_SECRET,
    },
    {
      WEBSITE_PRICING_BLOB_STORE_ID: VALID_STORE_ID,
      WEBSITE_PRICING_BLOB_READ_WRITE_TOKEN: VALID_TOKEN,
      WEBSITE_PRICING_ENVIRONMENT: 'qa',
      WEBSITE_PRICING_REVALIDATE_SECRET: TEST_SECRET,
      VERCEL_ENV: 'production',
    },
    {
      WEBSITE_PRICING_BLOB_STORE_ID: VALID_STORE_ID,
      WEBSITE_PRICING_BLOB_READ_WRITE_TOKEN: VALID_TOKEN,
      WEBSITE_PRICING_ENVIRONMENT: 'production',
      WEBSITE_PRICING_REVALIDATE_SECRET: 'too-short',
      VERCEL_ENV: 'production',
    },
    {
      WEBSITE_PRICING_BLOB_STORE_ID: VALID_STORE_ID,
      WEBSITE_PRICING_BLOB_READ_WRITE_TOKEN: VALID_TOKEN,
      WEBSITE_PRICING_ENVIRONMENT: 'production',
      VERCEL_ENV: 'production',
    },
    {
      WEBSITE_PRICING_PRELAUNCH: 'true',
      WEBSITE_PRICING_ENABLED: 'true',
    },
    {
      VERCEL: '1',
      WEBSITE_PRICING_ALLOW_LOCAL_FIXTURE: 'true',
    },
  ]) {
    assert.equal(resolvePricingBlobConfig(badEnv).status, 'invalid', `Expected invalid for ${JSON.stringify(badEnv)}`)
    await assert.rejects(
      loadAuthoritativePricingForPage(badEnv),
      (err: unknown) =>
        err instanceof PricingSnapshotLoadError && err.code === 'PRICING_CONFIG_INVALID'
    )
  }

  // 5. Valid configured production environment
  const validProdEnv = {
    VERCEL_ENV: 'production',
    WEBSITE_PRICING_ENABLED: 'true',
    WEBSITE_PRICING_BLOB_STORE_ID: VALID_STORE_ID,
    WEBSITE_PRICING_BLOB_READ_WRITE_TOKEN: VALID_TOKEN,
    WEBSITE_PRICING_ENVIRONMENT: 'production',
    WEBSITE_PRICING_REVALIDATE_SECRET: TEST_SECRET,
  }
  const prodRes = resolvePricingBlobConfig(validProdEnv)
  assert.equal(prodRes.status, 'configured')
  assert.equal(resolveRevalidationConfig(validProdEnv).status, 'configured')
})

test('loads verified snapshot, supports empty rollback state, and falls back to uncached read on stale snapshot cache', async () => {
  const store = new InMemorySharedPrivateBlobStore()
  const snap = makeSnapshot()
  const seeded = seedStore(store, snap, { sequence: 3, environment: 'qa' })

  store.cachedBlobs.set(seeded.pathname, { text: '{"corrupt":true}', etag: '"stale-cache"' })

  const loaded = await loadPricingFromStore(store, 'qa')
  assert.equal(loaded.state, 'live')
  assert.equal(loaded.sequence, 3)
  assert.equal(loaded.snapshotSha256, seeded.sha256)
  assert.equal(loaded.snapshot?.plans.length, 2)

  const emptySnap = makeSnapshot([])
  seedStore(store, emptySnap, { sequence: 4, environment: 'qa', kind: 'rollback' })
  const loadedEmpty = await loadPricingFromStore(store, 'qa')
  assert.equal(loadedEmpty.state, 'empty')
  assert.equal(loadedEmpty.sequence, 4)
  assert.deepEqual(loadedEmpty.snapshot?.plans, [])
})

test('throws PricingSnapshotLoadError on SHA-256 mismatch, environment mismatch, corrupt JSON, or outage to preserve last-known-good cache', async () => {
  const store = new InMemorySharedPrivateBlobStore()
  const snap = makeSnapshot()
  const seeded = seedStore(store, snap, { sequence: 1, environment: 'qa' })

  await assert.rejects(
    loadPricingFromStore(store, 'production'),
    (err: unknown) =>
      err instanceof PricingSnapshotLoadError && err.code === 'PRICING_POINTER_ENV_MISMATCH'
  )

  const tampered = JSON.stringify({ ...snap, plans: [] })
  store.putDirect(seeded.pathname, tampered)
  await assert.rejects(
    loadPricingFromStore(store, 'qa'),
    (err: unknown) =>
      err instanceof PricingSnapshotLoadError && err.code === 'PRICING_SNAPSHOT_SHA_MISMATCH'
  )

  store.simulateReadError = 'Blob upstream 503'
  await assert.rejects(
    loadPricingFromStore(store, 'qa'),
    (err: unknown) =>
      err instanceof PricingSnapshotLoadError && err.code === 'PRICING_STORAGE_UNAVAILABLE'
  )
})

test('revalidation enforces durable cross-instance replay protection and durable cross-instance rate limits across cold starts', async () => {
  const sharedStore = new InMemorySharedPrivateBlobStore()
  const snap = makeSnapshot()
  const { pointer } = seedStore(sharedStore, snap, { sequence: 2, environment: 'qa' })

  let nowMs = Date.parse('2026-12-26T12:05:00.000Z')
  let revalidateCountA = 0
  let revalidateCountB = 0

  const instanceA = createPricingRevalidationHandler({
    store: sharedStore,
    environment: 'qa',
    revalidateSecret: TEST_SECRET,
    revalidatePricingCache: () => {
      revalidateCountA += 1
    },
    now: () => nowMs,
  })
  const instanceB = createPricingRevalidationHandler({
    store: sharedStore,
    environment: 'qa',
    revalidateSecret: TEST_SECRET,
    revalidatePricingCache: () => {
      revalidateCountB += 1
    },
    now: () => nowMs,
  })

  const sharedNonce = randomUUID()
  const req1 = buildSignedRevalidationInput(pointer, { timestampMs: nowMs, nonce: sharedNonce })
  const res1 = await instanceA(req1)
  assert.equal(res1.status, 200)
  assert.equal(res1.body.ok, true)
  assert.equal(revalidateCountA, 1)

  const replayOnB = await instanceB(req1)
  assert.equal(replayOnB.status, 409)
  assert.equal(replayOnB.body.code, 'REPLAY_DETECTED')
  assert.equal(revalidateCountB, 0)

  for (let i = 0; i < 9; i++) {
    const req = buildSignedRevalidationInput(pointer, { timestampMs: nowMs, clientIp: `203.0.113.${20 + i}` })
    const res = i % 2 === 0 ? await instanceB(req) : await instanceA(req)
    assert.equal(res.status, 200, `Request ${i + 2} should succeed`)
  }
  const instanceC = createPricingRevalidationHandler({
    store: sharedStore,
    environment: 'qa',
    revalidateSecret: TEST_SECRET,
    revalidatePricingCache: () => {},
    now: () => nowMs,
  })
  const overLimit = await instanceC(
    buildSignedRevalidationInput(pointer, { timestampMs: nowMs, clientIp: '203.0.113.99' })
  )
  assert.equal(overLimit.status, 429)
  assert.equal(overLimit.body.code, 'RATE_LIMITED')
  assert.ok(Number(overLimit.headers['Retry-After']) >= 1)

  nowMs += 61_000
  const afterWindow = await instanceC(
    buildSignedRevalidationInput(pointer, { timestampMs: nowMs, clientIp: '203.0.113.99' })
  )
  assert.equal(afterWindow.status, 200)
})

test('revalidation blocks unauthorized requests, expired timestamps, wrong environment, and stale sequence numbers', async () => {
  const store = new InMemorySharedPrivateBlobStore()
  const snap = makeSnapshot()
  const { pointer } = seedStore(store, snap, { sequence: 5, environment: 'production' })

  const nowMs = Date.parse('2026-12-26T12:10:00.000Z')
  let called = 0
  const handler = createPricingRevalidationHandler({
    store,
    environment: 'production',
    revalidateSecret: TEST_SECRET,
    revalidatePricingCache: () => {
      called += 1
    },
    now: () => nowMs,
  })

  const missingAuth = await handler({
    rawBody: '{}',
    headers: { timestamp: null, nonce: null, signature: null },
  })
  assert.equal(missingAuth.status, 401)

  const expired = await handler(
    buildSignedRevalidationInput(pointer, { timestampMs: nowMs - 65_000 })
  )
  assert.equal(expired.status, 401)
  assert.equal(expired.body.code, 'TIMESTAMP_EXPIRED')

  const badSecret = await handler(
    buildSignedRevalidationInput(pointer, {
      timestampMs: nowMs,
      secret: 'wrong-secret-with-more-than-thirty-two-characters',
    })
  )
  assert.equal(badSecret.status, 401)
  assert.equal(badSecret.body.code, 'INVALID_SIGNATURE')

  const wrongEnv = await handler(
    buildSignedRevalidationInput(pointer, { timestampMs: nowMs, environmentOverride: 'qa' })
  )
  assert.equal(wrongEnv.status, 403)
  assert.equal(wrongEnv.body.code, 'ENVIRONMENT_MISMATCH')

  const staleSeq = await handler(
    buildSignedRevalidationInput(pointer, { timestampMs: nowMs, sequenceOverride: 4 })
  )
  assert.equal(staleSeq.status, 409)
  assert.equal(staleSeq.body.code, 'STALE_SEQUENCE')

  const wrongSnap = await handler(
    buildSignedRevalidationInput(pointer, {
      timestampMs: nowMs,
      snapshotVersionOverride: randomUUID(),
    })
  )
  assert.equal(wrongSnap.status, 409)
  assert.equal(wrongSnap.body.code, 'POINTER_MISMATCH')

  const huge = await handler({
    rawBody: 'x'.repeat(5000),
    headers: { timestamp: String(nowMs), nonce: randomUUID(), signature: 'v1=00' },
  })
  assert.equal(huge.status, 413)

  assert.equal(called, 0)
})

test('static architectural & R1 polish invariants: 1h ISR fallback, zero browser fetches, Recommended wording, zero visible UUID/Rev leak', () => {
  const pageSrc = readFileSync(resolve(__dirname, '../../app/page.tsx'), 'utf8')
  const pricingComponentSrc = readFileSync(
    resolve(__dirname, '../../components/templates/smm-agency-landing-page-growlio/Pricing Growlio.tsx'),
    'utf8'
  )

  assert.match(pageSrc, /export const revalidate = 3600/)
  assert.doesNotMatch(pricingComponentSrc, /useEffect/)
  assert.doesNotMatch(pricingComponentSrc, /fetchPricingSnapshot|NEXT_PUBLIC_PRICING_SNAPSHOT_URL/)
  assert.doesNotMatch(pricingComponentSrc, /Most popular/)
  assert.doesNotMatch(pricingComponentSrc, /Rev #/)
  assert.doesNotMatch(pricingComponentSrc, /\{activeSnapshot\.snapshotVersion\}/)
  assert.match(pricingComponentSrc, /'Recommended'/)
  assert.match(pricingComponentSrc, /data-pricing-version=/)
  assert.match(pricingComponentSrc, /data-pricing-sequence=/)
  assert.match(pricingComponentSrc, /data-pricing-sha256=/)
  assert.match(pricingComponentSrc, /data-pricing-state=/)
  assert.match(pricingComponentSrc, /data-pricing-field="plan-name"/)
  assert.match(pricingComponentSrc, /data-pricing-field="plan-price"/)
  assert.match(pricingComponentSrc, /data-pricing-field="plan-billing"/)
  assert.match(pricingComponentSrc, /data-pricing-field="plan-plays"/)
  assert.match(pricingComponentSrc, /data-pricing-field="plan-highlights"/)

  const snap = makeSnapshot()
  assert.equal(validatePricingSnapshot(snap).ok, true)
  const ptrCheck = validatePricingPointer({
    schemaVersion: 1,
    sequence: 1,
    snapshotVersion: snap.snapshotVersion,
    snapshotPathname: buildPricingSnapshotPathname(snap.snapshotVersion),
    snapshotSha256: computeSha256Hex(JSON.stringify(snap)),
    publishedAt: snap.publishedAt,
    kind: 'publish',
    environment: 'qa',
  })
  assert.equal(ptrCheck.ok, true)
})

test('rejects invalid mixed or AppSumo LTD-labelled public pricing snapshot to preserve last-known-good ISR', async () => {
  const store = new InMemorySharedPrivateBlobStore()
  const basePlans = makeSnapshot().plans
  const ltdSnap = makeSnapshot([{ ...basePlans[0], offerGroup: 'appsumo_ltd' }, basePlans[1]])
  seedStore(store, ltdSnap, { sequence: 2, environment: 'qa', kind: 'publish' })
  await assert.rejects(
    () => loadPricingFromStore(store, 'qa'),
    (err: unknown) => err instanceof PricingSnapshotLoadError && err.code === 'PRICING_SNAPSHOT_INVALID'
  )
})

test('rejects marketplace copy in recurring plan fields, including legacy rows without an offer group', () => {
  const [starter] = makeSnapshot().plans
  const blockedCopy = [
    ['planKey', 'starter_appsumo'],
    ['planName', 'Starter — ＡｐｐＳｕｍｏ'],
    ['planDescription', 'One-time payment for full access'],
    ['marketingSummary', 'Lifetime access via AppSumo'],
    ['badgeText', 'L.T.D.'],
    ['ctaLabel', 'Redeem Marketplace License'],
    ['marketingSummary', 'Perpetual access'],
  ] as const

  for (const [field, value] of blockedCopy) {
    const plan = { ...starter, [field]: value }
    const result = validatePricingSnapshot(makeSnapshot([plan]))
    assert.equal(result.ok, false, field)
    if (result.ok === false) assert.match(result.reason, new RegExp(field))

    delete plan.offerGroup
    assert.equal(validatePricingSnapshot(makeSnapshot([plan])).ok, false, `legacy ${field}`)
  }

  const conventionalPlan = {
    ...starter,
    planName: 'Retail Starter',
    marketingSummary: 'For marketplace sellers. Distribute rewards and redeem coupons at the counter.',
    ctaLabel: 'Request Retail Starter access',
  }
  assert.equal(validatePricingSnapshot(makeSnapshot([conventionalPlan])).ok, true)
})

test('pricing CTA destinations allow conventional paths and safe support inquiries', () => {
  const allowed = [
    'mailto:support@gamiflow.com',
    'mailto:support@gamiflow.com?subject=Growth%20Plan%20Onboarding',
    'https://app.gamiflow.com/auth/signup',
    'https://app.gamiflow.com/auth/login',
    'https://gamiflow.com/support',
    'https://www.gamiflow.com/#pricing',
    '#contact',
    '#game-preview',
  ]

  for (const href of allowed) assert.equal(isValidWebsiteCtaHref(href), true, href)

  const blocked = [
    'https://app.gamiflow.com/redeem/appsumo',
    'https://app.gamiflow.com/%72edeem/appsumo',
    'https://app.gamiflow.com/auth/signup?redirect=%2Fredeem%2Fappsumo',
    'https://app.gamiflow.com/auth/signup#lifetime',
    'https://app.gamiflow.com:8443/auth/signup',
    'https://gamiflow.com/marketplace',
    'https://gamiflow.com/support?next=https%3A%2F%2Fexample.invalid',
    'https://dev.gamiflow.com/auth/signup',
    'https://example.invalid/auth/signup',
    'https://app.gamiflow.com@evil.example/auth/signup',
    '#lifetime-offer',
    'mailto:marketplace@gamiflow.com',
    'mailto:support@gamiflow.com?subject=App%53umo%20Offer',
    'mailto:support@gamiflow.com?subject=Growth%0d%0aBcc',
    'mailto:support@gamiflow.com?subject=Growth&body=body',
    'mailto:support@gamiflow.com?subject=bad%ZZ',
  ]

  for (const href of blocked) assert.equal(isValidWebsiteCtaHref(href), false, href)
})

test('invalid content in a verified recurring publication throws to preserve last-known-good ISR', async () => {
  const store = new InMemorySharedPrivateBlobStore()
  const good = makeSnapshot()
  seedStore(store, good, { environment: 'production' })
  const first = await loadPricingFromStore(store, 'production')
  assert.equal(first.state, 'live')
  assert.equal(first.snapshot?.snapshotVersion, good.snapshotVersion)

  const [starter, growth] = good.plans
  const badRows = [
    { ...starter, marketingSummary: 'Lifetime access via AppSumo', ctaLabel: 'Redeem AppSumo license' },
    { ...starter, ctaHref: 'https://app.gamiflow.com/redeem/appsumo' },
  ]
  for (const row of badRows) {
    seedStore(store, makeSnapshot([row, growth]), { environment: 'production', sequence: 2 })
    await assert.rejects(
      () => loadPricingFromStore(store, 'production'),
      (error: unknown) =>
        error instanceof PricingSnapshotLoadError && error.code === 'PRICING_SNAPSHOT_INVALID'
    )
  }

  seedStore(store, good, { environment: 'production', sequence: 3, kind: 'rollback' })
  const rolledBack = await loadPricingFromStore(store, 'production')
  assert.equal(rolledBack.state, 'live')
  assert.equal(rolledBack.snapshot?.snapshotVersion, good.snapshotVersion)
})

test('W20-A dedicated /pricing surface shares authoritative snapshot, revalidation, and truthful paid-only navigation', () => {
  const pricingPageSrc = readFileSync(resolve(__dirname, '../../app/pricing/page.tsx'), 'utf8')
  const revalidateRouteSrc = readFileSync(
    resolve(__dirname, '../../app/api/revalidate/pricing/route.ts'),
    'utf8'
  )
  const revalidationLibSrc = readFileSync(resolve(__dirname, '../../lib/pricing-revalidation.ts'), 'utf8')
  const sitemapSrc = readFileSync(resolve(__dirname, '../../app/sitemap.ts'), 'utf8')
  const siteHeaderSrc = readFileSync(resolve(__dirname, '../../components/SiteHeader.tsx'), 'utf8')
  const footerSrc = readFileSync(
    resolve(__dirname, '../../components/templates/smm-agency-landing-page-growlio/Footer Growlio.tsx'),
    'utf8'
  )

  // /pricing consumes exact same authoritative loader and 1h ISR fallback
  assert.match(pricingPageSrc, /export const revalidate = 3600/)
  assert.match(pricingPageSrc, /loadAuthoritativePricingForPage/)
  assert.match(pricingPageSrc, /PricingGrowlio/)
  assert.match(pricingPageSrc, /canonical:\s*'\/pricing'/)
  assert.match(pricingPageSrc, /\/refund-policy/)
  assert.match(pricingPageSrc, /\/terms/)
  assert.match(pricingPageSrc, /no free plan or free trial/i)
  assert.doesNotMatch(pricingPageSrc, /'@type':\s*'Offer'|"@type":\s*"Offer"/)
  assert.doesNotMatch(pricingPageSrc, /useEffect|fetch\(|NEXT_PUBLIC_PRICING_SNAPSHOT_URL|dodo|instant activation/i)

  // Signed revalidation webhook invalidates both / and /pricing
  assert.match(revalidateRouteSrc, /revalidatePath\('\/',\s*'page'\)/)
  assert.match(revalidateRouteSrc, /revalidatePath\('\/pricing',\s*'page'\)/)
  assert.match(revalidationLibSrc, /'\/pricing'/)

  // Sitemap and navigation include /pricing, Create Account, and Open App
  assert.match(sitemapSrc, /\/pricing/)
  assert.match(siteHeaderSrc, /https:\/\/app\.gamiflow\.com\/auth\/signup/)
  assert.match(siteHeaderSrc, /https:\/\/app\.gamiflow\.com\/auth\/login/)
  assert.match(siteHeaderSrc, /Create Account/)
  assert.match(siteHeaderSrc, /Open App/)
  assert.match(siteHeaderSrc, /href:\s*'\/pricing'/)
  assert.match(footerSrc, /https:\/\/app\.gamiflow\.com\/auth\/signup/)
  assert.match(footerSrc, /https:\/\/app\.gamiflow\.com\/auth\/login/)
  assert.match(footerSrc, /Create Account/)
  assert.match(footerSrc, /href="\/pricing"/)
})
