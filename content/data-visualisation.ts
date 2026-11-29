import type { Page } from '@/lib/types';
import { CATEGORIES, CHART, SCOPES, SEQUENTIAL } from '@/lib/dataviz';

// Data visualisation page: docs/data-visualisation-page-spec.md (Figma 1898:788 light, 1898:1135 dark).
// Copy is final; chart data is hard-coded here and drawn by components/DataViz.tsx.

export const MONTHS = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
export const MONTHLY = [820, 860, 910, 980, 1040, 1010, 930, 960, 1080, 1120, 990, 900];
export const SITES = ['Pune plant', 'Chennai DC', 'Bengaluru HQ', 'Kolkata depot', 'Delhi office'];
/** Heat map step (0–4) for a site row and month column. */
export const heatStep = (row: number, col: number) => Math.max(0, Math.min(4, Math.round([4, 3, 2, 1, 0][row] + 0.9 * Math.sin(row * 2.1 + col * 1.3))));

export const SCOPE_ROWS = [
  { name: 'Scope 1', t: 2010, pct: 20, desc: 'Fuel, vehicles, refrigerants' },
  { name: 'Scope 2', t: 3320, pct: 33, desc: 'Purchased electricity' },
  { name: 'Scope 3', t: 4590, pct: 46, desc: 'Value chain: goods, travel, commute' },
];

export const DIVERGING = [
  { name: 'Electricity', v: -6.1 }, { name: 'Business travel', v: 18.4 }, { name: 'Purchased goods', v: 9.0 },
  { name: 'Commuting', v: -2.2 }, { name: 'Waste', v: -11.5 }, { name: 'Refrigerants', v: 4.3 },
];

export const CATEGORY_ROWS = [
  { name: 'Purchased electricity', pct: 37.1, color: 'var(--cat-1)' },
  { name: 'Purchased goods', pct: 26.7, color: 'var(--cat-3)' },
  { name: 'Business travel', pct: 10.7, color: 'var(--cat-2)' },
  { name: 'Employee commute', pct: 8.6, color: 'var(--cat-4)' },
  { name: 'Everything else', pct: 16.9, color: 'var(--chart-context)' },
];

export const SITE_ROWS = [
  { name: 'Pune plant', v: 3120 }, { name: 'Chennai data centre', v: 2480 }, { name: 'Bengaluru HQ', v: 1890 },
  { name: 'Kolkata depot', v: 1060 }, { name: 'Delhi office', v: 820 },
];

export const PIE = [
  { name: 'Grid electricity', pct: 58, color: 'var(--cat-1)' },
  { name: 'Solar', pct: 24, color: 'var(--cat-2)' },
  { name: 'Diesel', pct: 12, color: 'var(--cat-3)' },
  { name: 'Other', pct: 6, color: 'var(--chart-context)' },
];

export const PROGRESS_ACTUAL = [14200, 13100, 12800, 12000, 11400, 10600, 9920];

/** Colour jobs table. Names in [light, dark] where the swatch name follows the mode. */
export const COLOUR_JOBS: { swatch: string; name: [string, string]; token: string; job: string; never: string }[] = [
  { swatch: 'ui-primary', name: ['Primary green', 'Primary green'], token: 'ui/primary', job: 'Buttons, links, selected rows and tabs, focus rings. In charts, only as a change chip when the change is better (↓ 6.2% on emissions).', never: 'Bars, lines, areas. A green bar reads as “good” or “click me”.' },
  { swatch: 'chart-ink', name: ['Deep night', 'Ice'], token: 'chart/ink', job: 'The default data colour. Any single measure: a metric trend, a total, ranked sites.', never: 'Status, warnings, decoration.' },
  { swatch: 'chart-focus', name: ['Sky', 'Sky'], token: 'chart/focus', job: 'The highlight: the one thing to look at. Latest period, the selected item, the value we talk about.', never: 'More than one thing per chart.' },
  { swatch: 'chart-context', name: ['Mist grey', 'Slate'], token: 'chart/context', job: 'Context: everything that is not the highlight, empty tracks, no data.', never: 'Carrying meaning on its own.' },
  { swatch: 'cat', name: ['Category set', 'Category set'], token: 'chart/cat-1 … 10', job: 'Different kinds of the same thing: emission sources, Scope 3 categories, topics. Fixed order.', never: 'Business units, sites or organisations. Good or bad.' },
  { swatch: 'status-warning', name: ['Amber', 'Amber'], token: 'status/warning', job: 'Needs attention: due soon, behind pathway, medium risk. A dot, a 4px strip or a chip, with a word.', never: 'Bars, areas, a whole series.' },
  { swatch: 'status-danger', name: ['Rose', 'Rose'], token: 'status/danger', job: 'Something is wrong: overdue, error, high risk, missing data. In charts, only as a change chip when the change is worse.', never: 'Bars, lines, areas.' },
];

