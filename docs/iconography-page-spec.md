# Iconography page: build spec (1:1 with Figma)

Source of truth: Figma "Breathe ESG Reskin" (key UfxHDpyh3XyF65Ec8WDTo8), Playground page, frame **"Brand guide / Iconography · 1440"** (node 1851:310). Numbers below are the exact values used in that frame at a 1440px viewport (sidebar 232, main 1208, content 1128). Frame, motion and tile basics: `docs/joisti-reference.md`.

## Icon artwork: never redraw
Two sets, imported from Figma by `scripts/import-icons.mjs` (see "Importing the icons" below):
- **Brand icons** (24): Breathe's own isometric icons. Figma components "Brand icon / <name>" (holder node 1848:57), cleaned from the originals (node 1845:5461): transparent background, one exact gradient #5BD302 → #53D0E9, pin icon re-aligned. 64 × 64 viewBox. Downloads: PNG per icon on hover; all icons as an SVG zip and a PNG zip.
- **Interface icons** (44): Untitled UI icons from the Breathe UI kit library, in **Line** and **Solid**, same names and order. 16 × 16 viewBox, `currentColor`. Downloads: one SVG per icon, in the style currently selected (the owner chose to offer these; see the licence note at the end).
Render both from `lib/icons.ts` as inline SVG. Never redraw, trace or swap in another icon library.

