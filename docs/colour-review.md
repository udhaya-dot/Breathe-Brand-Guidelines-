# Colour page review and Gradients section spec

Reviewed 27 Nov 2026: the guide's Colour page (localhost:3000/color) against the colours actually rendered on breatheesg.com (14 pages: home, the 8 solution pages, resources, pricing, about us, careers, contact; computed styles of every element) and the Figma gradient set (Breathe ESG Reskin, node 1816:5014).

## What the website really uses

| Role | Website values | In the guide today |
|---|---|---|
| Page ground | #FCFCFC (every page), #FFFFFF, #F8F8F8, #F1F2F1 | Paper #FFFFFF, Fog #F4F4F2 (Fog is not used on the site) |
| Dark grounds | **#080B12 (every page)**, #121419 (10 pages, the largest dark area), #0F1117 (home) | Night #0F1117 only |
| Text | #1B1B1B, #171717, #6D6D6D; on dark: #F7F7F7, #E1E1E1, #DCDCDC, light blue #CAE3FF | Ink, Graphite, Stone; no "text on dark" colours |
| Lines | light #DFDFE2; dark #2D3036, #393C41 at 50%, #2F4258 | none |
| Colour (mosaic and gradients, 11 pages) | Sky #61BDF0, Light sky #A6E0F7, Leaf #78DE6B, Mint #BFF2C7, **Lilac #B599D9** | Leaf #A6E890, Sky #8FCFE8, Mint #D3F2CB, Ice #DCF4FC; **no lilac at all** |
| Soft field gradients (8 pages) | #E8F7FC → #C4A8D9 → #7DCFF5; #76CDF5 → #74CBFC → #C3F9C1 → #E7DBEE | none |
| Logo gradient | #00AEEF → #39B54A | only on the Logo page |
| Deep greens and blues | not used (one #2F6B3A label, one #2F4258 line) | Forest #1E4A2A, Depth #0E3A52 (invented) |

Dark share: the home page is about 22% dark (#0F1117 + #080B12 bands); solution pages have larger dark areas (#121419). The Proportion section says Night 8%.

## Problems on the Colour page
1. **Lilac is missing.** #B599D9 (and #C4A8D9, #E7DBEE) is one of the five mosaic colours on the site and in Figma.
2. **Night is the wrong value.** The site's dark ground is #080B12 (also our cover); #121419 is the raised dark surface. #0F1117 appears on one page only.
3. **Leaf and Sky are averaged, not real.** The site's colours are #78DE6B and #61BDF0 (with #BFF2C7 and #A6E0F7 as the light steps). Our #A6E890 / #8FCFE8 / #D3F2CB / #DCF4FC do not appear on the site.
4. **Forest and Depth are invented.** Neither exists on the site. All the "deep on tint" combinations rest on them.
5. **Paper and Fog do not match.** The site's page ground is #FCFCFC; quiet panels are #F8F8F8 / #F1F2F1.
6. **No colours for text and lines on dark**, though half the site's sections are dark.
7. **The logo gradient is not in the palette.**
8. **Proportion understates dark** (8% vs ~22%+ on the site).
9. **No gradients section**, though gradients are how colour shows up on the site (mosaic pixels and soft fields).

None of this is the build's fault: the palette was a quick draft. The page structure (palette, proportion, combinations, misuse, modes) matches Joisti and works.

## Suggested palette (to confirm with the owner)
- Neutrals: Ink #1B1B1B, Graphite #383838, Stone #6D6D6D, Paper #FCFCFC, White #FFFFFF, Fog #F8F8F8.
- Dark: Night #080B12 (ground), Night raised #121419 (cards, bands), Line on dark #2D3036, text on dark #F7F7F7 / #DCDCDC, Ice text #CAE3FF.
- Colour (the five pixel colours): Sky #61BDF0, Light sky #A6E0F7, Leaf #78DE6B, Mint #BFF2C7, Lilac #B599D9. Soft tints for fields: #E8F7FC, #C4A8D9, #E7DBEE.
- Logo only: #00AEEF → #39B54A.
- Drop Forest and Depth, or keep them only if the owner wants deep brand grounds (they are not on the website).

## New section: Gradients (after Palette, before Proportion)
Sidebar label: "Gradients". Same row + showcase pattern as every section.

**Row text:** "Colour on Breathe ESG mostly arrives as gradients: small pixels that shift from one pastel to the next, and soft fields of light behind product shots. Every gradient uses the five pixel colours, light on dark or light on light. The logo gradient belongs to the mark alone."

**Showcase**
1. **Logo gradient**: one full-width tile (1128 × 280): a 135° field #00AEEF → #39B54A, the mark in white bottom-left, caption "Logo gradient · the mark only". Hex values bottom-right in Geist Mono 12px. Click copies the CSS.
2. **Pixel gradients**: six tiles, three per row (thirds, 280 tall). Each tile shows a 2-colour linear gradient running along the long side (90°), with name, stops and a copy button:
   - Sky to Leaf: #61BDF0 → #78DE6B (the most used)
   - Light sky to Leaf: #A6E0F7 → #78DE6B
   - Mint to Lilac: #BFF2C7 → #B599D9
   - Light sky to Lilac: #A6E0F7 → #B599D9
   - Sky to Lilac: #61BDF0 → #B599D9
   - Mint to Sky: #BFF2C7 → #61BDF0
   Under the six, a strip tile (1128 × 160) on Night #080B12 showing 24 bars (73 × 8) using these gradients, like the cover, captioned "In use: pixels on Night".
3. **Field gradients**: two half tiles (560 × 360), vertical (180°):
   - Morning: #E8F7FC → #C4A8D9 → #7DCFF5
   - Daylight: #76CDF5 → #74CBFC 50% → #C3F9C1 75% → #E7DBEE
   Caption: "Behind product shots and hero visuals".
4. **Do / don't** (four thirds-style tiles, reuse the colour misuse pattern): don't put text on a gradient; don't use the logo gradient on anything but the mark; don't mix in colours outside the five; don't use more than three stops.

**Copy behaviour:** each tile has a "Copy CSS" control (same as palette swatches: click copies, "Copied" fades in 0.25s Arrive). Copies e.g. `linear-gradient(90deg, #61BDF0 0%, #78DE6B 100%)`.

**AI file:** add the gradients to `lib/brand.ts` (e.g. `GRADIENTS`) so they flow into `brand.md` with names, stops, angles and the rules above.

**Motion:** standard tiles (Joisti reference). No animated gradients except the in-use strip, which may shift slowly like the cover (optional, respect reduced motion).