/** What goes where. `group` starts a new group (with a divider above). Swatches are CSS colours. */
export const WHERE_ROWS: { group?: string; chart: string; structure: string; swatches: string[]; colours: string }[] = [
  { group: 'Dashboard', chart: 'Metric trend: energy, water, waste, people', structure: 'Single measure (bar or line)', swatches: ['var(--chart-ink)'], colours: 'Ink' },
  { chart: 'Change from last period', structure: 'Change chip', swatches: ['var(--ui-primary)', 'var(--status-danger)'], colours: 'Green when better, rose when worse' },
  { chart: 'Share of a whole, up to four parts', structure: 'Pie', swatches: ['var(--cat-1)', 'var(--cat-2)', 'var(--cat-3)', 'var(--chart-context)'], colours: 'Category set, grey for Other' },
  { group: 'Emissions', chart: 'Total by month', structure: 'Highlight', swatches: ['var(--chart-context)', 'var(--chart-focus)'], colours: 'Grey, Sky on the latest month' },
  { chart: 'By scope', structure: 'Ordered', swatches: ['var(--scope-1)', 'var(--scope-2)', 'var(--scope-3)'], colours: 'Scope steps, light to strong' },
  { chart: 'By source, by Scope 3 category', structure: 'Categorical', swatches: ['var(--cat-1)', 'var(--cat-2)', 'var(--cat-3)', 'var(--cat-4)', 'var(--cat-5)'], colours: 'Category set, fixed order' },
  { chart: 'By business unit or site', structure: 'Single measure, ranked', swatches: ['var(--chart-ink)', 'var(--chart-track)'], colours: 'Ink on a grey track' },
  { chart: 'Site by month', structure: 'Sequential (heat map)', swatches: ['var(--seq-0)', 'var(--seq-1)', 'var(--seq-2)', 'var(--seq-3)', 'var(--seq-4)'], colours: 'Sky steps' },
  { chart: 'Change against last year, by source', structure: 'Diverging', swatches: ['var(--div-better)', 'var(--chart-context)', 'var(--div-worse)'], colours: 'Leaf, grey, Lilac' },
  { group: 'Targets', chart: 'Actual against pathway', structure: 'Line + reference', swatches: ['var(--chart-ink)', 'var(--chart-ink-text)'], colours: 'Ink line, dashed ink pathway, change chip' },
  { chart: 'Progress to target', structure: 'Highlight + reference', swatches: ['var(--chart-focus)', 'var(--chart-ink-text)'], colours: 'Sky bar, ink pathway marker' },
  { group: 'Value chain', chart: 'Supplier assessment scores', structure: 'Single measure + status strip', swatches: ['var(--chart-context)', 'var(--status-warning)', 'var(--status-danger)'], colours: 'Grey bars, amber and rose risk strip' },
  { group: 'Materiality', chart: 'Topics by theme', structure: 'Categorical', swatches: ['var(--cat-1)', 'var(--cat-2)', 'var(--cat-3)'], colours: 'Category set' },
];

