# Joisti reference: frame, motion and page patterns

The brand guide copies Joisti's guideline frame (https://joisti.com/gleam) one to one: structure, measurements and, above all, **motion**. Joisti's site feels good mostly because of how it moves, so motion is the part we must never "improve" or approximate.

Everything below was measured from the live Joisti site at a 1440 × 900 viewport (sidebar open), using computed styles in the browser. Where we differ on purpose, it says so.

---

## 1. Motion (copy exactly)

### Curves
| Name | Value | Used for |
|---|---|---|
| **Arrive** | `cubic-bezier(0, .01, .38, .95)` | Almost everything: sections rising, tiles, curtains, hovers, sidebar, glass pill, cover grid fades. Fast start, long soft landing. |
| **Glide** | `cubic-bezier(.77, 0, .175, 1)` | Only the headline line reveal. Symmetric ease-in-out, feels heavier. |
| Linear | `linear` | Only the section opacity fade. |

CSS tokens: `--ease-arrive`, `--ease-glide` in `app/globals.css`; JS copy in `EASE` (`lib/brand.ts`).

### Trigger
- One `IntersectionObserver` per element, **fires once**, then disconnects (no replay on scroll back).
- `rootMargin: '0px 0px -8% 0px'`, `threshold: 0.08` (sections) / `0.1` (headlines).
- Hook: `components/useInView.ts`. Section wrapper: `components/Area.tsx` (adds `.is-in`).
- Everything is gated by `.g-live` on the page wrapper so no-JS and first paint still show content.

### Sequence when a section enters view
| Step | What moves | From → to | Duration / curve | Delay |
|---|---|---|---|---|
| 1 | Whole section (`.g-area`) | opacity 0 → 1 | 0.4s **linear** | 0 |
| 1 | Whole section | translateY(32px) → 0 | 0.65s Arrive | 0 |
| 2 | Each tile (`.tile-grid > *`, `.tile`) | opacity 0, translateY(28px) scale(.94) → none; opacity reaches 1 at 58% | 0.6s Arrive | `index × 70ms + 80ms` |
| 3 | Content inside each tile (`.tile > *`) | opacity 0, scale(.88) → none; opacity 1 at 60% | 0.5s Arrive | `index × 70ms + 260ms` |
| 2 (alt) | Bento slots (`.bento > *`) | curtain: `clip-path: inset(0 100% 0 0 round 8px)` → `inset(0 round 8px)` (wipes in from the left) | 0.8s Arrive | `index × 70ms + 80ms` |

- Stagger index is the child position, capped at 8 (`nth-child(n+9)` all share index 8).
- Use `animation-fill-mode: backwards` so the start state holds during the delay.

### Headline line reveal (hero titles, cover title)
- `components/LineReveal.tsx`. Text is split into words; words are grouped into visual lines by `offsetTop`, recalculated on resize and after fonts load.
- Each word sits in a mask (`.g-word`: `overflow: hidden; clip-path: inset(0)`), inner span starts at `translateY(115%)`.
- Animates to 0 over **1s Glide**, each line **90ms** after the previous one (`--line-i`).
- Mask padding `0.08em 0.1em 0.16em` with matching negative margin, so descenders are not clipped.

### Small interactions
| Element | Behaviour |
|---|---|
| Colours, backgrounds, borders on hover (`.trans`) | 0.25s Arrive |
| Pager halves | `filter: brightness(.95)` on hover, 0.3s |
| Download pill on logo tiles | fades in and rises 4px on tile hover, 0.25s Arrive |
| Sidebar collapse / mobile drawer | `margin-left` 0.5s Arrive |
| Glass pill (breadcrumb + menu, bottom left when the sidebar is collapsed) | background, shadow, colour 0.6s Arrive; transform 0.46s Arrive; switches to a dark tone over dark heroes |
| Search panel | scrim fades 0.25s; panel pops from translateY(8px) scale(.98), 0.35s Arrive |
| Hero background colour | 0.5s |

### Reduced motion
`prefers-reduced-motion: reduce` switches everything to the end state: no rise, no curtain, no line reveal, no mosaic build, no sidebar slide. Content must never stay hidden. The cover grid shows its still pattern.

