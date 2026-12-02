# Data visualisation page: build spec (1:1 with Figma)

Source of truth: Figma "Breathe ESG Reskin" (key UfxHDpyh3XyF65Ec8WDTo8), Playground page:
- **"Brand guide / Data visualisation · 1440 · Light"** (node 1898:788)
- **"Brand guide / Data visualisation · 1440 · Dark"** (node 1898:1135)

Numbers are for a 1440px viewport (sidebar 232, main 1208, content 1128). Frame, row, tile and motion basics are the same as every page: see `docs/joisti-reference.md` and CLAUDE.md. This page replaces the current `content/data-visualisation.ts` completely; the old scope colours (#1E4A2A / #6CC24A / #5AAFD6) and the "never red and green" rule are retired.

This is the only page with a **dark mode**, and every chart on it **animates in on scroll**. Read the "Light and dark" and "Motion" sections before building anything.

---

## 1. Light and dark (this page only)

- **Toggle**: a segmented control "Light | Dark" sits **inside the page, top right, above the Overview**. It is not in the sidebar. A "Page bar" row at the top of the body: padding-top 32, control right-aligned to the content edge (right 40). Control: track 2px padding, radius 8, light fill #EBEBEB, dark fill #1A202B; segments 12px side padding, 4px vertical, radius 6, 12.5px text. Active segment: light #FFFFFF with #111111 Medium text; dark #262E3B with #F2F4F7 Medium text. Inactive text: light #707070, dark #8A93A3. The Overview's top padding drops from 76 to 36 to make room.
- **Default is always Light.** The choice is **not saved**: no localStorage, no cookie, no URL param. Keep it in React state on this page only.
- **Leaving the page resets it.** When the reader goes to any other page (sidebar, pager, search, back button), the whole site is light again. Coming back to Data visualisation starts in Light too. A reload starts in Light.
- How to do it: the toggle sets `data-theme="dark"` on `<html>` while this page is mounted. Remove the attribute in the effect cleanup (so client-side navigation clears it), and also on `pagehide`. No other page may ever read or set it.
- In dark mode the **whole frame** goes dark, not just the content: sidebar, page, tiles, cards, pager. The hero stays the same in both modes.
- Switching mode crossfades colours (background, fill, stroke, color) over 0.3s Arrive. Charts must **not** replay their entrance motion when the mode changes.
- Charts are drawn with CSS variables, so the switch is only a token swap. Never flip colours automatically: dark has its own chosen values (tables below).

### Site tokens (frame)
| Token | Light | Dark |
|---|---|---|
| sidebar | #F6F6F6 | #0F131A |
| canvas | #F4F4F4 | #0B0E14 |
| tile | #ECECEC | #141922 |
| card (white cards inside tiles and Examples) | #FFFFFF | #161C26 (cards inside tiles #1A202B) |
| text-1 | #111111 | #F2F4F7 |
| text-2 | #5C5C5C | #A4ADBB |
| text-3 | #707070 | #8A93A3 |
| hairline | #E8E8E8 | #202734 |
| table divider inside tiles | #DADADA | #262E3B |
| pager previous / next | #E9E9E9 / #DEDEDE | #121720 / #171D27 |

### Chart tokens
| Token | Light | Dark | Job |
|---|---|---|---|
| chart-ink (labels, values) | #0E1726 | #F2F5F9 | |
| chart-ink-2 | #4A5568 | #A4ADBB | secondary labels |
| chart-ink-3 | #6B7585 | #7E8899 | axis text |
| chart-grid | #EEF0F3 | #262E3B | gridlines |
| chart-axis | #CDD3DC | #3A4456 | zero line |
| chart-card-line | #E6E9EE | #262E3B | card border |
| chart-track | #EEF1F5 | #222A36 | bar tracks |
| **chart/ink (data)** | Deep night #13264A | Ice #E6F4FC | default single measure |
| **chart/focus** | Sky #3FA9E6 | Sky #61BDF0 | the one highlight |
| **chart/context** | Mist grey #D3D9E1 | Slate #3A4352 | everything else, "Everything else", no data |
| ui/primary (green) | #059669 | #10B981 | buttons; "better" change chip only |
| status/warning (amber) | #D97706 | #F59E0B | |
| status/danger (rose) | #E11D48 | #FB7185 | "worse" change chip, risk |
| chip better: bg / text | #ECFDF5 / #065F46 | #0F2A22 / #6EE7B7 | |
| chip worse: bg / text | #FFF1F2 / #9F1239 | #311620 / #FDA4AF | |

**Category set** (fixed order; `cat-1` … `cat-10`):
| Slot | Light | Dark |
|---|---|---|
| 1 | Deep night #13264A | Ice #E6F4FC |
| 2 | Sky #3FA9E6 | Sky #61BDF0 |
| 3 | Leaf #6BAF6A | Leaf #78DE6B |
| 4 | Lilac #9A7CC9 | Lilac #B599D9 |
| 5 | Light sky #A6E0F7 | Deep sky #2E6EA6 |
| 6 | Forest #1E4A2A | Mint #BFF2C7 |
| 7 | Lagoon #1A8FA3 | Lagoon #3BB8CC |
| 8 | Plum #5E4A8C | Plum #7B5FB8 |
| 9 | Mint #BFE8B5 | Forest #3F8F4A |
| 10 | Depth #1F5F99 | Periwinkle #8FB4E8 |

- **Scopes** (Scope 1, 2, 3): light #7FC6EC / #3FA9E6 / #13264A, dark #2F6F9A / #61BDF0 / #CBEBFA.
- **Sequential** (less → more): light #D6EEFA #9ED5F2 #3FA9E6 #1F5F99 #13264A, dark #1A2C44 #1F5F99 #3FA9E6 #8CCDF2 #E6F4FC.
- **Diverging**: better = Leaf (light #6BAF6A, dark #78DE6B), worse = Lilac (light #9A7CC9, dark #B599D9), grey middle line = chart-axis.

Where a swatch name is printed, it follows the mode. For example, the Single measure rule reads "One series is always Deep night" in light and "…always Ice" in dark. Likewise "Mist grey" becomes "Slate" in the Highlight rule, and the swatch names and hex codes in Category colours and Colour jobs change too.

---

## 2. Motion (every chart)

All chart motion is **scroll-triggered, plays once** when the chart enters the viewport (`useInView`, the same trigger as the tiles), and starts **after** the tile's own reveal (rise 28px, scale .94, 70ms stagger) has begun: add ~250ms. Curve: **Arrive** cubic-bezier(0,.01,.38,.95) unless stated. Don't invent new curves. Use CSS transforms and `stroke-dashoffset` (GPU-friendly); no JS animation loops. Under `prefers-reduced-motion: reduce`, show the final state immediately (no grow, no count, no draw). Motion must not replay on the light/dark switch.

Motion grammar (use these, by mark type):
- **Vertical bars grow** from the baseline: `transform: scaleY(0→1)`, `transform-origin: bottom`, 0.8s, stagger 35ms left to right.
- **Horizontal bars grow** from the left: `scaleX(0→1)`, `transform-origin: left`, 0.8s, stagger 80ms top to bottom.
- **Stacked bars** build bottom-up: each segment waits for the one below (segment delay 120ms × level), each 0.5s; columns stagger 35ms.
- **Segmented bars** (one row of parts): segments grow left to right one after another, 0.5s each, 60ms gap.
- **Lines draw** left to right: `stroke-dasharray/offset`, 1.2s. End dots pop in after the line arrives (scale 0→1, 0.3s).
- **Reference lines** (dashed targets, pathways, budgets) fade in first (opacity 0→1, 0.4s linear), before the data.
- **Pie slices sweep** clockwise from 12 o'clock, 1.1s. Use a mask circle whose stroke-dashoffset runs; slices keep their 2px card-coloured gaps.
- **Heat map cells** fade in on a diagonal wave: opacity 0→1 and scale .9→1, 0.4s, delay (row + column) × 25ms.
- **Highlight**: grey marks first, then the Sky mark grows last (+150ms), then its label fades up (opacity, translateY 4px→0, 0.3s).
- **Numbers count up** (big metric values and bar-end values): from 0 to the final value over 1s, Arrive easing, formatted with commas every frame; use `tabular-nums` so the width doesn't jitter.
- **Labels, legends, chips** fade in after their marks land (0.3s; chips also slide 6px from the left).
- **Diverging bars** grow outward from the centre line (left bars `transform-origin: right`, right bars `transform-origin: left`).

Per chart (in page order):
| Where | Chart | Motion |
|---|---|---|
| Hero | 12 monthly bars | Vertical bars grow, stagger 40ms, start 300ms after the headline lines; the Sky bar grows last; "900 t" label fades up; caption fades. |
| Principles · Ink first | 12 bars | Vertical bars grow. |
| Principles · One highlight | 12 bars | Highlight sequence (grey, then Sky, then "900 t"). |
| Principles · Colour follows | two 3-part rows | Segmented bars, row 2 starts 200ms after row 1; legend fades. |
| Colour jobs | swatches | Swatches scale .9→1 with the row's reveal, 40ms stagger down the table (the category strip staggers its 10 chips 30ms). |
| Category colours | 10 swatches | Rise 16px + fade, 40ms stagger left to right. |
| Category colours | Scope 3 segmented bar | Segmented bar (11 parts); % labels and legend fade after. |
| Structures · Single measure | bars | Vertical bars grow. |
| Structures · Highlight | bars | Highlight sequence. |
| Structures · Categorical | stacked bars | Stacked build, bottom-up. |
| Structures · Ordered | 3 scope segments | Segmented bar; labels and values fade; values count up. |
| Structures · Sequential | heat map | Diagonal wave. |
| Structures · Diverging | 6 bars | Grow outward from centre, stagger 80ms; % labels fade. |
| Examples · Metric | big number + bars | 11,620 counts up; bars grow; green chip slides in last. |
| Examples · Pie | 4 slices | Sweep; legend rows fade 60ms stagger; % values count up. |
| Examples · Scopes | segmented bar | Segmented bar; t values count up. |
| Examples · Emissions by category | 5 bars | Horizontal bars grow; % values count up. |
| Examples · Highest emitting sites | 5 bars on tracks | Tracks are there from the start; bars grow; values count up. |
| Examples · Progress to target | line + pathway | Pathway fades first, then the actual line draws, then the 9,920 dot pops and its label fades; target dot and "Target 7,100" fade last; chip slides in. |
| Examples · Heat map | 5 × 12 cells | Diagonal wave. |
| Interaction · Hover and focus | line | Line draws, then the crosshair fades in, the focus dot pops, the tooltip fades up (translateY 6px→0). Plays once; it is a picture of the state, not a live chart. |
| Interaction · Legend | stacked bars | Stacked build in full colour, hold 600ms, then everything except Fuel fades to context grey (0.4s) and the legend dims the same way. Plays once. |

The brand page charts are **not interactive** (no hover tooltips); the motion is the interaction. Keep the components simple enough that adding hover later is easy.

---

## 3. Build approach

- Draw every chart as **plain SVG React components** with the data hard-coded in `content/data-visualisation.ts`. Do not add a chart library to this site.
- Colours only through CSS variables (`var(--cat-3)`, `var(--chart-focus)` …) defined on `:root` and overridden under `html[data-theme="dark"]`.
- Text inside charts is HTML or SVG text in **Geist** (not Mono), with `font-variant-numeric: tabular-nums` for numbers.
- Marks: bars 4px rounded at the data end, square at the baseline; 2px gaps between stacked or segmented parts (the gap is the card colour); lines 2–2.5px with round joins; gridlines 1px, about 5 ticks; zero line in chart-axis; no vertical gridlines.
- Container queries or `%` widths so charts scale with the 1128 content width. Below 900px, two-up tiles and cards stack to one column; the What goes where table scrolls sideways inside its tile.
- New block types go in `components/Blocks.tsx` (or a new `components/dataviz/` folder imported by it); content and copy stay in `content/data-visualisation.ts`. Add short `ai` text to each section so `/data-visualisation.md` and `/brand.md` carry the rules (see section 6).

---

## 4. Page

- **Hero** 460px, background **#13264A**, title "Data / visualisation" on two lines, #E6F4FC, Geist Light 148 / 136.16 / −4.44px, bottom-left as on every page. Same in both modes.
  - Hero chart, top right: a 528 × 236 group at left 620, top 48 of the hero.
    - 12 bars, 26 wide, 44 apart, max height 170, bottoms on a 1px baseline at y 200, colour #2A4573, top corners 4.
    - Values Apr–Mar: 820, 860, 910, 980, 1040, 1010, 930, 960, 1080, 1120, 990, 900 (max 1120).
    - The last bar is Sky #3FA9E6, with the label "900 t" (13px Medium #E6F4FC) centred 22px above it.
    - Caption "Emissions by month, FY 2025–26" (12px #8FA3C4) at y 214.
  - Below 900px, hide the hero chart.
- **Sidebar sub-items**:
  1. Overview
  2. Principles
  3. Colour jobs
  4. Category colours
  5. Structures
  6. Examples
  7. What goes where
  8. Interaction
  9. Files and tokens

  The scroll spy works as on other pages.
- **Pager**: previous Iconography, next Language (Motion, Layout and Applications were removed).

---

## 5. Sections (copy is final, use it word for word)

Section rows, titles (24px), body (17px, text-2) and spacing: same as every page.

### 5.1 Overview (lead)
Label "Overview". Lead (30px / 38.4, max 840):
"Charts are where people check the work they did in Breathe, so they need to be calm, honest and quick to read. We draw data in ink and keep colour for meaning. Every colour has one job, and the colours come from our own art."

### 5.2 Principles
Text: "Three ideas sit under every chart we make, in the platform, in decks and in reports. If a chart breaks one of them, fix the chart before you ship it."

Three tiles, 371 × 300 each, gap 8. Each mini chart is centred, roughly 180 × 150 starting 56 from the top. Captions are bottom-left.
1. 12 bars in chart/ink, 9px wide. Caption: "Ink first. Colour only when it means something."
2. 12 bars in chart/context; the last bar is chart/focus with "900 t" above it (11px Medium). Caption: "One highlight per chart, picked by a rule."
3. Two rows of three parts each, 18px tall, about 196 wide, 2px gaps, labelled "FY 2024–25" and "FY 2025–26" (11px text-2).
   - Row 1 splits 40 / 22 / 38%. Row 2 splits 30 / 34 / 36%.
   - Colours are cat-1, cat-2 and cat-3 in both rows.
   - The legend underneath reads, in mark order: Fuel (cat-1), Electricity (cat-2), Travel (cat-3), with 8px squares.
   - Caption: "Colour follows the thing, not its place in the list."

### 5.3 Colour jobs
Text: "Every colour has one job. Chart colours come from our art. The interface colours (green, amber, rose) keep their interface jobs and never become a chart series."

One full-width tile holding a table with columns Colour (x 32), Name · token (300), Job (520, width 310), Never (860, width 236).
- Header: 12px text-3. Rows: hairline dividers in the table-divider colour, 16px top padding, about 78px tall.
- Swatch: 104 × 40, radius 4. The category row instead shows 10 chips, 20 × 40, 4px apart.
- Name: 15px Medium. Token: 11.5px Geist Mono text-3. Job: 13.5px / 19 text-1. Never: 13.5px / 19 text-2.

| Swatch | Name | Token | Job | Never |
|---|---|---|---|---|
| ui/primary | Primary green | ui/primary | Buttons, links, selected rows and tabs, focus rings. In charts, only as a change chip when the change is better (↓ 6.2% on emissions). | Bars, lines, areas. A green bar reads as “good” or “click me”. |
| chart/ink | Deep night (dark: Ice) | chart/ink | The default data colour. Any single measure: a metric trend, a total, ranked sites. | Status, warnings, decoration. |
| chart/focus | Sky | chart/focus | The highlight: the one thing to look at. Latest period, the selected item, the value we talk about. | More than one thing per chart. |
| chart/context | Mist grey (dark: Slate) | chart/context | Context: everything that is not the highlight, empty tracks, no data. | Carrying meaning on its own. |
| cat-1…10 | Category set | chart/cat-1 … 10 | Different kinds of the same thing: emission sources, Scope 3 categories, topics. Fixed order. | Business units, sites or organisations. Good or bad. |
| warning | Amber | status/warning | Needs attention: due soon, behind pathway, medium risk. A dot, a 4px strip or a chip, with a word. | Bars, areas, a whole series. |
| danger | Rose | status/danger | Something is wrong: overdue, error, high risk, missing data. In charts, only as a change chip when the change is worse. | Bars, lines, areas. |

### 5.4 Category colours
Text: "Ten colours from our art, in a fixed order. Use them to tell apart kinds of the same thing. The first five do everyday work; six to ten are for long breakdowns like Scope 3. Dark mode has its own steps of the same hues."

**Tile 1** is 1128 × 520, with 32px padding.
- **Labels** (12px text-3): "Everyday · 1–5" above slot 1 and "Long breakdowns · 6–10" above slot 6.
- **Swatches:** ten of them, each about 99 wide × 120 tall, radius 4, 8 apart, starting at y 60. Under each, from y 192:
  - the number "01" in 11px Mono text-3;
  - the name in 14px Medium;
  - the hex in 11.5px Mono text-2.

  The names and hex values follow the mode.
- **Hairline** at y 276.
- **Example chart:**
  - Title "Scope 3 emissions by category · FY 2025–26" (14px Medium), followed by "tCO2e, share of 4,590" (12.5px text-3).
  - A 32px segmented bar at y 332, 1064 wide, with 2px gaps and 4px outer corners. Parts in order, with their slots:

    | Part | Share | Slot |
    |---|---|---|
    | Purchased goods | 41 | 1 |
    | Capital goods | 12 | 2 |
    | Fuel and energy | 8 | 3 |
    | Upstream transport | 9 | 4 |
    | Waste | 3 | 5 |
    | Business travel | 7 | 6 |
    | Commuting | 5 | 7 |
    | Leased assets | 2 | 8 |
    | Downstream transport | 6 | 9 |
    | Use of sold products | 4 | 10 |
    | Everything else | 3 | context grey |

  - "%" labels sit inside parts of 7% or more (11.5px Medium). Use white on dark parts and #0E1726 on light ones; pick by contrast.
  - Legend: 6 columns × 2 rows, 178 apart, from y 388. Each item is an 8px square plus "Name  NN%" (12px text-2).
- **Note** at y 460 (12px text-3): "Colours follow the GHG category number, not the size, so “Business travel” is always slot 6. Past ten, the rest folds into Everything else in grey."

**Below it:** three tiles, 371 × 170, 8px gap. Each has a title (15px Medium) and text (13.5px / 20 text-2):
- **Fixed order:** "Give each kind its slot and keep it. Filters, sorting and new data never repaint what is already on screen."
- **How many:** "Up to 5 on a line chart. Up to 10 in a stacked bar, a ranked list or a table with a legend."
- **The rest:** "More than ten kinds: show the biggest nine by slot, then “Everything else” in grey. Never invent an eleventh colour."

### 5.5 Structures (two per row)
Text: "Pick the structure from what the data is doing, then the colours follow. The four to know: sequential for more and less, diverging for better and worse, categorical for kinds, highlight for the one thing to look at. Single measure and ordered cover the everyday cases around them."

Six tiles, **560 × 600, two per row**, 8px gap. Each tile has:
- the name (17px Medium) at 20, 24;
- the rule (13.5px / 20 text-2, width 520) at y 52;
- a card at 20, 112, size 520 × 400, radius 12, 1px card-line border;
- inside the card, the title (15px Medium chart-ink) at 24, 22 and the unit (12px chart-ink-3) at y 44;
- "Used for: …" (12px / 17 text-3) at the bottom.

The plot area inside a card is x 64 to 496, y 96 to 326. Month labels are 11px at y 336. Bars are 20 wide with 4px top corners.

Monthly data (Apr–Mar, FY 2025–26): 820, 860, 910, 980, 1040, 1010, 930, 960, 1080, 1120, 990, 900.

1. **Single measure**
   - Rule: "One series is always Deep night. Nothing is special, so nothing is coloured." In dark mode it says Ice.
   - Card: "Electricity", "MWh by month · FY 2025–26". Axis 0 / 400 / 800 / 1,200. Bars in chart/ink.
   - Used for: "Used for: dashboard metric trends (energy, water, waste), totals, ranked sites and business units."
2. **Highlight**
   - Rule: "Everything in Mist grey, one item in Sky with a label. A rule picks it: the latest period, a selection or a threshold." In dark mode it says Slate.
   - Card: "Emissions", "tCO2e by month · FY 2025–26". Context bars, with Mar in focus and "900 t" (12px Medium) above it.
   - Used for: "Used for: the latest month, the selected site, the biggest source, sites above average."
3. **Categorical**
   - Rule: "The category set in its fixed order, slot 1 at the bottom as the anchor. Up to ten, then Everything else in grey."
   - Card: "Emissions by source", "tCO2e by month · FY 2025–26". Stacked bars split 38 / 27 / 20 / 15% (±10% wobble per month), in cat-1 to cat-4, bottom to top, with 2px gaps.
   - Legend under the plot at y 362: Electricity, Fuel, Travel, Waste.
   - Used for: "Used for: emissions by source, Scope 3 categories, report topics, materiality themes."
4. **Ordered**
   - Rule: "Things with a natural order get steps of one hue. Scopes always run from light (Scope 1) to strong (Scope 3)."
   - Card: "Emissions by scope", "tCO2e · FY 2025–26 · total 9,920". A segmented bar, 40 tall, radius 6, 4px gaps, at y 110, sized by the scope values.
   - Under each segment:
     - a 10px swatch plus "Scope N" (14px Medium);
     - "2,010 t · 20%" / "3,320 t · 33%" / "4,590 t · 46%" (13px chart-ink-2);
     - "Fuel, vehicles, refrigerants" / "Purchased electricity" / "Value chain: goods, travel, commute" (12px chart-ink-3).
   - Used for: "Used for: Scope 1, 2 and 3 everywhere, data quality levels, maturity stages."
5. **Sequential**
   - Rule: "One hue, light means less and strong means more. Five steps of Sky."
   - Card: "Emissions by site", "tCO2e by month · FY 2025–26".
   - Rows: Pune plant, Chennai DC, Bengaluru HQ, Kolkata depot, Delhi office. Cells are about 31 × 40, radius 4, 4px gaps, starting at x 120, y 92.
   - Step per cell = clamp(round(base[row] + 0.9·sin(row·2.1 + col·1.3)), 0, 4), with base = [4, 3, 2, 1, 0].
   - Month initials go under the grid. The legend sits at y 352: "Less", five 28 × 10 chips, "More".
   - Used for: "Used for: heatmaps (site by month), intensity, coverage."
6. **Diverging**
   - Rule: "Two colours around a grey middle: Leaf for better, Lilac for worse. The metric sets the direction; for emissions, lower is better."
   - Card: "Change against last year", "by source · % of tCO2e".
   - Rows, 38 apart, bars 20 tall: Electricity −6.1, Business travel +18.4, Purchased goods +9.0, Commuting −2.2, Waste −11.5, Refrigerants +4.3.
   - The centre line is in chart-axis. Negative bars go left in Leaf and positive bars go right in Lilac, with 4px outer corners.
   - "% labels" sit beside the bars, and "← better" / "worse →" go under the axis.
   - Used for: "Used for: change against last year by source, sites against target, scores against average."

### 5.6 Examples (real Breathe cards, on the page)
Text: "Real cards from Breathe, drawn with these rules: a metric with its change, a share of a whole, scopes, categories, sites, progress against target and a heat map. Together they cover the bar, line, pie and heat map."

These cards sit directly on the canvas, with no tile behind them.
- Card style: fill card, 1px card-line border, radius 16, 28px padding.
- Text: title 19px Medium chart-ink, subtitle 14px chart-ink-2 at y 54.
- Layout: two per row (560 wide, 8px gap); Scopes is full width.

1. **Metric** (560 × 420): "Electricity", "MWh · FY 2025–26".
   - Big number "11,620" (36px Medium), then "MWh" (14px chart-ink-3), then a change chip "↓ 4.8% vs last year" in the better style (radius 7, 12.5px Medium).
   - Bar chart: 12 months in chart/ink, axis 0 / 600 / 1,200, plot x 60 to 532, y 170 to 350, month labels underneath.
   - **Chip rule:** green (better) when the metric moves the good way, rose (worse) otherwise. For emissions and energy, down is better. Show only the chip, with no other colour on the chart.
2. **Pie** (560 × 420): "Energy by source", "Share of 41,800 GJ · FY 2025–26".
   - Full pie with radius 120, centred at 150, 250. It starts at 12 o'clock and runs clockwise.
   - Slices: Grid electricity 58 (cat-1), Solar 24 (cat-2), Diesel 12 (cat-3), Other 6 (chart/context). Separate them with a 2px stroke in the card colour.
   - Legend at x 320, rows 44 apart from y 170: 10px swatch, name 14px, % right-aligned in 14px Medium, with a hairline under each row.
   - Note: "Up to four slices. Past that, use bars." (12px chart-ink-3).
3. **Scopes** (1128 × 300): "Scopes", "Scope 3 is 46% of the footprint".
   - A segmented bar 32 tall, radius 6, 4px gaps, at y 104, sized 2,010 / 3,320 / 4,590 of 9,920.
   - Under each segment, from y 168:
     - an 11px swatch plus "Scope N" (17px Medium);
     - "2,010 t · 20%" etc. (15px chart-ink-2);
     - the description (14px chart-ink-3).
4. **Emissions by category** (560 × 440): "Emissions by category", "FY 2025–26".
   - Rows 64 apart from y 100. Each row has the name (15px) on the left and the % (15px Medium) on the right, with a 10px bar (radius 5) under it, scaled to the largest.
   - Data:

     | Category | % | Colour |
     |---|---|---|
     | Purchased electricity | 37.1 | cat-1 |
     | Purchased goods | 26.7 | cat-3 |
     | Business travel | 10.7 | cat-2 |
     | Employee commute | 8.6 | cat-4 |
     | Everything else | 16.9 | chart/context, always last |

   - These bars have no track.
5. **Highest emitting sites** (560 × 440): "Highest emitting sites", "tCO2e · FY 2025–26".
   - Same row layout, but each bar sits on a full-width chart-track.
   - All bars are chart/ink. Values are in chart-ink-2.
   - Data: Pune plant 3,120; Chennai data centre 2,480; Bengaluru HQ 1,890; Kolkata depot 1,060; Delhi office 820.
   - **Sites never get category colours.**
6. **Progress to target** (560 × 440): "Progress to target", "tCO2e · 50% cut by FY 2029–30". Better chip "↓ 2% below pathway", top right.
   - Line chart over FY20 to FY30, axis 6,000 / 9,000 / 12,000 / 15,000.
   - Actual line, 2.5px in chart/ink: 14,200, 13,100, 12,800, 12,000, 11,400, 10,600, 9,920 (FY20–FY26). It ends with a 5px dot ringed in the card colour, labelled "9,920" above.
   - Pathway: a dashed line in chart-ink, 1.5px, dash 5/4, running straight from 14,200 (FY20) to 7,100 (FY30).
   - Target point: a hollow dot at FY30, with "Target 7,100" right-aligned below it.
   - Legend at the bottom: "Actual" (solid) and "Pathway" (dashed).
7. **Heat map** (560 × 440): "Electricity by site", "MWh by month · FY 2025–26".
   - Same rows and formula as the Sequential structure. Cells are about 33 × 44, radius 5, from x 130, y 100.
   - Month initials go underneath. The Less/More legend is at y 392.

### 5.7 What goes where
Text: "The charts we use most in Breathe, and the structure and colours each one gets. When a new chart comes up, find its nearest neighbour here first."

One tile holding a table.
- Columns: Where (32, 13.5px Medium), Chart (200), Structure (560, text-2), Colours (780).
- Each row's Colours cell shows 16px swatches, 20 apart, followed by text.
- A divider sits between groups (Dashboard, Emissions, Targets, Value chain, Materiality).

| Where | Chart | Structure | Swatches | Colours text |
|---|---|---|---|---|
| Dashboard | Metric trend: energy, water, waste, people | Single measure (bar or line) | ink | Ink |
| | Change from last period | Change chip | green, rose | Green when better, rose when worse |
| | Share of a whole, up to four parts | Pie | cat-1, cat-2, cat-3, context | Category set, grey for Other |
| Emissions | Total by month | Highlight | context, focus | Grey, Sky on the latest month |
| | By scope | Ordered | 3 scope steps | Scope steps, light to strong |
| | By source, by Scope 3 category | Categorical | cat-1…5 | Category set, fixed order |
| | By business unit or site | Single measure, ranked | ink, track | Ink on a grey track |
| | Site by month | Sequential (heat map) | 5 seq steps | Sky steps |
| | Change against last year, by source | Diverging | better, context, worse | Leaf, grey, Lilac |
| Targets | Actual against pathway | Line + reference | ink, chart-ink | Ink line, dashed ink pathway, change chip |
| | Progress to target | Highlight + reference | focus, chart-ink | Sky bar, ink pathway marker |
| Value chain | Supplier assessment scores | Single measure + status strip | context, amber, rose | Grey bars, amber and rose risk strip |
| Materiality | Topics by theme | Categorical | cat-1…3 | Category set |

### 5.8 Interaction
Text: "In the platform, charts answer back. Hover or tab to a point to read the exact values, and click the legend to focus on one series. Colours never move when you do."

Two tiles, 560 × 400. Each has a name (15px Medium), text (12.5px / 18 text-2) and a card at 20, 100, size 520 × 276. Both are pictures of a state, which the motion plays once (see section 2).

1. **Hover and focus**
   - Text: "A crosshair and one tooltip with every series, the total and the change. The hit area is the whole column, not the thin mark. Keyboard: arrow keys move between points."
   - Card: "Electricity intensity", "kWh per tonne produced".
   - Axis 700 / 950 / 1,200. A dashed "Target 950" line runs across.
   - The line shows the monthly data, with a crosshair and a ringed dot on December.
   - Tooltip to the left of the crosshair: 150 × 74, radius 8, filled in chart-ink with card-coloured text, soft shadow. It reads "December 2025", "1,080 kWh/t", "↑ 130 over target".
2. **Legend**
   - Text: "Click a legend item to focus on it: the others fade to grey and the axis keeps its scale. Click again to bring everything back. Colours never move."
   - Card: "Emissions by source". Legend: Electricity, Fuel (selected, cat-2), Travel, Waste.
   - In the final state, only the Fuel segments keep cat-2. All the other segments are context at 60%, and their legend text is chart-ink-3.

### 5.9 Files and tokens
Text: "Everything on this page, ready to use. The tokens hold both modes; the Recharts theme is what the platform uses. Feed the markdown to an AI tool and it will follow these rules."

Four tiles, 276 × 180. Each has a title (15px Medium), text (12.5px / 18 text-2) and a small button at the bottom-left (radius 6; fill #E0E0E0 in light, #1F2631 in dark; 11.5px Medium).

| Tile | Text | Button | File |
|---|---|---|---|
| Chart tokens | CSS variables and JSON, light and dark | ↓ Download | Generate `public/files/dataviz/breathe-chart-tokens.css` and `.json` from the token tables above. Offer the CSS; the JSON sits next to it. |
| Recharts theme | Colours, marks, tooltip and legend, as one file | ↓ Download | `public/files/dataviz/breathe-recharts-theme.ts`: exports tokens for both modes, the category order, and default props for Bar (radius [4,4,0,0], maxBarSize 24), Line (strokeWidth 2, dot false, activeDot r 5), CartesianGrid (vertical false), Tooltip and Legend styles. |
| Slides and Excel | Chart colour theme for decks and workbooks | "Coming soon" | Disabled pill (text-3). Don't make a file yet. |
| For AI | data-visualisation.md, the rules as plain text | Copy link | Copies the absolute URL of `/data-visualisation.md` to the clipboard. Show "Copied" for 1.5s. |

---

## 6. AI markdown (`/data-visualisation.md`, `/brand.md`)

The generated markdown must carry the rules, not the drawings. Give each section an `ai` string:
- **Colour jobs:** the table, with both modes' hex values.
- **Category set:** all 10, in order, with both modes' hex values, plus the rules (fixed order; at most 5 on a line chart; slots 6–10 only in stacks, ranked lists or tables with a legend; "Everything else" in grey; colour follows the entity, never the rank).
- **Structures:** when to use each one, with its colours.
- **Change chips:** green when better, rose when worse; for emissions, down is better.
- **Pies:** at most 4 slices.
- **Business units, sites and organisations:** never colour-coded.
- **Marks:** bars at most 24px wide, 4px radius at the data end, 2px gaps; lines 2px; 1px grid; one reference line per chart, dashed ink.
- **What goes where:** the table.

Remove the old scope colours and the old "never red and green" line from `lib/brand.ts` and any markdown that mentions them.

## 7. Done when
- The page matches both Figma frames at 1440 in light and dark.
- The mode resets to light on every navigation and on reload.
- Every chart in the motion table animates once on scroll, and shows its final state under reduced motion.
- Switching mode never replays the motion.
- `npm run build` passes.
- `/data-visualisation.md` contains the new rules.