/* ---------- AI text (rules, not drawings) ---------- */
const both = (v: { light: string; dark: string }) => `${v.light} (dark ${v.dark})`;
const AI_JOBS = `Colour jobs (light, then dark). Primary green ui/primary ${both(CHART['ui-primary'])}: buttons, links, selected rows, focus rings; in charts only as a change chip when the change is better; never bars, lines or areas. Deep night (dark: Ice) chart/ink ${both(CHART['chart-ink'])}: the default data colour for any single measure; never status or decoration. Sky chart/focus ${both(CHART['chart-focus'])}: the one highlight per chart. Mist grey (dark: Slate) chart/context ${both(CHART['chart-context'])}: everything that is not the highlight, empty tracks, no data; never carries meaning on its own. Category set chart/cat-1 … 10: kinds of the same thing, fixed order; never business units, sites, organisations, good or bad. Amber status/warning ${both(CHART['status-warning'])}: needs attention, as a dot, a 4px strip or a chip with a word; never bars, areas or a whole series. Rose status/danger ${both(CHART['status-danger'])}: something is wrong; in charts only as a change chip when the change is worse; never bars, lines or areas. Text and grid: labels ${both(CHART['chart-ink-text'])}, secondary ${both(CHART['chart-ink-2'])}, axis text ${both(CHART['chart-ink-3'])}, gridlines ${both(CHART['chart-grid'])}, zero line ${both(CHART['chart-axis'])}, tracks ${both(CHART['chart-track'])}.`;
const AI_CATS = `Category set, in fixed order (light / dark): ${CATEGORIES.map((c, i) => `${i + 1}. ${c.light[0]} ${c.light[1]} / ${c.dark[0]} ${c.dark[1]}`).join('; ')}. Rules: each kind keeps its slot (colour follows the entity, never the rank, and filters or sorting never repaint it); at most 5 colours on a line chart; slots 6–10 only in stacked bars, ranked lists or tables with a legend; more than ten kinds: the biggest nine by slot, then "Everything else" in grey (chart/context). Never invent an eleventh colour.`;
const AI_STRUCT = `Structures. Single measure: one series in chart/ink, nothing else coloured (metric trends, totals, ranked sites). Highlight: everything chart/context, one item chart/focus with a label, picked by a rule (latest period, selection, threshold). Categorical: the category set in fixed order, slot 1 at the bottom of a stack. Ordered: steps of one hue; scopes run light to strong: Scope 1 ${both(SCOPES[0])}, Scope 2 ${both(SCOPES[1])}, Scope 3 ${both(SCOPES[2])}. Sequential (heat maps, intensity): five Sky steps, less to more: light ${SEQUENTIAL.map((s) => s.light).join(' ')}; dark ${SEQUENTIAL.map((s) => s.dark).join(' ')}. Diverging: Leaf for better ${both(CHART['div-better'])}, Lilac for worse ${both(CHART['div-worse'])}, a grey middle line (chart-axis); the metric sets the direction, for emissions lower is better.`;
const AI_EXAMPLES = 'Change chips: green (better) when the metric moves the good way, rose (worse) otherwise; for emissions and energy, down is better. Show only the chip, no other colour on the chart. Pies: at most 4 slices, then use bars. Business units, sites and organisations are never colour-coded: draw them in chart/ink, on a chart-track when ranked. Marks: bars at most 24px wide, 4px radius at the data end and square at the baseline, 2px gaps between stacked or segmented parts; lines 2px (2.5px for the main series) with round joins; 1px gridlines, about 5 ticks, no vertical gridlines; one reference line per chart, dashed ink (5/4). Text in Geist with tabular numbers.';
const AI_WHERE = WHERE_ROWS.map((r) => `- ${r.chart}: ${r.structure}. ${r.colours}.`).join('\n');

