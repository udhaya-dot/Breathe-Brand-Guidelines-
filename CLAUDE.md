# Breathe ESG brand guide

Live: https://breathe-brand-guide-rho.vercel.app (Vercel, deploys on every push to `main`).
Owner: Udhaya Seelan (senior product designer). Repo: udhaya-dot/Breathe-Brand-Guidelines-.

## What this is
A brand guidelines site for Breathe ESG, built as a 1:1 copy of Joisti's frame and motion
(reference: https://joisti.com/gleam). Two readers:
1. People: new joiners should read it and feel the brand.
2. AI tools: the team pastes the site link (or /brand.md) into Claude, ChatGPT or Cursor to make decks, posts and one-pagers.

## How it is built
- Next.js 15 (static export), plain CSS in `app/globals.css`, Geist + Geist Mono via the `geist` package.
- `content/*.ts`: one file per page. **All copy and rules live here.** Types in `lib/types.ts`.
- The same content builds the pages and, in `prebuild`, the AI files: `public/brand.md`, `public/<slug>.md`, `public/llms.txt` (`scripts/generate-md.ts`, `lib/markdown.ts`). Those generated files are git-ignored.
- `lib/brand.ts`: site URL, palette (DRAFT, sampled from breatheesg.com), mosaic colours, easing curves.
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
- Mosaic only on the cover and the Graphics header; other headers are solid brand colours.
- 18 pages (Joisti's 13 adapted plus Products & naming, Data visualisation, Presentations, Social media, Made with AI). Phase 2: Co-branding, Claims & proof.
- British spelling, sentence case. INARA always in capitals.
- Untitled UI icons are shown, never offered for download (licence).

## Logo
Real vector logo from breatheesg.com is in `public/files/logo/` (colour, black, white, mark, wordmark) and as paths in `lib/logo.ts`; `components/Mark.tsx` renders it (Mark, Wordmark, Lockup). Mark gradient #00AEEF to #39B54A. Never redraw it.

## Cover image (Introduction)
Set `COVER_IMAGE` (and optionally `COVER_IMAGE_MOBILE`) in `lib/brand.ts` to the Cloudinary URL. The image fills the cover with object-fit: cover.
- Desktop artwork: 2400 × 1800 (4:3). Keep the bottom-left ~65% width × 40% height calm and light (the "Brand Guidelines" title sits there in Ink) and the top 120px calm (logo left, date right). On wide screens the top and bottom crop by up to ~15%; on 1280px screens the sides crop slightly. Keep key shapes inside the middle 70%.
- Mobile artwork (optional): 1080 × 1920 (9:16), same calm zones.
- Export as WebP or high-quality JPG, under 500 KB. With Cloudinary add `f_auto,q_auto` to the URL.

## Waiting on assets (placeholders today)
Cover image, final palette, photos, application mockups, icon artwork, deck template, social kit, contact for the Contact section.
