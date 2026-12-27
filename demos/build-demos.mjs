import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const SITE_ROOT = path.resolve(import.meta.dirname, '..');

// Pinned clean committed App W8B/R7 preview-only source revision (never build from a dirty or stale tree)
const PINNED_APP_COMMIT = '07ecebbb9b7f44d0f4ec242930977d7b43de5580';

const configuredAppDir = process.env.GAMIFLOW_APP_DIR?.trim();
if (!configuredAppDir) {
  throw new Error(
    `GAMIFLOW_APP_DIR is required for reproducible demo builds.\n` +
      `Set GAMIFLOW_APP_DIR to a clean App checkout pinned at ${PINNED_APP_COMMIT} (branch feat/w8b-preview-15-formats).`
  );
}
const APP_ROOT = path.resolve(configuredAppDir);
if (!fs.existsSync(APP_ROOT)) {
  throw new Error(`Configured GAMIFLOW_APP_DIR does not exist: ${APP_ROOT}`);
}
const OUT_ROOT = path.join(SITE_ROOT, 'public', 'demos');

const actualCommit = execFileSync('git', ['-C', APP_ROOT, 'rev-parse', 'HEAD'], {
  encoding: 'utf8',
}).trim();
const appBranch = execFileSync('git', ['-C', APP_ROOT, 'rev-parse', '--abbrev-ref', 'HEAD'], {
  encoding: 'utf8',
}).trim();
const appDirty = execFileSync('git', ['-C', APP_ROOT, 'status', '--porcelain'], {
  encoding: 'utf8',
}).trim();

if (actualCommit !== PINNED_APP_COMMIT) {
  throw new Error(
    `App source revision mismatch in ${APP_ROOT}: got ${actualCommit}, expected pinned ${PINNED_APP_COMMIT}. Refusing to build silently from an unpinned revision.`
  );
}
if (appDirty.length > 0) {
  throw new Error(
    `Configured App checkout ${APP_ROOT} has uncommitted changes:\n${appDirty}\nCommit or clean App changes before generating demo bundles.`
  );
}

const webpackModule = require(path.join(APP_ROOT, 'node_modules/next/dist/compiled/webpack/webpack.js'));
webpackModule.init();
const webpack = webpackModule.webpack;
const { minify: terserMinify } = require(path.join(APP_ROOT, 'node_modules/next/dist/compiled/terser'));
const tw = await import(pathToFileURL(path.join(APP_ROOT, 'node_modules/tailwindcss/dist/lib.mjs')).href);
let lightningcss = null;
try {
  lightningcss = require(path.join(APP_ROOT, 'node_modules/lightningcss'));
} catch {
  lightningcss = null;
}

const actualCommitShort = actualCommit.slice(0, 8);

