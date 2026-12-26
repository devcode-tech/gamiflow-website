import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import {
  GAME_CATALOG,
  HERO_REEL_ITEMS,
  PLAYABLE_DEMO_LIST,
  PLAYABLE_DEMOS,
} from '../game-catalog'

const SITE_ROOT = path.resolve(process.cwd())

test('W8A Catalog Integrity: preserves all 38 selectable formats and 38 card + 38 reel WebPs', () => {
  assert.equal(GAME_CATALOG.length, 38)
  assert.equal(HERO_REEL_ITEMS.length, 38)

  const featured = GAME_CATALOG.filter((item) => item.featured)
  assert.equal(featured.length, 8, 'Curated grid should remain a balanced 8-card (2x4) showcase')

  for (const item of GAME_CATALOG) {
    const cardPath = path.join(SITE_ROOT, 'public', item.artworkSrc.replace(/^\/+/, ''))
    assert.equal(fs.existsSync(cardPath), true, `Missing catalog WebP: ${item.artworkSrc}`)
  }
  for (const reel of HERO_REEL_ITEMS) {
    const reelPath = path.join(SITE_ROOT, 'public', reel.artworkSrc.replace(/^\/+/, ''))
    assert.equal(fs.existsSync(reelPath), true, `Missing reel WebP: ${reel.artworkSrc}`)
  }
})

test('W8A 6 Flagships: shared runtime chunks, strict connect-src none CSP, zero fetch/API, and >=2 switchable looks', () => {
  const expectedIds = [
    'tap-reaction',
    'catch-drop',
    'brand-quiz',
    'lane-dash',
    'spin-wheel',
    'scratch-card',
  ] as const

  assert.deepEqual(
    PLAYABLE_DEMO_LIST.map((d) => d.demoId),
    [...expectedIds]
  )

  const manifestPath = path.join(SITE_ROOT, 'public', 'demos', 'manifest.json')
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))

  assert.equal(manifest.architecture, 'shared-runtime-multi-entry')
  assert.ok(manifest.csp.includes("connect-src 'none'"), 'Manifest CSP must enforce connect-src none')
  assert.equal(manifest.staticSafetyCheck.passed, true)
  assert.ok(manifest.staticSafetyCheck.checked.includes('Live fetch() call'))
  assert.ok(manifest.staticSafetyCheck.checked.includes('App public API path'))
  assert.ok(manifest.verifiedPlatformAssets.packs.includes('stridelab-footwear@v1'))

  // Shared vendor & engage-runtime chunks exist once on disk
  const sharedKeys = Object.keys(manifest.sharedChunks)
  assert.ok(sharedKeys.some((k) => k.startsWith('shared/vendor/')), 'Missing shared vendor chunk')
  assert.ok(sharedKeys.some((k) => k.startsWith('shared/engage-runtime/')), 'Missing shared engage-runtime chunk')

  for (const id of expectedIds) {
    const demo = PLAYABLE_DEMOS[id]
    assert.ok(demo, `Missing PLAYABLE_DEMOS.${id}`)
    assert.ok(demo.presets.length >= 2, `${id} must offer >=2 presets`)
    assert.ok(
      demo.presets.some((p) => p.presetId === 'clean_default'),
      `${id} must include Clean Default preset`
    )

    const built = manifest.demos[id]
    assert.ok(built, `Missing built manifest entry for ${id}`)
    const htmlPath = path.join(SITE_ROOT, 'public', built.path.replace(/^\/+/, ''))
    assert.equal(fs.existsSync(htmlPath), true, `Missing built HTML for ${id}`)
    const html = fs.readFileSync(htmlPath, 'utf8')
    assert.ok(html.includes("connect-src 'none'"), `${id} HTML must include connect-src none CSP`)
    assert.ok(built.incrementalEntryBytes.brotliBytes < 2048, `${id} entry chunk must be tiny (<2KB brotli)`)
  }
})
