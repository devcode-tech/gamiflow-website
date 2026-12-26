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

test('W8B 15 Showcase Formats & Reproducibility: shared chunks, pinned App SHA, clean loader, CSP connect-src none', () => {
  const expectedIds = [
    'tap-reaction',
    'catch-drop',
    'brand-quiz',
    'lane-dash',
    'spin-wheel',
    'scratch-card',
    'mystery-box',
    'perfect-stack',
    'match-matrix',
    'flip-match',
    'guess-word',
    'product-finder',
    'poll-battle',
    'swipe-it',
    'advent-calendar',
  ] as const

  assert.equal(expectedIds.length, 15)
  assert.deepEqual(
    PLAYABLE_DEMO_LIST.map((d) => d.demoId),
    [...expectedIds]
  )

  const playableCatalogItems = GAME_CATALOG.filter((item) => Boolean(item.playableDemoId))
  assert.equal(playableCatalogItems.length, 15, 'Exactly 15 GAME_CATALOG items must be playable')

  // Verify zero hardcoded worktree paths inside preview isolation & ts loaders
  const isolationLoaderSrc = fs.readFileSync(
    path.join(SITE_ROOT, 'demos', 'preview-isolation-loader.cjs'),
    'utf8'
  )
  const tsLoaderSrc = fs.readFileSync(path.join(SITE_ROOT, 'demos', 'ts-loader.cjs'), 'utf8')
  assert.equal(/\.worktrees/i.test(isolationLoaderSrc), false, 'preview-isolation-loader must not hardcode worktrees')
  assert.equal(/C:\/gamiflow/i.test(isolationLoaderSrc), false, 'preview-isolation-loader must not hardcode local App paths')
  assert.equal(/C:\/gamiflow/i.test(tsLoaderSrc), false, 'ts-loader must not hardcode local App paths')

  const manifestPath = path.join(SITE_ROOT, 'public', 'demos', 'manifest.json')
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))

  assert.equal(manifest.architecture, 'shared-runtime-multi-entry')
  assert.match(manifest.pinnedAppCommit ?? '', /^[0-9a-f]{40}$/, 'Manifest must record pinned 40-char App SHA')
  assert.equal(manifest.appCommit, manifest.pinnedAppCommit, 'Built App commit must equal pinnedAppCommit')
  assert.equal(manifest.appSourceClean, true, 'App source tree must be clean at demo build time')
  assert.ok(manifest.csp.includes("connect-src 'none'"), 'Manifest CSP must enforce connect-src none')
  assert.equal(manifest.staticSafetyCheck.passed, true)
  assert.ok(manifest.staticSafetyCheck.checked.includes('Live fetch() call'))
  assert.ok(manifest.staticSafetyCheck.checked.includes('App public API path'))
  assert.ok(manifest.verifiedPlatformAssets.packs.includes('stridelab-footwear@v1'))
  assert.ok(manifest.verifiedDefaultAssets?.packs.includes('v1/perfect-stack'))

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
    // Preview-only StrideLab must explicitly carry previewOnly: true whenever listed
    for (const preset of demo.presets) {
      if (preset.presetId === 'stridelab-footwear') {
        assert.equal(preset.previewOnly, true, `${id} stridelab-footwear must be marked previewOnly: true`)
      } else {
        assert.notEqual(preset.previewOnly, true, `${id} ${preset.presetId} must not be marked previewOnly`)
      }
    }

    const built = manifest.demos[id]
    assert.ok(built, `Missing built manifest entry for ${id}`)
    const htmlPath = path.join(SITE_ROOT, 'public', built.path.replace(/^\/+/, ''))
    assert.equal(fs.existsSync(htmlPath), true, `Missing built HTML for ${id}`)
    const html = fs.readFileSync(htmlPath, 'utf8')
    assert.ok(html.includes("connect-src 'none'"), `${id} HTML must include connect-src none CSP`)
    assert.ok(built.incrementalEntryBytes.brotliBytes < 2048, `${id} entry chunk must be tiny (<2KB brotli)`)
  }
})
