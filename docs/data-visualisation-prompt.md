Build the Data visualisation page of the Breathe brand guide from the Figma design.

Read these first, in this order:
1. CLAUDE.md
2. docs/joisti-reference.md (frame, rows, tiles and motion; don't change any of it)
3. docs/data-visualisation-page-spec.md (the full spec: every value, all the copy, the chart data, the motion table, the light/dark rules)

The design is in Figma "Breathe ESG Reskin" (UfxHDpyh3XyF65Ec8WDTo8), Playground page, in two frames: "Brand guide / Data visualisation · 1440 · Light" (1898:788) and "· Dark" (1898:1135). If you have the Figma tools, compare your build with both frames. If you don't, the spec is enough.

What to build:
- Replace content/data-visualisation.ts completely with the new page:
  - Overview
  - Principles (3)
  - Colour jobs
  - Category colours (10)
  - Structures (6, two per row)
  - Examples (metric with change chip, pie, scopes, emissions by category, highest emitting sites, progress to target, heat map)
  - What goes where
  - Interaction (hover, legend)
  - Files and tokens
- Hero: #13264A with the small monthly bar chart on the right, where the last bar is Sky.
- Sidebar sub-items as listed in the spec. The pager goes Iconography ← → Motion.
- Draw all charts as plain SVG React components with the data hard-coded from the spec. Don't add a chart library. All colours come from CSS variables.
- Generate the token files (CSS and JSON) and the Recharts theme file in public/files/dataviz/.
- Update the AI markdown so /data-visualisation.md and /brand.md carry the new rules. Remove the old scope colours (#1E4A2A, #6CC24A, #5AAFD6) and the old "never red and green" rule everywhere.

Light and dark. This page only, and this matters:
- A "Light | Dark" switch sits inside the page, top right, above the Overview. It is not in the sidebar.
- It always starts in Light. Don't save the choice anywhere: no localStorage, no cookie, no URL.
- When someone goes to any other page (sidebar, pager, search, back button), the whole site must be light again. That includes coming back to this page, which also starts in Light. A reload starts in Light too.
- Do it with data-theme="dark" on <html>. Set it from the switch and remove it in the page's effect cleanup and on pagehide. No other page reads or sets it.
- In dark mode the whole frame goes dark (sidebar, canvas, tiles, cards, pager). Use the dark values in the spec; never invert colours automatically. The hero is the same in both modes.
- Switching crossfades colours over 0.3s. It must never replay the chart motion.

Motion on every chart. The charts are not interactive on this page; the motion is the interaction:
- Every chart animates once when it scrolls into view, starting about 250ms after its tile's normal reveal. Use the existing useInView trigger and the Arrive curve. No new curves.
- Follow the motion table in section 2 of the spec, chart by chart:
  - bars grow from the baseline (stagger 35ms);
  - horizontal bars grow from the left;
  - stacked bars build bottom-up;
  - segmented bars fill left to right;
  - lines draw in, then their end dots pop;
  - dashed reference lines fade in first;
  - the pie sweeps clockwise from 12 o'clock;
  - heat map cells fade in on a diagonal wave;
  - highlights come last (grey first, then the Sky bar, then its label);
  - big numbers and bar values count up, with tabular numbers;
  - chips slide in last.
- The two Interaction tiles play their state once:
  - Hover: the line draws, then the crosshair, the dot and the tooltip appear.
  - Legend: the stack builds, then everything except Fuel fades to grey.
- Use CSS transforms and stroke-dashoffset, not JS animation loops.
- With prefers-reduced-motion, show the final state straight away.

Check before you finish:
- Run npm run dev and look at the page at 1440 in both modes.
- Scroll the whole page and watch every chart animate once.
- Toggle to Dark, then click another page in the sidebar: it must be light. Go back: it must be light.
- Check at 900px and at a phone width. The two-up layouts should stack and nothing should overflow sideways, except the What goes where table, which scrolls inside its tile.
- Stop the dev server, run npm run build, and fix anything that fails. Don't push. I'll review and push from Cursor.

When you're done, tell me in a few lines what you built and anything in the spec you couldn't match.