const DEMO_CSP = [
  "default-src 'self'",
  "connect-src 'none'",
  "img-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self'",
  "font-src 'self' data:",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

const STRICT_FORBIDDEN = [
  { label: 'Supabase reference', re: /supabase/i },
  { label: 'App origin', re: /app\.gamiflow\.com/i },
  { label: 'App public API path', re: /\/api\/public\/engage\// },
  { label: 'App merchant API path', re: /\/api\/engage\// },
  { label: 'Live fetch() call', re: /\bfetch\s*\(/ },
];

const DEMOS = [
  {
    id: 'tap-reaction',
    catalogId: 'tap_reaction',
    title: 'Beat the Morning Rush — Tap Reaction | Gamiflow',
    background: '#1C120D',
    foreground: '#FEF3C7',
    entry: path.join(SITE_ROOT, 'demos/entries/tap-reaction.tsx'),
  },
  {
    id: 'catch-drop',
    catalogId: 'arcade:catch',
    title: 'Forno Oven Rush — Catch Drop | Gamiflow',
    background: '#231210',
    foreground: '#FEF2F2',
    entry: path.join(SITE_ROOT, 'demos/entries/catch-drop.tsx'),
  },
  {
    id: 'brand-quiz',
    catalogId: 'brand_quiz',
    title: 'Find Your Glow IQ — Brand Quiz | Gamiflow',
    background: '#FDF6F5',
    foreground: '#3B1E32',
    entry: path.join(SITE_ROOT, 'demos/entries/brand-quiz.tsx'),
  },
  {
    id: 'lane-dash',
    catalogId: 'arcade:dash',
    title: 'StrideLab Drop Run — Lane Dash | Gamiflow',
    background: '#111318',
    foreground: '#F8FAFC',
    entry: path.join(SITE_ROOT, 'demos/entries/lane-dash.tsx'),
  },
  {
    id: 'spin-wheel',
    catalogId: 'spin_wheel',
    title: 'Roast & Bloom Spin — Spin Wheel | Gamiflow',
    background: '#F8F2E9',
    foreground: '#291C14',
    entry: path.join(SITE_ROOT, 'demos/entries/spin-wheel.tsx'),
  },
  {
    id: 'scratch-card',
    catalogId: 'scratch_card',
    title: 'Lumière Foil Scratch — Scratch Card | Gamiflow',
    background: '#FDF6F5',
    foreground: '#3B1E32',
    entry: path.join(SITE_ROOT, 'demos/entries/scratch-card.tsx'),
  },
  {
    id: 'mystery-box',
    catalogId: 'mystery_box',
    title: 'Forno Viva Keepsake Coffret — Mystery Box | Gamiflow',
    background: '#231210',
    foreground: '#FEF2F2',
    entry: path.join(SITE_ROOT, 'demos/entries/mystery-box.tsx'),
  },
  {
    id: 'perfect-stack',
    catalogId: 'arcade:stack',
    title: 'Perfect Stack — Arcade Timing | Gamiflow',
    background: '#1C120D',
    foreground: '#FEF3C7',
    entry: path.join(SITE_ROOT, 'demos/entries/perfect-stack.tsx'),
  },
  {
    id: 'match-matrix',
    catalogId: 'match_matrix',
    title: 'Match Matrix — Gem Puzzle | Gamiflow',
    background: '#FDF6F5',
    foreground: '#3B1E32',
    entry: path.join(SITE_ROOT, 'demos/entries/match-matrix.tsx'),
  },
  {
    id: 'flip-match',
    catalogId: 'arcade:flip',
    title: 'Flip Match — Memory Pair Game | Gamiflow',
    background: '#1C120D',
    foreground: '#FEF3C7',
    entry: path.join(SITE_ROOT, 'demos/entries/flip-match.tsx'),
  },
  {
    id: 'guess-word',
    catalogId: 'guess_word',
    title: 'Guess Word — 5-Letter Challenge | Gamiflow',
    background: '#1C120D',
    foreground: '#FEF3C7',
    entry: path.join(SITE_ROOT, 'demos/entries/guess-word.tsx'),
  },
  {
    id: 'product-finder',
    catalogId: 'product_finder',
    title: 'Product Finder — Guided Matchmaker | Gamiflow',
    background: '#FDF6F5',
    foreground: '#3B1E32',
    entry: path.join(SITE_ROOT, 'demos/entries/product-finder.tsx'),
  },
  {
    id: 'poll-battle',
    catalogId: 'poll_battle',
    title: 'Poll & Battle — Community Voting | Gamiflow',
    background: '#231210',
    foreground: '#FEF2F2',
    entry: path.join(SITE_ROOT, 'demos/entries/poll-battle.tsx'),
  },
  {
    id: 'swipe-it',
    catalogId: 'swipe_it',
    title: 'Swipe It — Preference Card Deck | Gamiflow',
    background: '#FDF6F5',
    foreground: '#3B1E32',
    entry: path.join(SITE_ROOT, 'demos/entries/swipe-it.tsx'),
  },
  {
    id: 'advent-calendar',
    catalogId: 'advent_calendar',
    title: 'Advent Calendar — Daily Door Unlocks | Gamiflow',
    background: '#1C120D',
    foreground: '#FEF3C7',
    entry: path.join(SITE_ROOT, 'demos/entries/advent-calendar.tsx'),
  },
];

// 1. Copy & SHA-256 verify lock-registered assets for the 15 showcase demos
const REQUIRED_LOCK_PACKS = [
  'roast-and-bloom-cafe@v1',
  'forno-viva-pizzeria@v1',
  'lumiere-skin-lab@v1',
  'stridelab-footwear@v1',
  'default-catch-drop@v1',
  'default-lane-dash@v1',
];

const lockPath = path.join(APP_ROOT, 'packages/engage-core/src/platform-asset-lock.json');
const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
const copiedAssets = {};

for (const packKey of REQUIRED_LOCK_PACKS) {
  const pack = lock.packs[packKey];
  if (!pack) {
    throw new Error(`Missing required lock pack "${packKey}" in ${lockPath}`);
  }
  for (const [entryKey, entry] of Object.entries(pack.entries)) {
    const relPublicPath = entry.publicPath.replace(/^\/+/, '');
    const srcFile = path.join(APP_ROOT, 'public', relPublicPath);
    const dstFile = path.join(SITE_ROOT, 'public', relPublicPath);
    if (!fs.existsSync(srcFile)) {
      throw new Error(`Missing source asset on disk: ${srcFile} (${packKey}/${entryKey})`);
    }
    const buf = fs.readFileSync(srcFile);
    const digest = crypto.createHash('sha256').update(buf).digest('hex');
    if (digest !== entry.sha256) {
      throw new Error(`SHA-256 mismatch for ${packKey}/${entryKey}: got ${digest}, expected ${entry.sha256}`);
    }
    fs.mkdirSync(path.dirname(dstFile), { recursive: true });
    fs.writeFileSync(dstFile, buf);
    copiedAssets[entry.publicPath] = { bytes: buf.length, sha256: digest };
  }
}

const REQUIRED_DEFAULT_PACKS = ['v1/catch-drop', 'v1/lane-dash', 'v1/perfect-stack'];
const defaultLockPath = path.join(APP_ROOT, 'src/features/engage/games/arcade/default-art-lock.json');
const defaultLock = JSON.parse(fs.readFileSync(defaultLockPath, 'utf8'));
const copiedDefaultAssets = {};

for (const defaultKey of REQUIRED_DEFAULT_PACKS) {
  const pack = defaultLock.packs[defaultKey];
  if (!pack) {
    throw new Error(`Missing required default pack "${defaultKey}" in ${defaultLockPath}`);
  }
  for (const [entryKey, entry] of Object.entries(pack.entries)) {
    const relPublicPath = entry.publicPath.replace(/^\/+/, '');
    const srcFile = path.join(APP_ROOT, 'public', relPublicPath);
    const dstFile = path.join(SITE_ROOT, 'public', relPublicPath);
    if (!fs.existsSync(srcFile)) {
      throw new Error(`Missing default art asset on disk: ${srcFile} (${defaultKey}/${entryKey})`);
    }
    const buf = fs.readFileSync(srcFile);
    const digest = crypto.createHash('sha256').update(buf).digest('hex');
    if (digest !== entry.sha256) {
      throw new Error(`SHA-256 mismatch for default ${defaultKey}/${entryKey}: got ${digest}, expected ${entry.sha256}`);
    }
    fs.mkdirSync(path.dirname(dstFile), { recursive: true });
    fs.writeFileSync(dstFile, buf);
    copiedDefaultAssets[entry.publicPath] = { bytes: buf.length, sha256: digest };
  }
}

function measureFile(filePath) {
  const buf = fs.readFileSync(filePath);
  return {
    rawBytes: buf.length,
    gzipBytes: zlib.gzipSync(buf, { level: 9 }).length,
    brotliBytes: zlib.brotliCompressSync(buf, {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 },
    }).length,
  };
}

const corePkg = JSON.parse(fs.readFileSync(path.join(APP_ROOT, 'packages/engage-core/package.json'), 'utf8'));
const coreAliases = {};
for (const [subpath, target] of Object.entries(corePkg.exports)) {
  const key = subpath === '.' ? '@gamiflow/engage-core$' : `@gamiflow/engage-core/${subpath.slice(2)}$`;
  coreAliases[key] = path.join(APP_ROOT, 'packages/engage-core', target);
}

const nullStageStub = path.join(SITE_ROOT, 'demos/adapters/null-stage.stub.tsx');

// Clean previous demo output completely (keep public/demos/art if present)
fs.mkdirSync(OUT_ROOT, { recursive: true });
for (const child of fs.readdirSync(OUT_ROOT)) {
  if (child === 'art') continue;
  fs.rmSync(path.join(OUT_ROOT, child), { recursive: true, force: true });
}

const entryMap = {};
for (const demo of DEMOS) {
  entryMap[demo.id] = demo.entry;
}

console.log(`Building ${DEMOS.length} shared-runtime preview-only showcase demos from ${APP_ROOT} (${appBranch} @ ${actualCommitShort})...`);

const statsJson = await new Promise((resolve, reject) => {
  const compiler = webpack({
    mode: 'production',
    devtool: false,
    target: ['web', 'es2020'],
    entry: entryMap,
    output: {
      path: OUT_ROOT,
      publicPath: '/demos/',
      filename: '[name]/entry.[contenthash:8].js',
      chunkFilename: 'chunks/[name].[contenthash:8].js',
      clean: false,
    },
    resolve: {
      extensions: ['.tsx', '.ts', '.mts', '.mjs', '.js', '.jsx', '.json'],
      modules: [path.join(APP_ROOT, 'node_modules'), 'node_modules'],
      alias: {
        // Preview-only site-side adapters (zero live participant edits!)
        '@/components/providers/BrandProvider': path.join(SITE_ROOT, 'demos/adapters/BrandProvider.tsx'),
        './PastelHitAMoleGame$': path.join(SITE_ROOT, 'demos/adapters/PastelHitAMoleGame.tsx'),
        './transport$': path.join(SITE_ROOT, 'demos/adapters/player-transport.stub.ts'),
        '../transport$': path.join(SITE_ROOT, 'demos/adapters/player-transport.stub.ts'),
        // Stub non-W8B arcade stages, luck renderers & sibling standalone stages so shared chunks stay ultra-lean
        './SweetSpotStage$': nullStageStub,
        './BridgeBuilderStage$': nullStageStub,
        './RhythmRingStage$': nullStageStub,
        './PendulumDropStage$': nullStageStub,
        './StopClockStage$': nullStageStub,
        './JetGlideStage$': nullStageStub,
        './BalloonPopStage$': nullStageStub,
        './PastelDropCatchGame$': nullStageStub,
        './PastelHitTheTargetGame$': nullStageStub,
        './MemoryMatchGame$': nullStageStub,
        './MoreGameField$': nullStageStub,
        './SlotMachineRenderer$': nullStageStub,
        './RollDiceRenderer$': nullStageStub,
        './SpinBottleRenderer$': nullStageStub,
        './LuckyNumberRenderer$': nullStageStub,
        './ScoreSliceSkillGame$': nullStageStub,
        './BounceBattleStage$': nullStageStub,
        './TapItStage$': nullStageStub,
        './SlidingPuzzleStage$': nullStageStub,
        // Authoritative App workspace aliases
        '@': path.join(APP_ROOT, 'src'),
        ...coreAliases,
        '@gamiflow/engage-player/dom$': path.join(APP_ROOT, 'packages/engage-player/src/adapters/dom.ts'),
        '@gamiflow/engage-player/canvas2d$': path.join(APP_ROOT, 'packages/engage-player/src/adapters/canvas2d.ts'),
        '@gamiflow/engage-player/pixi8$': false,
        '@gamiflow/engage-player$': path.join(APP_ROOT, 'packages/engage-player/src/index.ts'),
      },
    },
    module: {
      rules: [
        {
          test: /\.[mc]?tsx?$/,
          exclude: /node_modules/,
          use: [
            {
              loader: path.join(SITE_ROOT, 'demos/ts-loader.cjs'),
              options: { appRoot: APP_ROOT },
            },
            {
              loader: path.join(SITE_ROOT, 'demos/preview-isolation-loader.cjs'),
              options: { appRoot: APP_ROOT },
            },
          ],
        },
      ],
    },
    plugins: [
      new webpack.DefinePlugin({
        'process.env.NODE_ENV': JSON.stringify('production'),
      }),
      new webpack.IgnorePlugin({
        resourceRegExp: /^pixi\.js$/,
      }),
    ],
    optimization: {
      minimize: false,
      usedExports: true,
      sideEffects: true,
      runtimeChunk: { name: 'shared/runtime' },
      splitChunks: {
        chunks: 'all',
        minSize: 0,
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/](react|react-dom|scheduler|lucide-react)[\\/]/,
            name: 'shared/vendor',
            chunks: 'all',
            priority: 30,
            enforce: true,
          },
          engageRuntime: {
            test: /[\\/](packages[\\/]engage-(core|player)|features[\\/]engage[\\/](player|studio|games[\\/]presentation|appearance))/,
            name: 'shared/engage-runtime',
            chunks: 'initial',
            priority: 20,
            enforce: true,
          },
          common: {
            name: 'shared/common',
            minChunks: 2,
            chunks: 'all',
            priority: 10,
            reuseExistingChunk: true,
          },
        },
      },
    },
    performance: { hints: false },
  });

  compiler.run((err, stats) => {
    if (err) return reject(err);
    const info = stats.toJson({ errors: true, warnings: true, entrypoints: true, assets: true, chunks: true });
    if (stats.hasErrors()) {
      return reject(new Error(info.errors.map((e) => e.message).join('\n')));
    }
    if (info.warnings?.length) {
      console.warn('Webpack warnings:', info.warnings.slice(0, 5).map((w) => w.message));
    }
    compiler.close((closeErr) => {
      if (closeErr) return reject(closeErr);
      resolve(info);
    });
  });
});

