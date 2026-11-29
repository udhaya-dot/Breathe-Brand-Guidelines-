# Data visualisation: three directions (28 Nov 2026)

Live comparison page: https://claude.ai/artifact/GmGewaUqJUfKagvQKAxGV2 (source: `docs/dataviz-directions.html`).
Constraint: cool colours only in product data. Green stays brand-only. Must be buildable in Recharts / shadcn charts (the platform already uses Recharts).

## Platform audit (esg-dev, Emissions overview + Insights)
- Data drawn in brand green #528169 and lime #D3F9A6; lime on white is about 1.2:1.
- Full-height grey track pills (#F6F8FA) behind every bar outweigh the data.
- Donuts with 1–2 slices (source, business unit).
- Legend order doesn't match the stack; the legend is titled "Labels".
- The org average (0.272 kgCO2e/kWh) is a KPI number, not a line on the chart.
- Kit tokens disagree: `chart/series-*` use 600, `data/*/chart` use 500; teal vs cyan are too close; pink leans warm.

## Shared rules (all directions)
Cool only · bars ≤24px with 4px rounded data end, square at baseline · lines 2px · 2px surface gap in stacks · solid hairline grid, ~5 ticks · legend 8px swatch radius 2, 12px secondary text, in mark order · text never in the data colour · one reference per chart (line + dark ink chip) · tooltip on hover and focus + table view for every chart · no donuts (segmented bar ≤6 parts, or ranked bars) · status (amber/rose) only with icon + word.

## A · Quiet ink
Graphite for data, one blue for the focus (latest month, biggest source, sites above average).
- Scopes light #27272A / #71717A / #A1A1AA; dark #F4F4F5 / #A1A1AA / #52525B (ordinal, passes).
- Highlight blues light #1E40AF / #2563EB / #60A5FA; dark #93C5FD / #3B82F6 / #1D4ED8 (ordinal, passes).
- Accent #2563EB (dark #60A5FA), context #D4D4D8 (dark #3F3F46). Sequential: blue 100→900.

## B · Cool spectrum
Six-slot categorical, light/dark alternation. Passes in both modes: worst adjacent CVD ΔE 14.0 light / 13.6 dark, normal-vision 16.3, all ≥3:1.
- Light: teal #0D9488, indigo #6366F1, violet #5B21B6, cyan #0891B2, blue #2563EB, sky #075985.
- Dark (on #121419): #0D9488, #818CF8, #7C3AED, #0891B2, #2563EB, #0EA5E9.
- Scope 1/2/3 = slots 1–3. Scatter/maps: first three only (all-pairs pass). Sequential: teal.

## C · Pixel
Brand-native marks: the cover's 8px bars become ticks, unit squares and dots. One hue (Sky), three steps.
- Scopes light #075985 / #0284C7 / #38BDF8; dark #7DD3FC / #0EA5E9 / #0369A1 (ordinal, passes).
- Track: sky at 10% (dark 12%). Reference: lilac #8B5CF6 (dark #A78BFA), 4.2:1 / 6.8:1.
- Finding: sky vs lilac collapse for deuteranopia (ΔE 3–7.5), and no sky + violet palette passes all-pairs in dark. So lilac is only ever a labelled reference line or marker, never a series.
- Recharts: custom `shape` on Bar for tick stacks; unit grid and dot heatmap as small SVG components.

## Recommendation (pending owner decision)
C as the face (KPI tiles, targets, scope splits, monthly totals), built on A's discipline (grey context, thin bars and lines in Sky steps for dense analysis), with B's six colours kept as tokens for charts with 4+ named series.

## Open
- Owner to choose a direction.
- Status colours (amber/rose) are the one warm exception: confirm.
- The new-style Vercel build wasn't open in the browser and its folder access was denied, so it isn't reviewed yet.