const page: Page = {
  slug: 'data-visualisation',
  title: 'Data visualisation',
  description: 'How Breathe ESG draws charts: principles, colour jobs, the category set, structures, examples and tokens, in light and dark.',
  hero: { bg: '#13264A', fg: '#E6F4FC', stack: true },
  themeSwitch: true,
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Charts are where people check the work they did in Breathe, so they need to be calm, honest and quick to read. We draw data in ink and keep colour for meaning. Every colour has one job, and the colours come from our own art.',
        },
      ],
    },
    {
      id: 'principles',
      title: 'Principles',
      text: 'Three ideas sit under every chart we make, in the platform, in decks and in reports. If a chart breaks one of them, fix the chart before you ship it.',
      blocks: [{ type: 'dv-principles', captions: ['Ink first. Colour only when it means something.', 'One highlight per chart, picked by a rule.', 'Colour follows the thing, not its place in the list.'] }],
      ai: 'Principles: draw data in ink first and use colour only when it means something; one highlight per chart, picked by a rule; colour follows the thing, not its place in the list.',
    },
    {
      id: 'colour-jobs',
      title: 'Colour jobs',
      text: 'Every colour has one job. Chart colours come from our art. The interface colours (green, amber, rose) keep their interface jobs and never become a chart series.',
      blocks: [{ type: 'dv-colour-jobs' }],
      ai: AI_JOBS,
    },
    {
      id: 'category-colours',
      title: 'Category colours',
      text: 'Ten colours from our art, in a fixed order. Use them to tell apart kinds of the same thing. The first five do everyday work; six to ten are for long breakdowns like Scope 3. Dark mode has its own steps of the same hues.',
      blocks: [
        {
          type: 'dv-categories',
          cards: [
            { title: 'Fixed order', text: 'Give each kind its slot and keep it. Filters, sorting and new data never repaint what is already on screen.' },
            { title: 'How many', text: 'Up to 5 on a line chart. Up to 10 in a stacked bar, a ranked list or a table with a legend.' },
            { title: 'The rest', text: 'More than ten kinds: show the biggest nine by slot, then “Everything else” in grey. Never invent an eleventh colour.' },
          ],
        },
      ],
      ai: AI_CATS,
    },
    {
      id: 'structures',
      title: 'Structures',
      text: 'Pick the structure from what the data is doing, then the colours follow. The four to know: sequential for more and less, diverging for better and worse, categorical for kinds, highlight for the one thing to look at. Single measure and ordered cover the everyday cases around them.',
      blocks: [{ type: 'dv-structures' }],
      ai: AI_STRUCT,
    },
    {
      id: 'examples',
      title: 'Examples',
      text: 'Real cards from Breathe, drawn with these rules: a metric with its change, a share of a whole, scopes, categories, sites, progress against target and a heat map. Together they cover the bar, line, pie and heat map.',
      blocks: [{ type: 'dv-examples' }],
      ai: AI_EXAMPLES,
    },
    {
      id: 'what-goes-where',
      title: 'What goes where',
      text: 'The charts we use most in Breathe, and the structure and colours each one gets. When a new chart comes up, find its nearest neighbour here first.',
      blocks: [{ type: 'dv-where' }],
      ai: `What goes where:\n${AI_WHERE}`,
    },
    {
      id: 'interaction',
      title: 'Interaction',
      text: 'In the platform, charts answer back. Hover or tab to a point to read the exact values, and click the legend to focus on one series. Colours never move when you do.',
      blocks: [{ type: 'dv-interaction' }],
      ai: 'Interaction (platform): hover or keyboard focus shows a crosshair and one tooltip with every series, the total and the change; the hit area is the whole column; arrow keys move between points. Clicking a legend item focuses it: the others fade to chart/context and the axis keeps its scale; click again to bring everything back. Colours never move.',
    },
    {
      id: 'files-and-tokens',
      title: 'Files and tokens',
      text: 'Everything on this page, ready to use. The tokens hold both modes; the Recharts theme is what the platform uses. Feed the markdown to an AI tool and it will follow these rules.',
      blocks: [{ type: 'dv-files' }],
      ai: 'Files: chart tokens as CSS variables and JSON for both modes (/files/dataviz/breathe-chart-tokens.css and .json), and the Recharts theme the platform uses (/files/dataviz/breathe-recharts-theme.ts).',
    },
  ],
};

export default page;