### Our additions (not in Joisti, same curves)
- Mosaic squares build in with `sq-in` (0.5s Arrive, per-square delay).
- Animated cover (`components/CoverGrid.tsx` and `components/covers/`): see the Cover section in CLAUDE.md for the current style and its rules. **The cover animation is exempt from this motion spec** (the owner's decision): its own timings, curves and loops stay as they are. Everything else on the site, including the cover title's line reveal, follows the spec.

**Rules for new motion:** use Arrive unless it is a headline (Glide). Keep durations between 0.25s and 1s. Stagger at 70ms. Nothing bounces, nothing loops except the cover. Always add the reduced-motion end state.

---

## 2. Frame measurements (1440px viewport)

### Shell
- Sidebar: 232px, `#F6F6F6`, sticky, full viewport height, no border.
  - Brand: mark 28px at left 20 / top 27; name 15px SemiBold, letter-spacing −0.375px; subtitle 12.5px `#707070`. Collapse icon button on the right.
  - Search: 36px tall row, 13.5px `#5C5C5C`, text "Search" only (no ⌘K hint).
  - Nav items: 36px tall, 14px, `#707070`, letter-spacing −0.21px; active page SemiBold `#111`.
  - Sub-items (the current page's sections): 30px tall (padding 5px 4px), 13px, indented 12px, ink at 45%; the section in view is Medium `#111` (scroll spy).
  - Nav fades out over its last 40px (mask) and scrolls without a scrollbar.
  - Footer: "Updated <date>" 11.5px `#707070`, 20px from the left.
- Canvas `#F4F4F4`. Hairlines `#E8E8E8`. Tile fill `#ECECEC`. Radius 4px everywhere.
- Past 1600px wide, the page zooms up: `zoom: max(1, 100cqw / 1600px)` on `.g-scale`.

### Page anatomy (top to bottom)
1. **Hero**: 460px tall, padding 80px 20px 24px, solid brand colour. Title bottom-left, Light weight, `clamp(48px, 12.5cqw, 148px)`, line-height .92, letter-spacing −3%. At 1440 the title box sits at y 282 (about 42px from the bottom).
2. **Body**: padding 0 40px 150px. Content width 1128px at 1440.
3. **Section** (`.g-area`) = row + showcase:
   - Row: padding 76px 0 plus a 1px top hairline (transparent on the first section). Two columns of 552px with a 24px gap.
   - Left: section title 24px, line-height 1.2, letter-spacing −0.03em, ink. (Joisti uses Geist Serif here; we use Geist Regular.)
   - Right: body 17px, line-height 1.42, letter-spacing −0.01em, `#5C5C5C`, max 36em.
   - Showcase directly under the row: tiles with 8px gaps, then 76px bottom margin.
4. **Pager**: two halves, 136px tall, padding 28px 40px, `#E9E9E9` and `#DEDEDE`. Label 22px, letter-spacing −0.03em; 18px chevron at the bottom. Previous page on the left, next on the right.

### Tiles
- Fill `#ECECEC`, radius 4px, inner padding 20px, content centred.
- Caption: 11px, `#5C5C5C`, 20px from the left, 14px from the bottom.
- Common sizes at 1440: full 1128 × 440 (construction), 1128 × 448 (primary logo), halves 560 × 280, thirds ~371 × 280, minimum tile height 280.
- Colour/Black/White toggle (logo tiles): top-left at 12/10, pills 24px tall, 12px text, active pill `rgba(17,17,17,.09)`, fully rounded.
- Download pill (logo tiles, on hover): bottom-right, 32px tall, radius 10px, `rgba(219,219,219,.92)`, 12.5px Medium, "SVG" with an icon.

---

## 3. Logo page patterns (Joisti /logo)

| Section | Tiles | Details |
|---|---|---|
| Construction | one 1128 × 440 | Logo centred (~632px wide). Dashed guides (1px, ink at 14% opacity, dash 3/3) run the full tile at the logo's key edges. Ours: mark left/right, wordmark left/right, mark top/bottom, wordmark cap top/baseline. |
| Logos | 1128 × 448 primary, then two 560 × 280 (mark, wordmark) | Colour/Black/White toggle on each, download-SVG pill on hover. |
| Clearspace | 1128 × 360 primary, then two 560 × 280 | Logo in ink. Dashed box `rgba(255,59,107,.22)`, radius 2, around the logo plus clearspace. Four corner squares the size of the clearspace unit, fill `rgba(255,59,107,.035)`, each holding the mark at 70% size and 14% opacity. Clearspace = half the mark height. |
| Logo colours | (we skip this section in the Figma design for now) | |
| Misuse | six thirds in two rows | One mistake per tile, struck through by a line from (18%, 72%) to (82%, 28%) of the tile, 1px ink at 32%. Stretch `scale(1.8, .8)`, rotate −16°, recolour (pink `#FF3B6B`), drop shadow `0 10px 8px rgba(0,0,0,.35)`, outline only, faded to `#D8D8D8`. |

The Figma version of our Logo page is in the Breathe ESG Reskin file, Playground page, frame **"Brand guide / Logo · 1440"**. Logo components: "Logo / Primary", "Logo / Mark", "Logo / Wordmark" (vectors from the official SVG). Use that frame as the visual spec when changing the Logo page in code.

---

## 4. How to check you matched it
1. Run `npm run dev` and open the page next to https://joisti.com/gleam at the same window size (1440 × 900).
2. Scroll slowly: sections should rise and fade together, tiles follow one by one, tile contents pop in slightly after.
3. Reload on a hero: the title lines slide up from below, one after another.
4. Turn on "Reduce motion" in system settings: everything should simply be there.
