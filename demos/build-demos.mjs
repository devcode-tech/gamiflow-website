import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const SITE_ROOT = path.resolve(import.meta.dirname, '..');
const DEFAULT_QA_APP_DIR =
  'C:/Users/vmalr/.codex/visualizations/2026/12/26/01a2b147-b56f-7331-bf28-ac89e9a2f9f3/r6a-candidate';
const APP_ROOT = path.resolve(
  process.env.GAMIFLOW_APP_DIR ||
    (fs.existsSync(DEFAULT_QA_APP_DIR) ? DEFAULT_QA_APP_DIR : 'C:/gamiflow/app')
);
const PINNED_COMMIT = 'a6badda6';
const ALLOW_OTHER_COMMIT = process.argv.includes('--allow-other-commit');
const OUT_ROOT = path.join(SITE_ROOT, 'public', 'demos');

const webpackModule = require(path.join(APP_ROOT, 'node_modules/next/dist/compiled/webpack/webpack.js'));
webpackModule.init();
const webpack = webpackModule.webpack;
const { minify: terserMinify } = require(path.join(APP_ROOT, 'node_modules/next/dist/compiled/terser'));
const tw = await import(pathToFileURL(path.join(APP_ROOT, 'node_modules/tailwindcss/dist/lib.mjs')).href);
const lightningcssPath = path.join(APP_ROOT, 'node_modules/lightningcss');
let lightningcss = null;
try {
  lightningcss = require(lightningcssPath);
} catch {
  lightningcss = null;
}

// 1. Verify pinned app commit
const actualCommit = execFileSync('git', ['-C', APP_ROOT, 'rev-parse', '--short', 'HEAD'], {
  encoding: 'utf8',
}).trim();
if (actualCommit !== PINNED_COMMIT && !ALLOW_OTHER_COMMIT) {
  throw new Error(
    `Expected ${APP_ROOT} at commit ${PINNED_COMMIT}, found ${actualCommit}. Pass --allow-other-commit to override.`
  );
}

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

const SHARED_FORBIDDEN = [
  { label: 'Supabase reference', re: /supabase/i },
  { label: 'App origin', re: /app\.gamiflow\.com/i },
];

