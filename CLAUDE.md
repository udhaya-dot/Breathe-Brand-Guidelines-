# Breathe ESG brand guide

Live: https://breathe-brand-guide-rho.vercel.app (Vercel, deploys on every push to `main`).
Owner: Udhaya Seelan (senior product designer). Repo: udhaya-dot/Breathe-Brand-Guidelines-.

## What this is
A brand guidelines site for Breathe ESG, built as a 1:1 copy of Joisti's frame and motion
(reference: https://joisti.com/gleam). Two readers:
1. People: new joiners should read it and feel the brand.
2. AI tools: the team pastes the site link (or /brand.md) into Claude, ChatGPT or Cursor to make decks, posts and one-pagers.

**Read `docs/joisti-reference.md` before changing layout, motion or any page.** It has every measured value from Joisti: the motion sequence (curves, durations, delays, triggers), frame sizes, tile patterns and the Logo page spec. Motion is the main reason the site feels good: never approximate it, never add new curves.

## Working rules
- Run `npm run dev` to preview at http://localhost:3000. Don't run `npm run build` while the dev server is running (they share `.next`; if it breaks with "Cannot find module './vendor-chunks/...'", stop the server, delete `.next`, restart).
- Before pushing: stop the dev server, `npm run build` must pass, then commit and push to `main`. Never commit the `.claude/` folder.
- Design source: Figma file "Breathe ESG Reskin" (key UfxHDpyh3XyF65Ec8WDTo8), Playground page. Logo page design: frame "Brand guide / Logo · 1440" (built to the Joisti /logo spec, without the Logo colours section). Cover bars: frame 1819:2.

## How it is built
- Next.js 15 (static export), plain CSS in `app/globals.css`, Geist + Geist Mono via the `geist` package.
- `content/*.ts`: one file per page. **All copy and rules live here.** Types in `lib/types.ts`.
- The same content builds the pages and, in `prebuild`, the AI files: `public/brand.md`, `public/<slug>.md`, `public/llms.txt` (`scripts/generate-md.ts`, `lib/markdown.ts`). Those generated files are git-ignored.
- `lib/brand.ts`: site URL, palette (DRAFT, revised against breatheesg.com in `docs/colour-review.md`: neutrals, dark, the five pixel colours Sky / Light sky / Leaf / Mint / Lilac, soft tints, logo-only blue and green; no Forest or Depth), `GRADIENTS` (logo, pixel, field, rules; also written to brand.md), mosaic colours, easing curves.
- `components/Blocks.tsx`: every visual block type. `components/PageView.tsx`: hero, rows, showcase, pager. `components/Shell.tsx`: sidebar, search, scroll spy.
- Run: `npm install`, `npm run dev`, `npm run build` (must pass before pushing).

## Frame rules (measured from Joisti, keep them exact)
- Sidebar 232px #F6F6F6; nav items 36px/14px; sub-items 13px; search shows "Search" only.
- Canvas #F4F4F4; line #E8E8E8; tile fill #ECECEC; radius 4px.
- Hero 460px, padding 80px 20px 24px, title Geist Light clamp(48px, 12.5cqw, 148px). Cover title clamp(52px, 14cqw, 190px).
- Section row: padding 76px 0, top hairline except the first. Showcase (visuals): margin 56px 0 76px. Tiles: gap 8px, padding 20px, captions 11px at left 20 / bottom 14. Page bottom 150px before the pager. Pager 136px tall, padding 28px 40px, hover brightness(.95).
- Motion: Arrive cubic-bezier(0,.01,.38,.95), Glide cubic-bezier(.77,0,.175,1). Section reveal: fade .4s linear + rise 32px .65s. Tiles: rise 28px, scale .94, 70ms stagger from 80ms. Curtain .8s. Headline lines 1s Glide, 90ms apart. Respect reduced motion.
- Page scales up past 1600px (zoom on `.g-scale`).

## Decisions
- No AI-mode toggle; AI content is served as markdown files plus a "For AI" row on the Introduction.
- No "Made in" badge.
- Every page header is a solid brand colour (the Logo page uses the mark gradient). The mosaic lives in the cover and in the Visual identity video, never in a header.
- 12 pages: Introduction, Strategy, Products & naming, Logo, Colour, Typography, Visual identity, Iconography, Data visualisation, Language, Presentations, Resources. Removed by the owner: Imagery and Layout (2026-11-28); Applications, Motion, Social media and Made with AI (2026-12-02). The old addresses /graphics, /motion, /social-media and /made-with-ai are small forwarding pages (`components/Forward.tsx`), never in the sidebar or search. The motion system itself (easing, reveals, `useInView`) stays. Phase 2: Co-branding, Claims & proof.
- British spelling, sentence case. INARA always in capitals.
- Interface icons (Untitled UI, from the Breathe UI kit) are downloadable one SVG at a time; never as a full-set zip (licence).

## Logo
Real vector logo from breatheesg.com is in `public/files/logo/` (colour, black, white, mark, wordmark) and as paths in `lib/logo.ts`; `components/Mark.tsx` renders it (Mark, Wordmark, Lockup). Mark gradient #00AEEF to #39B54A. Never redraw it.
- Logo page (`/logo`): built 1:1 with Figma node 1831:57 from `docs/logo-page-spec.md`, in `components/LogoBlocks.tsx` (Construction, Logos, Clearspace, Misuse; no Logo colours for now). Every logo tile has the Colour / Black / White toggle and SVG + PNG downloads (`public/files/logo/` and `public/files/logo/png/`). Misuse tiles apply CSS treatments to the real logo. Hero is the mark gradient, #00AEEF bottom-left to #39B54A top-right, as in Figma (owner's decision; Depth was tried and dropped). Only this hero uses the gradient.

## Cover (Introduction)
The cover is an animated grid drawn on a canvas. **Its motion is exempt from the Joisti motion spec** (owner's decision): keep its timings and curves as they are; don't "fix" them to Arrive/Glide. `components/CoverGrid.tsx` picks the style set by `COVER_STYLE` in `lib/coverGrid.ts`; each style is its own file in `components/covers/`.
- **Falling blocks (`covers/FallingBlocks.tsx`, style `blocks`) is the user's approved favourite. Never delete or rewrite it; add new styles as new files and switch back to `blocks` when asked.**
- Breathing wave (`covers/BreathingWave.tsx`, style `wave`, settings in `BREATH`): the selected cover, approved by the user. A slow, calm breath (9.5-12s, varied depth). Each breath uses one of four still shapes (clouds, rings, diagonal bands, bloom; never the same twice in a row) and morphs smoothly into the next across the whole out-breath (the next breath is always prepared in advance so the blend works). Bar colours drift slowly across greens, blues and lilacs. Base rule: no colour behind the title words. At most 10% of bars there may glow at 10% (`titleLeakShare`, `titleLeak`). Around the words the dark area has a soft, uneven, slowly shifting edge that only ever widens it (the user did not want a perfect box, but colour must never come in over the words); the bottom right gets extra colour. Keep it calm: no sparkles, no sliding shapes, no tiles or rising columns (all tried and rejected).
- Bars and colours come from Figma (Breathe ESG Reskin): frame 1819:2 for the grid, node 1816:5016 for the solid colours. 24 x 109 bars, 73 x 8, on #080B12; base bars are white at 4%.
- One block = one column x 4 bars. Pieces of 3-4 blocks fall smoothly, drift sideways into place, land with a soft glow and stack on a floor just above the title. Full rows light up and clear; if the stack passes 45% of the space, the bottom row clears. No stepping: all motion is continuous.
- Tune speed, spawn rate and clearing in `COVER_MOTION`.
- Pauses off screen and in hidden tabs; reduced motion shows a still stack.
- No logo or date on the cover. Title is white, always two lines (Brand / Guidelines).
- To use a still image instead, set `COVER_IMAGE` in `lib/brand.ts` (2400 x 1800, dark artwork, keep the bottom-left calm).
- Don't run `npm run build` while `npm run dev` is running: they share `.next` and the dev server breaks.

## Icons
- Iconography page built 1:1 with Figma node 1851:310 from `docs/iconography-page-spec.md`, in `components/IconBlocks.tsx`. Never redraw or trace an icon; render only from `lib/icons.ts`.
- Brand icons (24, isometric, 64 × 64): PNG per icon on hover, all as SVG and PNG zips (`public/files/icons/`). Interface icons (44 Untitled UI, line and solid, 16 × 16): one SVG per icon on hover, no names shown, no full-set zip.
- `design-source/` holds the Figma exports (`breathe-icons-v2.json`). Keep it. `node scripts/import-icons.mjs ./design-source/breathe-icons-v2.json` regenerates `lib/icons.ts` and the icon files; don't re-run it unless the icons change.

## Data visualisation
- Built 1:1 with Figma 1898:788 (light) / 1898:1135 (dark) from `docs/data-visualisation-page-spec.md`. Charts are plain SVG in `components/DataViz.tsx` (no chart library); copy and data in `content/data-visualisation.ts`; tokens in `lib/dataviz.ts` (also generates `public/files/dataviz/` in prebuild/predev via `scripts/generate-dataviz-files.ts`).
- The only page with dark mode: its Light | Dark switch sets `data-theme="dark"` on `<html>` and removes it on leave (effect cleanup, pagehide). Always starts light, never saved. No other page may read or set `data-theme`.
- Every chart animates once on scroll (`dv-` keyframes in globals.css, Arrive); switching mode never replays it; reduced motion shows the final state.

## Visual identity (was Graphics)
- Built from `docs/visual-identity-page-spec.md` (Figma 2122:790) in `components/VisualIdentity.tsx`; content in `content/visual-identity.ts`. `/graphics` is a small page that forwards to `/visual-identity` (meta refresh + canonical).
- "The mosaic" is the first section (title row + the mosaic video `public/files/visual-identity/mosaic.mp4` as its showcase); art direction tiles drawn from `docs/visual-identity-tiles.json`, animated as one story (`vi-` keyframes) that loops: play ~3.7s, hold 2.5s, fade out, replay (owner's decision, like the cover). It only replays while visible; reduced motion shows the final picture.
- Gallery: drop square images in `public/files/visual-identity/posts/` (01-…, 02-… sets the order; alt text from the file name) and rebuild. `scripts/generate-posts.ts` writes `content/visual-identity-posts.json` (git-ignored) in predev/prebuild.

## Waiting on assets (placeholders today)
Cover image, final palette, photos, icon artwork, deck template, social kit, contact for the Contact section.
