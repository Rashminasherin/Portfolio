# Rashmina Sherin M — 3D Portfolio

Interactive portfolio built with React, TypeScript, Vite and Three.js. A fixed WebGL stage shows a deck of 20 cards that rearranges into six layouts (ring, carousel, grid, roll, field, trails) as you scroll, with flare, prism and bend distortion.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build in dist/
```

## Structure

- `src/data.ts` — all content (cards, skills, channels, section layout config). Edit this to update the site.
- `src/store.ts` — small shared store; the WebGL loop reads it, React renders from it.
- `src/stage.ts` — Three.js scene: card textures, shaders, layouts, picking.
- `src/components/` — page sections, overlays (dialog, command palette), chrome (nav, loader, cursor).
- `src/styles.css` — styling.

Keyboard: `Ctrl/Cmd+K` palette, `←/→` spin, `1`-`6` layouts, `F` cycle filter.
Respects `prefers-reduced-motion`; the page still reads as normal HTML if WebGL is unavailable.
