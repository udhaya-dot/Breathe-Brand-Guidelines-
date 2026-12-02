# Visual identity page: build spec (replaces Graphics)

Source of truth: Figma "Breathe ESG Reskin" (key UfxHDpyh3XyF65Ec8WDTo8), Playground page, frame **"Brand guide / Visual identity · 1440"** (node 2122:790). The numbers below are for a 1440px viewport (sidebar 232, main 1208, content 1128). The frame, rows, tiles and motion work exactly like every other page: see `docs/joisti-reference.md` and CLAUDE.md. Light only (no dark mode on this page).

## What changes
- The **Graphics** page becomes **Visual identity**:
  - new slug `visual-identity`, content file `content/visual-identity.ts`;
  - delete the old Graphics content (mosaic, Night and glow, Patterns, Do and don't sections).
- Keep a tiny page at `/graphics` that sends people to `/visual-identity`. With static export, use a meta refresh plus a `<link rel="canonical">`; keep it out of the sidebar and search.
- Rename the page everywhere:
  - the sidebar ("Visual identity" sits between Typography and Iconography);
  - the pagers (Typography's next and Iconography's previous);
  - search;
  - `brand.md` and `llms.txt`;
  - any links;
  - the CLAUDE.md line "Mosaic only on the cover and the Graphics header". The hero is now a solid band, and the mosaic lives in the video.
- New assets, already in the repo:
  - `public/files/visual-identity/mosaic.mp4` (1200 × 680, 5s loop, 2.9 MB);
  - `public/files/visual-identity/mosaic-poster.jpg` (its first frame);
  - `docs/visual-identity-tiles.json` (exact square positions and colours for the art direction tiles).

## Page

### Hero
- 460px, background **Mint #BFF2C7**, title "Visual identity" in Ink #1B1B1B, Geist Light 148 / 136.16 / −4.44px, bottom-left like every page.
- No mosaic, no video in the hero.

### Sidebar and pager
- Sidebar sub-items: Overview, Art direction, In use.
- Pager: previous Typography, next Iconography.

### 1. Mosaic video (first thing under the hero, no row title)
- Top padding 40. One tile, 1128 wide, aspect ratio 1200 / 680 (639px tall at 1128), radius 4, `overflow: hidden`.
- `<video src="/files/visual-identity/mosaic.mp4" poster="/files/visual-identity/mosaic-poster.jpg" autoplay muted loop playsinline preload="metadata">`, `object-fit: cover`, no controls. Give it `aria-hidden`; it's decoration.
- Pause it when it's off screen (IntersectionObserver) and while the tab is hidden; play again when it's back.
- Under `prefers-reduced-motion: reduce`, don't autoplay: show the poster only.
- It rises in with the normal tile reveal.

### 2. Overview (lead)
Label "Overview". Lead (30px / 38.4, max 840):
"Breathe brings the many pieces of an organisation together: people, teams, data and responsibility. Our graphics show the same thing. Small pieces gather, connect and build something larger, so every shape you see is part of one system."

### 3. Art direction
- Row title "Art direction".
- Text: "Complexity is the problem we solve, so it is where our graphics start. Scattered fragments find each other, connect, settle into structure, and one part lights up green when the system is working. Abstract, never literal: no org charts, no buildings."
- Four tiles, 276 × 340, gap 8, tile fill #ECECEC, radius 4. Each tile has:
  - the number "01"…"04" (11px Geist Mono #707070) at 20, 20;
  - the name (17px Medium #111111) at 20, 38;
  - text (12.5px / 18 #5C5C5C, width 236) at 20, 64.

  | # | Name | Text |
  |---|---|---|
  | 01 | Fragment | Many separate pieces: people, metrics, evidence. |
  | 02 | Connect | Lines show who owns what and how data flows. |
  | 03 | Structure | Pieces settle into a grid, like an organisation. |
  | 04 | Act | The system works: one part lights up green. |
- A small "→" (16px #707070) sits at x 262, y 170 in tiles 1–3, pointing to the next tile.
- Draw the art as one SVG per tile, using `docs/visual-identity-tiles.json` exactly. The coordinates are px inside the 276 × 340 tile:
  - squares are square, never rounded;
  - lines are 1px #1B1B1B at 35%;
  - "Act" = the Structure grid with the 9 `ActLit` squares recoloured.
- Scale the SVG with the tile on smaller screens. Below 900px the tiles go 2 × 2; below 560px, one column.

**Animation:** one story across the four tiles. It plays once, when the row scrolls into view. Use the Arrive curve cubic-bezier(0,.01,.38,.95) unless stated, CSS transforms and opacity only, and start ~250ms after the tiles' own reveal.

| Tile | Starts at | Motion |
|---|---|---|
| Fragment | 0s | Each square drifts in from a random offset of 24–48px in a random direction: opacity 0→1, 0.9s, 45ms stagger in random order. Then the squares keep a very slow idle drift of ±2px over 6s, ease-in-out, alternating. This is the only loop, and it stops under reduced motion. |
| Connect | 0.7s | The squares pop in at their spots (scale .6→1, opacity, 0.35s, 30ms stagger). Then each line draws from end to end (stroke-dashoffset, 0.45s, 60ms stagger). |
| Structure | 1.6s | Every square flies into its grid spot from a scattered start: translate from a random ±40px offset, scale .6→1, opacity 0→1, 0.7s. The stagger runs along the diagonal (column + row) × 18ms, so the grid assembles from top-left to bottom-right. |
| Act | 2.7s | The grid appears already assembled (fade 0.3s), in the Structure colours. After 0.25s, the 9 lit squares change colour to their green, rippling out from the centre (centre first, then edges, then corners; 70ms apart, fill transition 0.5s), each with a small pulse (scale 1→1.12→1, 0.5s). |

- The arrows fade in (0.3s) as the next tile starts.
- Under `prefers-reduced-motion`, show every tile's final state straight away.

### 4. In use (gallery)
- Row title "In use".
- Text: "LinkedIn posts made by our design team with this system, all at the same square post size (1080 × 1080). Each one is built from the same pieces, so they look like they belong together."
- **Grid:**
  - 3 columns, gap 8, every item square (aspect-ratio 1 / 1), radius 4, `object-fit: cover`;
  - `loading="lazy"`, a `srcset` if you make smaller copies, and alt text from the file name (for example "breathe-post-03-inara-launch.jpg" → "INARA launch");
  - 2 columns below 900px, 1 column below 560px.
- **The images come from a folder, so adding posts needs no code:**
  - Put the files in `public/files/visual-identity/posts/` (jpg, png or webp, ideally 1080 × 1080).
  - At build time (`scripts/generate-md.ts` already runs before dev and build; add a small step there or a new prebuild script), list that folder, sort by file name, and write `content/visual-identity-posts.json`. The page reads that list.
  - So the order is the file-name order: name them `01-…`, `02-…`.
- **Empty folder:** show six #D9D9D9 squares with the caption "Posts coming soon" (11px #5C5C5C, bottom-left of the first square), so the page never looks broken.
- **Motion:** the normal tile reveal for each image (rise 28px, scale .94, 70ms stagger, capped at the first 9 images). Images further down reveal as they scroll in.
- **Click an image** to open it large in a simple lightbox:
  - dark backdrop rgba(8,11,18,.88), the image up to 90vh, a close button top right;
  - Esc closes it, the left and right arrow keys move between posts;
  - focus is trapped while it's open and returns to the image when it closes;
  - open and close fade over 0.25s.
- Don't add a fade at the bottom of the grid. The Figma fade only shows that the grid continues.

## AI markdown
`/visual-identity.md` and `/brand.md` get a short text version:
- **The idea:** fragments → connect → structure → act; many pieces of an organisation becoming one system.
- **Primitives:** blocks, squares/nodes, lines, grids, stepped forms, data marks, cropped forms.
- **Colours:** the soft greens and blues from the mosaic, with green as "active".
- **What to avoid:** no literal org charts, no buildings, no clichés (leaves, globes, hands with plants, wind turbines).
- **Gallery:** list the post count, not the images.

## Done when
- `/visual-identity` matches the Figma frame at 1440.
- The video plays muted and looping, pauses off screen, and shows the poster under reduced motion.
- The four tiles animate once in sequence.
- Dropping a new image into `public/files/visual-identity/posts/` and rebuilding adds it to the gallery.
- `/graphics` sends people to the new page.
- `npm run build` passes.
