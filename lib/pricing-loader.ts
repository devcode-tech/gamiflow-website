import { createHash } from 'node:crypto'
import {
  MAX_PRICING_POINTER_BYTES,
  MAX_PRICING_SNAPSHOT_BYTES,
  PRICING_POINTER_PATH,
  validatePricingPointer,
  validatePricingSnapshot,
  type LoadedPricingState,
  type PricingEnvironment,
} from './pricing-snapshot'
import {
  createVercelPrivateBlobStore,
  getConfiguredPricingBlobConfig,
  getLocalFixtureBlobStore,
  type PrivatePricingBlobStore,
} from './pricing-blob-client'

export type PricingLoadErrorCode =
  | 'PRICING_POINTER_MISSING_AFTER_PUBLISH'
  | 'PRICING_POINTER_INVALID'
  | 'PRICING_POINTER_ENV_MISMATCH'
  | 'PRICING_SNAPSHOT_MISSING'
  | 'PRICING_SNAPSHOT_SHA_MISMATCH'
  | 'PRICING_SNAPSHOT_INVALID'
  | 'PRICING_STORAGE_UNAVAILABLE'

export class PricingSnapshotLoadError extends Error {
  constructor(
    readonly code: PricingLoadErrorCode,
    message: string
  ) {
    super(message)
    this.name = 'PricingSnapshotLoadError'
  }
}

export function computeSha256Hex(rawUtf8: string): string {
  return createHash('sha256').update(rawUtf8, 'utf8').digest('hex')
}

/**
 * Loads the authoritative pricing snapshot from dedicated private Blob storage.
 *
 * Critical W7 Reliability & Last-Known-Good Contract:
 * 1. Pointer (`pricing/v1/current.json`) is ALWAYS read with `useCache: false`.
 * 2. Distinguishes a genuinely uninitialized store (`current.json` absent AND
 *    zero blobs under `pricing/v1/snapshots/`) from missing/corrupt data after
 *    a previous publication (`current.json` absent while snapshots exist -> THROWS).
 * 3. Verifies `pointer.environment === expectedEnvironment`, SHA-256 digest,
 *    strict v1 schema, and version/timestamp agreement.
 * 4. THROWS `PricingSnapshotLoadError` on ANY corruption, integrity failure,
 *    or storage outage so Next.js 15 ISR preserves the last-known-good cached HTML.
 */