// 2. Collect all emitted JS files for Tailwind scan, Terser minification, and strict safety gate
function walkJs(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'art') continue;
      out.push(...walkJs(full));
    } else if (entry.name.endsWith('.js')) {
      out.push(full);
    }
  }
  return out;
}

const allJsFiles = walkJs(OUT_ROOT);
const candidates = new Set();

for (const jsFile of allJsFiles) {
  const raw = fs.readFileSync(jsFile, 'utf8');
  for (const m of raw.matchAll(/[a-zA-Z0-9_:\-/\[\]#.%()!]+/g)) {
    const tok = m[0];
    if (tok.length <= 80) candidates.add(tok);
  }
  const minified = await terserMinify(raw, {
    compress: { passes: 2, dead_code: true, unused: true },
    mangle: true,
    format: { comments: false },
  });
  if (!minified.code) {
    throw new Error(`Terser returned empty output for ${jsFile}`);
  }
  fs.writeFileSync(jsFile, minified.code, 'utf8');

  // Strict zero-network static safety check across EVERY chunk!
  const violations = [];
  for (const check of STRICT_FORBIDDEN) {
    if (check.re.test(minified.code)) {
      violations.push(check.label);
    }
  }
  if (violations.length) {
    throw new Error(`Static safety check failed for ${path.relative(OUT_ROOT, jsFile)}: ${violations.join(', ')}`);
  }
}

// 3. Build ONE shared Tailwind CSS bundle cached across all 6 flagship demos
const twDir = path.join(APP_ROOT, 'node_modules/tailwindcss');
const twIndexCss = fs.readFileSync(path.join(twDir, 'index.css'), 'utf8');
const baseCss = `${twIndexCss}
@layer base {
  *, *::before, *::after { box-sizing: border-box; }
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
}
`;
const twCompiler = await tw.compile(baseCss, {
  base: twDir,
  loadStylesheet: async (id) => {
    const rel = id.replace(/^tailwindcss\/?/, '');
    return {
      path: id,
      base: twDir,
      content: fs.readFileSync(path.join(twDir, rel), 'utf8'),
    };
  },
});
let finalCss = twCompiler.build([...candidates]);
if (lightningcss && typeof lightningcss.transform === 'function') {
  finalCss = lightningcss
    .transform({
      filename: 'showcase.css',
      code: Buffer.from(finalCss),
      minify: true,
    })
    .code.toString('utf8');
}
if (!/\.flex\s*\{/.test(finalCss) || !/\.rounded-2xl\s*\{/.test(finalCss)) {
  throw new Error(`Tailwind utility classes missing from shared showcase CSS (${finalCss.length} bytes)`);
}
const cssHash = crypto.createHash('sha256').update(finalCss, 'utf8').digest('hex').slice(0, 8);
const sharedCssRel = `shared/showcase.${cssHash}.css`;
fs.mkdirSync(path.join(OUT_ROOT, 'shared'), { recursive: true });
fs.writeFileSync(path.join(OUT_ROOT, sharedCssRel), finalCss, 'utf8');

// 4. Emit per-demo index.html and compute exact shared vs incremental bundle manifest
const sharedAssetsMap = {};
for (const jsFile of allJsFiles) {
  const rel = path.relative(OUT_ROOT, jsFile).replace(/\\/g, '/');
  if (rel.startsWith('shared/') || rel.startsWith('chunks/')) {
    sharedAssetsMap[rel] = measureFile(jsFile);
  }
}
sharedAssetsMap[sharedCssRel] = measureFile(path.join(OUT_ROOT, sharedCssRel));

const manifest = {
  pinnedAppCommit: PINNED_APP_COMMIT,
  appCommit: actualCommit,
  appCommitShort: actualCommitShort,
  appBranch,
  appSourceClean: true,
  builtAt: new Date().toISOString(),
  csp: DEMO_CSP,
  architecture: 'shared-runtime-multi-entry',
  sharedStylesheet: `/demos/${sharedCssRel}`,
  sharedChunks: sharedAssetsMap,
  verifiedPlatformAssets: {
    packs: REQUIRED_LOCK_PACKS,
    fileCount: Object.keys(copiedAssets).length,
    totalBytes: Object.values(copiedAssets).reduce((sum, a) => sum + a.bytes, 0),
  },
  verifiedDefaultAssets: {
    packs: REQUIRED_DEFAULT_PACKS,
    fileCount: Object.keys(copiedDefaultAssets).length,
    totalBytes: Object.values(copiedDefaultAssets).reduce((sum, a) => sum + a.bytes, 0),
  },
  staticSafetyCheck: {
    passed: true,
    scannedJsFiles: allJsFiles.length,
    checked: STRICT_FORBIDDEN.map((p) => p.label),
  },
  demos: {},
};

for (const demo of DEMOS) {
  const ep = statsJson.entrypoints[demo.id];
  if (!ep) throw new Error(`Missing webpack entrypoint for ${demo.id}`);
  const scriptPaths = ep.assets
    .map((a) => (typeof a === 'string' ? a : a.name))
    .filter((name) => name.endsWith('.js'))
    .map((name) => `/demos/${name}`);

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <meta http-equiv="Content-Security-Policy" content="${DEMO_CSP}" />
  <title>${demo.title}</title>
  <link rel="stylesheet" href="/demos/${sharedCssRel}" />
</head>
<body style="background:${demo.background};color:${demo.foreground}">
  <div id="root"></div>
  ${scriptPaths.map((src) => `<script src="${src}" defer></script>`).join('\n  ')}
</body>
</html>
`;

  const demoDir = path.join(OUT_ROOT, demo.id);
  fs.mkdirSync(demoDir, { recursive: true });
  const htmlPath = path.join(demoDir, 'index.html');
  fs.writeFileSync(htmlPath, html, 'utf8');

  const entryFile = ep.assets
    .map((a) => (typeof a === 'string' ? a : a.name))
    .find((name) => name.startsWith(`${demo.id}/`));
  const entryStats = entryFile ? measureFile(path.join(OUT_ROOT, entryFile)) : null;
  const htmlStats = measureFile(htmlPath);

  manifest.demos[demo.id] = {
    catalogId: demo.catalogId,
    path: `/demos/${demo.id}/index.html`,
    scripts: scriptPaths,
    files: {
      'index.html': htmlStats,
      ...(entryFile && entryStats ? { [entryFile]: entryStats } : {}),
    },
    incrementalEntryBytes: {
      rawBytes: htmlStats.rawBytes + (entryStats?.rawBytes ?? 0),
      gzipBytes: htmlStats.gzipBytes + (entryStats?.gzipBytes ?? 0),
      brotliBytes: htmlStats.brotliBytes + (entryStats?.brotliBytes ?? 0),
    },
  };
}

fs.writeFileSync(path.join(OUT_ROOT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log(`\nShared-runtime W8B preview-only demo build complete (${DEMOS.length} demos from ${actualCommitShort}):\n` + JSON.stringify(manifest, null, 2));
