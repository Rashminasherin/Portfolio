# CLAUDE.md

Interactive 3D portfolio for Rashmina Sherin M (Junior Odoo Developer). React 18 + TypeScript + Vite + Three.js. Static site, no backend.

## Commands

```bash
npm install
npm run dev        # Vite dev server, http://localhost:5173
npm run build      # tsc --noEmit, then vite build -> dist/
npm run preview    # serve dist/ locally
```

`npm run build` must pass before any commit. There is no test suite; check changes in the browser (desktop and a ~390px phone width) and confirm the console has no errors.

## Structure

- `src/data.ts` — all content: `CARDS` (the 20 deck cards), `LATEST`, `SKILLS`, `CHANNELS`, `FILTERS`, `SEC_IDS`, `SEC_CFG`, `EMAIL`, `GITHUB`. Content edits go here, not in components.
- `src/store.ts` — one mutable store `S` plus actions `A`. The WebGL loop reads `S` every frame; React re-renders via `useStore()`. Per-frame values (spin, kick) mutate `S` without emitting.
- `src/stage.ts` — Three.js scene: canvas-drawn card textures, shaders, six layouts (`layout()`), picking, render loop. Plain imperative code, started and destroyed from `App.tsx`. Has `// @ts-nocheck`.
- `src/components/` — `Chrome` (loader, nav, HUD, toast, cursor), `Sections` (hero, marquee, latest, about, experience, skills, contact), `Showcase` (project panel), `Lab` (pipeline simulator), `Overlays` (card dialog, command palette), `Chatbot` (rule-based assistant).
- `src/styles.css` — all styling; plain CSS with design tokens in `:root`.
- `src/hooks.tsx` — `Sec` (scroll reveal wrapper), `Counter`, `Mag`, `copyEmail`, `reduceMotion`.

## Conventions

- New cards: add to `CARDS` in `data.ts`. Card `kind` decides the canvas design in `drawCard()` (`stage.ts`). A skill chip only appears in the Skills section if some card lists it in `t`.
- Adding a section: add its id and name to `SEC_IDS`/`SEC_NAMES`, a matching entry in `SEC_CFG` (same index; `p` is the layout preset, `p: -1` uses the user's chosen preset), and render it with `<Sec id=...>`.
- Sections sit over a fixed canvas: `main` has `pointer-events:none`, so any interactive element needs `pointer-events:auto` (`.card` already has it). Stage hover/drag ignores `.card, #top, .ov, button, a, input`.
- Respect `reduceMotion` for every new animation.
- The chatbot answers only from `data.ts`. It is rule-based on purpose (a static site cannot hold an API key). A real LLM needs a serverless proxy.
- Keep contact details to the public email and GitHub link already in `data.ts`. Do not add phone numbers or addresses.

## Deployment

Hosted on GitHub Pages from the `gh-pages` branch of `Rashminasherin/Portfolio`. `vite.config.ts` uses `base: "./"`, so the build works under `/Portfolio/` or any static host.

1. Commit source to `main`: `git push origin main`.
2. Build: `npm run build`.
3. Publish `dist/` as the root of `gh-pages` (include an empty `.nojekyll`):

```bash
rm -rf /tmp/ghp && mkdir /tmp/ghp && cp -r dist/. /tmp/ghp/ && touch /tmp/ghp/.nojekyll
cd /tmp/ghp && git init -b gh-pages && git add -A && git commit -m "Deploy portfolio build"
git remote add origin https://github.com/Rashminasherin/Portfolio.git
git push -f origin gh-pages
```

One-time setup in the GitHub repo: Settings -> Pages -> Source "Deploy from a branch" -> `gh-pages` / root. Live URL: `https://rashminasherin.github.io/Portfolio/`.

`gh-pages` is force-pushed on every deploy, so never edit it by hand. `dist/` and `node_modules/` are git-ignored on `main`.

## Gotchas

- Fonts (Geist, Geist Mono) load from Google Fonts. Card textures are redrawn once `document.fonts.ready` resolves; if fonts are blocked the cards fall back to Arial.
- `three` is split into its own chunk via `manualChunks` in `vite.config.ts`.
- `S.curSec` index must stay aligned with `SEC_IDS`, `SEC_NAMES` and `SEC_CFG`.
- The GitHub link in `data.ts` is `github.com/Rashminasherin` on purpose; `rashmiR3` is a different account.
