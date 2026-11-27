# Logo page: build spec (1:1 with Figma)

Source of truth: Figma "Breathe ESG Reskin" (key UfxHDpyh3XyF65Ec8WDTo8), Playground page, frame **"Brand guide / Logo · 1440"** (node 1831:57). Values below are the exact numbers used to build that frame at a 1440px viewport (sidebar 232, main 1208, content 1128). Frame rules, motion and tile basics are in `docs/joisti-reference.md`; this file only covers the Logo page.

## Logo artwork: never redraw
- Use only the files in `public/files/logo/` and the paths in `lib/logo.ts` (rendered by `components/Mark.tsx`: `Mark`, `Wordmark`, `Lockup`).
- Geometry of the primary logo (viewBox 0 0 681 88): mark 0–84.02 × 0–87.06; wordmark 99.85–680.77 wide, cap top 15.79, baseline 69.71. Gap between mark and wordmark: 14.85 units. Mark gradient #00AEEF → #39B54A (top-left green, bottom-right blue, as in the SVG).
- Ink for the logo on light grounds: #1B1B1B.

## Downloads (SVG and PNG)
Every logo tile offers **both** formats, for the colour version currently selected in its toggle.
- SVG: `public/files/logo/<name>.svg`
- PNG (transparent, already rendered from the SVGs): `public/files/logo/png/<name>.png`. Lockups and wordmarks are 2400px wide, marks 1024px tall.

| Tile | Colour | Black | White |
|---|---|---|---|
| Primary logo | `breathe-esg-logo` | `breathe-esg-logo-black` | `breathe-esg-logo-mono-white` |
| Mark | `breathe-esg-mark` | `breathe-esg-mark-black` | `breathe-esg-mark-white` |
| Wordmark | `breathe-esg-wordmark-black` | `breathe-esg-wordmark-black` | `breathe-esg-wordmark-white` |

(`breathe-esg-logo-white` = colour mark with a white wordmark, for dark grounds; list it under Resources.)

Download control: on tile hover, a pill group fades in bottom-right (right 14, bottom 12, opacity 0 → 1 and translateY 4px → 0, 0.25s Arrive). Two pills side by side, 8px apart: **SVG** and **PNG**, each 32px tall, radius 10px, background rgba(219,219,219,.92), 12.5px Medium, a 12px download icon before the label. Use the `download` attribute with a clear file name. Keyboard focus shows the pills too. On touch screens (no hover) show them always.
When the White toggle is active, the tile ground turns to Night (#080B12) so the white logo is visible; Colour and Black use the normal tile #ECECEC.

## Page
- Hero: 460px, background: the **mark gradient**, #00AEEF bottom-left to #39B54A top-right (`linear-gradient(to top right, …)`), as in the Figma frame. Decided by the owner on 2026-11-27 (Depth was tried and dropped). Title "Logo", white, Geist Light 148px, line-height 136.16px (.92), letter-spacing −4.44px (−3%), left 20, top 282.
- Sections in order: Construction, Logos, Clearspace, Misuse. (No Logo colours section for now.) Sidebar sub-items match these four.
- Section row: title 24px Regular / 28.8 / −0.72px, #111; body 17px / 24.14 / −0.17px, #5C5C5C; two 552px columns, gap 24; padding 77 top (incl. 1px hairline #E8E8E8, none on the first) and 76 bottom. Showcase follows immediately; 8px gaps; 76px after.
- Tiles: #ECECEC, radius 4, clipped. Captions 11px / 16.5 / −0.11px, #5C5C5C, left 20, 14px from the bottom.

## 1. Construction (one tile, 1128 × 440)
- Primary logo (colour) 632px wide (scale 632/681 = .928), at x 248, vertically centred (y ≈ 179.2).
- Dashed guides across the full tile: 1px, #111 at 14% opacity, dash 3 gap 3, drawn on the half pixel.
  - Vertical at the logo's x positions: mark left (0), mark right (84.02), wordmark left (99.85), wordmark right (680.77), each × .928 + 248.
  - Horizontal at y: mark top (0), wordmark cap top (15.79), baseline (69.71), mark bottom (87.06), each × .928 + 179.2.
- No caption.

## 2. Logos
- Row 1: one tile 1128 × 448, caption "Primary logo". Logo 609px wide, centred.
- Row 2: two tiles 560 × 280: "Mark" (mark 106px tall, centred) and "Wordmark" (wordmark 0.55 scale ≈ 320px wide, centred).
- Each tile: Colour / Black / White toggle top-left at left 12, top 10. Pills 24px tall, 9px side padding, 2px apart, 12px / 18 / −0.12px, fully rounded; active pill background rgba(17,17,17,.09). Plus the SVG / PNG download pills (above).

## 3. Clearspace
- Row 1: tile 1128 × 360, caption "Primary logo". Logo 500px wide, ink (#1B1B1B), centred. Clearspace unit c = half the mark height = 32.3px.
- Row 2: two 560 × 280 tiles: "Mark" (86px tall, c = 43) and "Wordmark" (scale .48, c = 13).
- Around each logo: a box = logo + c on every side, 1px **dashed** (3/3) border rgba(255,59,107,.22), radius 2. In each corner of the box a c × c square, fill rgba(255,59,107,.035), with the mark centred inside at 70% of c, ink, 14% opacity.

## 4. Misuse (six tiles, three per row, each (1128 − 16) / 3 ≈ 370.7 × 280)
Logo base: colour primary logo 190px wide, centred, unless the mistake says otherwise. Every tile has a strike line from (18% , 72%) to (82%, 28%) of the tile, 1px #111 at 32% opacity, drawn above the logo.

| Caption | Treatment |
|---|---|
| Don’t stretch it | 120px wide logo, then scale x 1.8, y 0.8 (final 216 × 12.4) |
| Don’t rotate it | 152px wide, rotated −16° (rising to the right), centred by its bounding box |
| Don’t recolour it | whole logo #FF3B6B |
| Don’t add effects | drop shadow 0 10px 8px rgba(0,0,0,.35) |
| Don’t outline it | no fill, 0.75px #1B1B1B stroke on every shape |
| Don’t let it fade out | whole logo #D8D8D8 |

Section text: "Keep the logo as it was drawn. Don’t stretch, rotate, recolour or outline it, add shadows or other effects, or let it fade into the background."

## 5. Pager
Previous: Products & naming (#E9E9E9). Next: Colour (#DEDEDE). 136px tall, label 22px / 26.4 / −0.66px at 40/28, chevron 18px at 40/90.

## Check before pushing
Open http://localhost:3000/logo at 1440 × 900 next to the Figma frame and compare tile by tile. Click every download (SVG and PNG, all three colours): each must download the right file and open cleanly.