const DEMOS = [
  {
    id: 'spin-wheel',
    title: 'Morning Spin — Spin Wheel | Gamiflow',
    background: '#FBF6F0',
    foreground: '#2C1A12',
    entry: path.join(SITE_ROOT, 'demos/entries/spin-wheel.tsx'),
    forbiddenPatterns: [
      ...SHARED_FORBIDDEN,
      { label: 'App API path', re: /\/api\/public\/engage\// },
      { label: 'Live fetch() call', re: /\bfetch\s*\(/ },
    ],
  },
  {
    id: 'scratch-card',
    title: 'Golden Foil Scratch — Scratch Card | Gamiflow',
    background: '#FBF6F0',
    foreground: '#2C1A12',
    entry: path.join(SITE_ROOT, 'demos/entries/scratch-card.tsx'),
    forbiddenPatterns: [
      ...SHARED_FORBIDDEN,
      { label: 'App API path', re: /\/api\/public\/engage\// },
      { label: 'Live fetch() call', re: /\bfetch\s*\(/ },
    ],
  },
  {
    id: 'tap-reaction',
    title: 'Coffee Rush — Tap Reaction | Gamiflow',
    background: '#1C1410',
    foreground: '#FEF3C7',
    entry: path.join(SITE_ROOT, 'demos/entries/tap-reaction.tsx'),
    forbiddenPatterns: [
      ...SHARED_FORBIDDEN,
      { label: 'PastelHitAMole live endpoint', re: /pastel_hit_a_mole_start|PastelHitAMoleStage/i },
    ],
  },
  {
    id: 'brand-quiz',
    title: 'Roast & Blend Quiz — Brand Quiz | Gamiflow',
    background: '#0F172A',
    foreground: '#F8FAFC',
    entry: path.join(SITE_ROOT, 'demos/entries/brand-quiz.tsx'),
    forbiddenPatterns: [...SHARED_FORBIDDEN],
  },
  {
    id: 'catch-drop',
    title: 'Starlight Basket — Catch Drop | Gamiflow',
    background: '#F6F7FB',
    foreground: '#1E293B',
    entry: path.join(SITE_ROOT, 'demos/entries/catch-drop.tsx'),
    forbiddenPatterns: [...SHARED_FORBIDDEN],
  },
];

function buildHtml(title) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <meta http-equiv="Content-Security-Policy" content="${DEMO_CSP}" />
  <title>${title}</title>
  <link rel="stylesheet" href="./demo.css" />
</head>
<body>
  <div id="root"></div>
  <script src="./demo.js" defer></script>
</body>
</html>
`;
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

function runWebpack(demo, outDir) {
  return new Promise((resolve, reject) => {
    const compiler = webpack({
      mode: 'production',
      devtool: false,
      target: ['web', 'es2020'],
      entry: demo.entry,
      output: {
        path: outDir,
        filename: 'demo.js',
        clean: false,
      },
      resolve: {
        extensions: ['.tsx', '.ts', '.mts', '.mjs', '.js', '.jsx', '.json'],
        modules: [path.join(APP_ROOT, 'node_modules'), 'node_modules'],
        alias: {
          // Site-side adapters (zero edits to application release)
          '@/components/providers/BrandProvider': path.join(SITE_ROOT, 'demos/adapters/BrandProvider.tsx'),
          './PastelHitAMoleGame$': path.join(SITE_ROOT, 'demos/adapters/PastelHitAMoleGame.tsx'),
          // Standard workspace/app aliases pinned to APP_ROOT
          '@': path.join(APP_ROOT, 'src'),
          ...coreAliases,
          '@gamiflow/engage-player/dom$': path.join(APP_ROOT, 'packages/engage-player/src/adapters/dom.ts'),
          '@gamiflow/engage-player/canvas2d$': path.join(APP_ROOT, 'packages/engage-player/src/adapters/canvas2d.ts'),
          // Never pull pixi.js into static DOM/Canvas2D demos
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
        splitChunks: false,
        runtimeChunk: false,
      },
      performance: { hints: false },
    });

    compiler.run((err, stats) => {
      if (err) return reject(err);
      const info = stats.toJson({ errors: true, warnings: true });
      if (stats.hasErrors()) {
        return reject(new Error(info.errors.map((e) => e.message).join('\n')));
      }
      compiler.close((closeErr) => {
        if (closeErr) return reject(closeErr);
        resolve(info.warnings.map((w) => w.message));
      });
    });
  });
}

async function buildCss(demo, outDir) {
  const twDir = path.join(APP_ROOT, 'node_modules/tailwindcss');
  const twIndexCss = fs.readFileSync(path.join(twDir, 'index.css'), 'utf8');
  const baseCss = `${twIndexCss}
@layer base {
  *, *::before, *::after { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: ${demo.background};
    color: ${demo.foreground};
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
}
`;
  const compiler = await tw.compile(baseCss, {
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

  const jsText = fs.readFileSync(path.join(outDir, 'demo.js'), 'utf8');
  const candidates = new Set();
  for (const m of jsText.matchAll(/[a-zA-Z0-9_:\-/\[\]#.%()!]+/g)) {
    const tok = m[0];
    if (tok.length <= 80) candidates.add(tok);
  }
  const built = compiler.build([...candidates]);
  let finalCss = built;
  if (lightningcss && typeof lightningcss.transform === 'function') {
    const transformed = lightningcss.transform({
      filename: 'demo.css',
      code: Buffer.from(built),
      minify: true,
    });
    finalCss = transformed.code.toString('utf8');
  }
  if (!/\.flex\s*\{/.test(finalCss) || !/\.rounded-2xl\s*\{/.test(finalCss)) {
    throw new Error(`Tailwind utility classes missing from ${demo.id}/demo.css (${finalCss.length} bytes)`);
  }
  fs.writeFileSync(path.join(outDir, 'demo.css'), finalCss, 'utf8');
}

const manifest = {
  appCommit: actualCommit,
  builtAt: new Date().toISOString(),
  csp: DEMO_CSP,
  demos: {},
};

for (const demo of DEMOS) {
  const outDir = path.join(OUT_ROOT, demo.id);
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  console.log(`\nBuilding ${demo.id} from ${APP_ROOT} @ ${actualCommit}...`);
  const warnings = await runWebpack(demo, outDir);
  if (warnings.length) {
    console.warn(`Warnings for ${demo.id}:`, warnings.slice(0, 5));
  }

  await buildCss(demo, outDir);
  fs.writeFileSync(path.join(outDir, 'index.html'), buildHtml(demo.title), 'utf8');

  const rawJsPath = path.join(OUT_ROOT, demo.id, 'demo.js');
  const rawJsText = fs.readFileSync(rawJsPath, 'utf8');
  const minified = await terserMinify(rawJsText, {
    compress: { passes: 2, dead_code: true, unused: true },
    mangle: true,
    format: { comments: false },
  });
  if (!minified.code) {
    throw new Error(`Terser minification returned empty output for ${demo.id}`);
  }
  fs.writeFileSync(rawJsPath, minified.code, 'utf8');

  const jsText = minified.code;
  const safetyViolations = [];
  for (const check of demo.forbiddenPatterns) {
    if (check.re.test(jsText)) {
      safetyViolations.push(check.label);
    }
  }
  if (safetyViolations.length) {
    throw new Error(`Safety check failed for ${demo.id}: ${safetyViolations.join(', ')}`);
  }

  const jsStats = measureFile(path.join(outDir, 'demo.js'));
  const cssStats = measureFile(path.join(outDir, 'demo.css'));
  const htmlStats = measureFile(path.join(outDir, 'index.html'));

  manifest.demos[demo.id] = {
    path: `/demos/${demo.id}/index.html`,
    files: {
      'index.html': htmlStats,
      'demo.js': jsStats,
      'demo.css': cssStats,
    },
    totals: {
      rawBytes: htmlStats.rawBytes + jsStats.rawBytes + cssStats.rawBytes,
      gzipBytes: htmlStats.gzipBytes + jsStats.gzipBytes + cssStats.gzipBytes,
      brotliBytes: htmlStats.brotliBytes + jsStats.brotliBytes + cssStats.brotliBytes,
    },
    staticSafetyCheck: {
      passed: true,
      checked: demo.forbiddenPatterns.map((p) => p.label),
    },
  };
}

fs.writeFileSync(path.join(OUT_ROOT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log('\nBuild complete:\n' + JSON.stringify(manifest, null, 2));