## Page
- Hero: 460px, background **#A6E0F7** (Light sky, website value; palette still being decided), title "Iconography" in Ink #1B1B1B, Geist Light 148 / 136.16 / −4.44px, left 20, top 282.
- Sidebar sub-items: Overview, Brand icons, Construction, Principles, Interface icons, Sizes, Usage.
- Pager: previous Graphics (#E9E9E9), next Data visualisation (#DEDEDE). (Imagery page removed.)
- Section rows, tiles, captions: same as every page (title 24px, body 17px #5C5C5C, two 552 columns, padding 77/76, showcase gap 8, 76 after). Tiles #ECECEC, radius 4.

## 1. Overview (lead, no tile)
Padding 76 top and bottom. Label "Overview" 13px / 19.5, #5C5C5C, −0.13px. 20px gap. Lead 30px / 38.4, −0.75px, ink, max width 840:
"Breathe ESG uses two sets of icons. Brand icons are our own: isometric drawings in one gradient line, made for the website, decks and social posts. Interface icons come from Untitled UI and do the small, practical jobs, like buttons, lists and labels. Each set has its own place; never mix them."

## 2. Brand icons
Text: "Twenty-four icons drawn for Breathe ESG. Use them to introduce a feature, a step or an idea on the website, in decks and on social posts. Each icon has one meaning: use the same icon for the same idea every time. Hover an icon to download it as a PNG, or take the whole set below."
- One tile 1128 × 800. Grid of 6 columns × 4 rows, cells 168 wide × 152 tall, grid centred (starts x 60, y 84). Icons 64px, centred horizontally in the cell, 14px above the cell's vertical centre (room for the hover pill). Order as in `BRAND_ICONS`.
- Caption "Brand icons · 64 px" (left 20, bottom 14).
- Bottom-right (right 14, bottom 12): two pills "All as SVG" and "All as PNG" (32px tall, radius 10, rgba(219,219,219,.92), 12.5px Medium, 12px download icon, 8px apart), linking to `/files/icons/breathe-brand-icons-svg.zip` and `-png.zip`. Always visible.
- **Hover (and keyboard focus) on an icon**: a 128 × 128 rounded (10px) #E2E2E2 square fades in behind the icon (0.25s Arrive), and a white pill "PNG" with a 12px download icon (24px tall, radius 8, 11px Medium, shadow 0 1px 3px rgba(0,0,0,.08)) appears centred 6px below the icon. It downloads `/files/icons/brand/png/<name>.png` (file name `breathe-<name>.png`). On touch screens, the first tap shows it. Title/tooltip = the meaning from `BRAND_ICONS`. The Figma frame shows this state on the "signal" icon.

## 3. Construction
Text: "Every brand icon is drawn on a 64px square in true isometric, with lines at 30°. One 1px line runs from green (#5BD302) at the top to cyan (#53D0E9) at the bottom. Faces turned away from the light take a soft lilac fill (#B566FE at 20–30%); everything else stays open."
- Two tiles 560 × 420.
- Left (#ECECEC): **the same keyline grid as Joisti**: a 290 × 290 square centred horizontally, 12px above centre, divided 24 × 24 (lines every 290/24 px, 1px, ink at 14%), with keylines at ink 34%, 1px: the outer square, an inner square inset by 2 units (20 × 20 units), both diagonals and a circle of radius 10 units centred. Draw it as an SVG with `viewBox="0 0 24 24"` and `vector-effect: non-scaling-stroke`, exactly like Joisti. The **"network"** icon at 290px on top. Specs bottom-left (left 20, bottom 14), 12px #5C5C5C, 16px apart: "64 × 64 px canvas" · "1 px line" · "30° isometric".
- Right: Night #080B12 tile, the "network" icon at 290px in the same position, no grid.

## 4. Principles
Text: "A few qualities run through the whole set. New icons should follow them so they sit comfortably next to the rest."
Three columns (thirds ≈ 370.7 wide): a square tile with a 96px icon centred, then 12px gap, then 14px / 19.6 / −0.14px ink text:
- layers · "Isometric, always at 30°."
- documents · "One 1px line, one gradient."
- pyramid · "Lilac only on the faces in shade."

## 5. Interface icons
Text: "For buttons, lists, labels and other small jobs we use Untitled UI icons, the same set as the Breathe platform. These are the 44 we use most in brand work, in line and solid. Switch styles at the top left; hover an icon to download its SVG."
- One tile 1128 × 560. 11 columns × 4 rows, cells 88 × 88, grid centred (starts x 80, y 108). Icon drawn at 24px (viewBox 16, scale 1.5), Ink #1B1B1B, centred in the cell, 6px above centre. Line style keeps a 1.5px stroke visually (`vector-effect: non-scaling-stroke`). **No names under the icons**; the name is the tooltip/aria-label.
- **Style toggle** top-left (left 12, top 10): "Line" / "Solid" pills, same component as the logo colour toggle (24px tall, 9px padding, 12px text, active pill rgba(17,17,17,.09)). Default Line. Switching swaps every icon in place (crossfade 0.25s Arrive). Remember the choice in localStorage (wrapped in try/catch).
- Caption "Untitled UI · 16 px · line and solid".
- **Hover (and focus) on an icon**: a 72 × 72 rounded (10px) #E2E2E2 square fades in behind it, and a white "SVG" pill (same as the brand PNG pill) appears centred 2px below the icon. It downloads `/files/icons/untitled/<line|solid>/<name>.svg` for the selected style (file name `untitled-<name>-<style>.svg`). The Figma frame shows this on "globe-02"; the Solid state is shown in the separate frame "Interface icons · Solid state (preview)".
- Order (same for both styles): database-01, cloud-01, file-06, file-check-02, target-04, scales-02, dataflow-03, bar-chart-10, line-chart-up-01, users-01, building-07, truck-01, lightning-01, droplets-01, trash-01, globe-02, shield-tick, search-lg, stars-02, upload-cloud-01, link-03, clock, calendar, check-circle, arrow-right, arrow-up-right, plus, check, x-close, download-01, mail-01, settings-01, lightbulb-02, flag-01, pie-chart-01, layers-three-01, marker-pin-01, file-search-02, bell-01, lock-01, filter-lines, cpu-chip-01, sun, message-chat-circle (= `UNTITLED_ORDER`; update `ICON_SET` in `content/iconography.ts` to match).

## 6. Sizes
Text: "Each set is drawn for a few sizes. Use these rather than scaling freely, so lines stay crisp: brand icons from 32 to 96px, interface icons at 16, 20 or 24px with a 1.5px stroke."
- One tile 1128 × 280. Left group label "Brand icons" (11px #5C5C5C) at x 120, y 40: the "storage" icon at 32, 48, 64, 96, bottoms aligned at y 172, 56px apart, size labels "32 px" etc. 12px #707070 centred under each at y 182.
- A 1px #D9D9D9 divider at x 690, y 60, 160 tall.
- Right group "Interface icons" at x 760: database-01 at 16, 20, 24 (1.5px stroke), same alignment and labels.

## 7. Usage (misuse pattern)
Text: "Keep each set doing its own job. These are the mistakes we see most often."
Three thirds, 280 tall, each struck through (line from 18%,72% to 82%,28% of the tile, 1px ink at 32%):
- "Don’t mix brand and interface icons": brand "clock" 64px and interface "calendar" 48px side by side, centred.
- "Don’t recolour brand icons": brand "folder" 80px with all lines and fills flat #FF3B6B.
- "Don’t mix line and solid icons": interface "bell-01" in Line and "lock-01" in Solid, 48px each, side by side.

## Icon files (already imported, nothing to run)
- Source export: `design-source/breathe-icons-v2.json` (24 brand + 44 line + 44 solid, exported from Figma and checked). **Keep it and commit it**: it is the backup of the Figma export. Re-running `node scripts/import-icons.mjs ./design-source/breathe-icons-v2.json` regenerates everything below.
- Already generated and in the project: `public/files/icons/brand/{svg,png}/`, `public/files/icons/breathe-brand-icons-svg.zip` and `-png.zip`, `public/files/icons/untitled/{line,solid}/`, and `lib/icons.ts`. Commit all of them.
- Add the brand zips to the Resources page: "Brand icons: SVG (zip)" and "Brand icons: PNG (zip)".
- In `brand.md` (AI file), list the brand icon names with meanings and file URLs, and the interface icon names with their SVG URLs (line and solid).
- Update CLAUDE.md: the old decision "Untitled UI icons are shown, never offered for download" is replaced by "Interface icons (Untitled UI, from the Breathe UI kit) are downloadable one SVG at a time; never as a full-set zip." Also note that `design-source/` holds the Figma exports.

## Open points (for the owner)
- `refresh` and `refresh-alt` are the same drawing: replace one with a new icon or drop it.
- Icon names are proposals (see `BRAND_ICONS` meanings); rename freely, then re-run the import with the new names in `BRAND_ORDER`.

## Check before pushing
Open http://localhost:3000/iconography at 1440 × 900 next to the Figma frame. Hover every brand icon and click SVG and PNG for a few; download both zips and open them. Switch Line/Solid and download a few interface SVGs in each style. Check there is no zip of the Untitled UI set anywhere.

## Licence note
Untitled UI is a licensed library (the Solid style comes with Pro). Icon licences like this usually allow using the icons in your own products and materials but not redistributing the icons themselves; check the team's licence terms. The site is public, so per-icon downloads are a judgement call for the owner; offering a full-set download would clearly cross that line, so never add one.
