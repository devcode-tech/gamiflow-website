# Static Interactive Game Demos

This directory builds self-contained, zero-network interactive previews of the real Gamiflow games (pinned to `C:/gamiflow/app` commit `173948db`) into `public/demos/` so the website deploys independently of the app repo.

## Included Demos

- **Spin Wheel** → `public/demos/spin-wheel/` (`LuckPreviewGame` with `gameKey="spin_wheel"` and `scratchPresentation="premium"`)
- **Tap Reaction (Classic)** → `public/demos/tap-reaction/` (`TapReactionGame` with `preview={true}`)

Both HTML shells enforce:
```
default-src 'self'; connect-src 'none'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self' data:; base-uri 'none'; form-action 'none';
```

## Build-Time Adapters (Zero Edits to `C:/gamiflow/app`)

- `adapters/BrandProvider.tsx` — aliases `@/components/providers/BrandProvider` so `TapReactionGame` resolves `brand.name` (`"Gamiflow"`) without the app provider tree.
- `adapters/PastelHitAMoleGame.tsx` — aliases `PastelHitAMoleGame.tsx` out of the Classic Tap Reaction demo bundle so live-play `fetch()` routes are never bundled.

## How to Regenerate

Ensure `C:/gamiflow/app` is checked out at commit `173948db` with dependencies installed (`node_modules` present):

```powershell
cd C:\gamiflow\site
node demos/build-demos.mjs
```

To use a different local checkout path:

```powershell
$env:GAMIFLOW_APP_DIR = "D:\path\to\app"
node demos/build-demos.mjs
```

The script automatically:
1. Verifies the app repo commit matches `173948db`.
2. Bundles both demos using webpack (from the app's Next.js package) and compiles exact Tailwind v4 CSS.
3. Scans emitted JS for forbidden strings (`supabase`, `app.gamiflow.com`, live `fetch()` in Spin Wheel).
4. Writes `public/demos/manifest.json` with exact raw, gzip, and brotli byte sizes.

Commit the regenerated `public/demos/` folder so deployments remain independent of `C:/gamiflow/app`.