export async function loadPricingFromStore(
  store: PrivatePricingBlobStore,
  expectedEnvironment: PricingEnvironment
): Promise<LoadedPricingState> {
  let pointerBlob
  try {
    pointerBlob = await store.getText(PRICING_POINTER_PATH, {
      useCache: false,
      maxBytes: MAX_PRICING_POINTER_BYTES,
    })
  } catch (error) {
    throw new PricingSnapshotLoadError(
      'PRICING_STORAGE_UNAVAILABLE',
      error instanceof Error ? error.message : 'Unable to read authoritative pricing pointer.'
    )
  }

  if (!pointerBlob) {
    let hasHistory = false
    try {
      hasHistory = await store.hasAnySnapshots()
    } catch (error) {
      throw new PricingSnapshotLoadError(
        'PRICING_STORAGE_UNAVAILABLE',
        error instanceof Error ? error.message : 'Unable to inspect historical pricing snapshots.'
      )
    }

    if (hasHistory) {
      throw new PricingSnapshotLoadError(
        'PRICING_POINTER_MISSING_AFTER_PUBLISH',
        'Authoritative pricing pointer is missing even though historical snapshots exist; preserving last-known-good cache.'
      )
    }

    return {
      state: 'uninitialized',
      snapshot: null,
      sequence: null,
      snapshotSha256: null,
      pointer: null,
    }
  }

  let parsedPointerJson: unknown
  try {
    parsedPointerJson = JSON.parse(pointerBlob.text)
  } catch {
    throw new PricingSnapshotLoadError('PRICING_POINTER_INVALID', 'Authoritative pointer is not valid JSON.')
  }

  const pointerValidation = validatePricingPointer(parsedPointerJson)
  if (pointerValidation.ok === false) {
    throw new PricingSnapshotLoadError(
      'PRICING_POINTER_INVALID',
      'reason' in pointerValidation ? pointerValidation.reason : 'Invalid pricing pointer.'
    )
  }
  const { pointer } = pointerValidation

  if (pointer.environment !== expectedEnvironment) {
    throw new PricingSnapshotLoadError(
      'PRICING_POINTER_ENV_MISMATCH',
      `Pointer environment "${pointer.environment}" does not match website environment "${expectedEnvironment}".`
    )
  }

  // Immutable snapshot read: prefer edge cache, retry uncached on miss or SHA mismatch.
  let snapshotBlob = null
  try {
    snapshotBlob = await store.getText(pointer.snapshotPathname, {
      useCache: true,
      maxBytes: MAX_PRICING_SNAPSHOT_BYTES,
    })
  } catch {
    snapshotBlob = null
  }

  if (!snapshotBlob || computeSha256Hex(snapshotBlob.text) !== pointer.snapshotSha256) {
    try {
      snapshotBlob = await store.getText(pointer.snapshotPathname, {
        useCache: false,
        maxBytes: MAX_PRICING_SNAPSHOT_BYTES,
      })
    } catch (error) {
      throw new PricingSnapshotLoadError(
        'PRICING_STORAGE_UNAVAILABLE',
        error instanceof Error ? error.message : 'Unable to read immutable pricing snapshot.'
      )
    }
  }

  if (!snapshotBlob) {
    throw new PricingSnapshotLoadError(
      'PRICING_SNAPSHOT_MISSING',
      `Authoritative snapshot blob ${pointer.snapshotPathname} was not found.`
    )
  }

  const actualSha256 = computeSha256Hex(snapshotBlob.text)
  if (actualSha256 !== pointer.snapshotSha256) {
    throw new PricingSnapshotLoadError(
      'PRICING_SNAPSHOT_SHA_MISMATCH',
      'Immutable pricing snapshot failed SHA-256 integrity verification.'
    )
  }

  let parsedSnapshotJson: unknown
  try {
    parsedSnapshotJson = JSON.parse(snapshotBlob.text)
  } catch {
    throw new PricingSnapshotLoadError('PRICING_SNAPSHOT_INVALID', 'Pricing snapshot is not valid JSON.')
  }

  const snapshotValidation = validatePricingSnapshot(parsedSnapshotJson)
  if (snapshotValidation.ok === false) {
    throw new PricingSnapshotLoadError(
      'PRICING_SNAPSHOT_INVALID',
      'reason' in snapshotValidation ? snapshotValidation.reason : 'Invalid pricing snapshot.'
    )
  }

  const { snapshot } = snapshotValidation
  if (
    snapshot.snapshotVersion !== pointer.snapshotVersion ||
    snapshot.publishedAt !== pointer.publishedAt
  ) {
    throw new PricingSnapshotLoadError(
      'PRICING_SNAPSHOT_INVALID',
      'Snapshot version or publishedAt does not match authoritative pointer.'
    )
  }

  return {
    state: snapshot.plans.length === 0 ? 'empty' : 'live',
    snapshot,
    sequence: pointer.sequence,
    snapshotSha256: pointer.snapshotSha256,
    pointer,
  }
}

/**
 * Server-side loader invoked by app/page.tsx during ISR regeneration.
 * - Throws on failed/corrupt reads when private Blob is configured so Next.js 15 ISR
 *   retains the last-known-good cached HTML.
 * - Returns `uninitialized` when no private Blob store is configured yet.
 */
export async function loadAuthoritativePricingForPage(): Promise<LoadedPricingState> {
  const localFixture = getLocalFixtureBlobStore()
  if (localFixture) {
    return loadPricingFromStore(localFixture.store, localFixture.environment)
  }

  const config = getConfiguredPricingBlobConfig()
  if (!config) {
    return {
      state: 'uninitialized',
      snapshot: null,
      sequence: null,
      snapshotSha256: null,
      pointer: null,
    }
  }

  const store = createVercelPrivateBlobStore(config.token)
  return loadPricingFromStore(store, config.environment)
}
