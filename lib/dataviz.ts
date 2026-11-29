// Data visualisation tokens: the single source for the page's CSS variables, the downloadable
// token files (public/files/dataviz/) and the Recharts theme. Values: docs/data-visualisation-page-spec.md §1.

type Pair = { light: string; dark: string };
const p = (light: string, dark: string): Pair => ({ light, dark });

/** Frame tokens: only used on the Data visualisation page while it is in dark mode. */
export const FRAME = {
  side: p('#F6F6F6', '#0F131A'),
  canvas: p('#F4F4F4', '#0B0E14'),
  tile: p('#ECECEC', '#141922'),
  card: p('#FFFFFF', '#161C26'),
  cardInTile: p('#FFFFFF', '#1A202B'),
  text1: p('#111111', '#F2F4F7'),
  text2: p('#5C5C5C', '#A4ADBB'),
  text3: p('#707070', '#8A93A3'),
  hairline: p('#E8E8E8', '#202734'),
  divider: p('#DADADA', '#262E3B'),
  pagerPrev: p('#E9E9E9', '#121720'),
  pagerNext: p('#DEDEDE', '#171D27'),
  button: p('#E0E0E0', '#1F2631'),
  toggleTrack: p('#EBEBEB', '#1A202B'),
  toggleOn: p('#FFFFFF', '#262E3B'),
  toggleOnText: p('#111111', '#F2F4F7'),
  toggleText: p('#707070', '#8A93A3'),
};

/** Chart tokens (CSS variable name → light / dark). */
export const CHART: Record<string, Pair> = {
  'chart-ink-text': p('#0E1726', '#F2F5F9'),
  'chart-ink-2': p('#4A5568', '#A4ADBB'),
  'chart-ink-3': p('#6B7585', '#7E8899'),
  'chart-grid': p('#EEF0F3', '#262E3B'),
  'chart-axis': p('#CDD3DC', '#3A4456'),
  'chart-card-line': p('#E6E9EE', '#262E3B'),
  'chart-track': p('#EEF1F5', '#222A36'),
  'chart-ink': p('#13264A', '#E6F4FC'),
  'chart-focus': p('#3FA9E6', '#61BDF0'),
  'chart-context': p('#D3D9E1', '#3A4352'),
  'ui-primary': p('#059669', '#10B981'),
  'status-warning': p('#D97706', '#F59E0B'),
  'status-danger': p('#E11D48', '#FB7185'),
  'chip-better-bg': p('#ECFDF5', '#0F2A22'),
  'chip-better-text': p('#065F46', '#6EE7B7'),
  'chip-worse-bg': p('#FFF1F2', '#311620'),
  'chip-worse-text': p('#9F1239', '#FDA4AF'),
  'div-better': p('#6BAF6A', '#78DE6B'),
  'div-worse': p('#9A7CC9', '#B599D9'),
};

/** Category set, fixed order (slot 1 … 10). */
export const CATEGORIES: { light: [string, string]; dark: [string, string] }[] = [
  { light: ['Deep night', '#13264A'], dark: ['Ice', '#E6F4FC'] },
  { light: ['Sky', '#3FA9E6'], dark: ['Sky', '#61BDF0'] },
  { light: ['Leaf', '#6BAF6A'], dark: ['Leaf', '#78DE6B'] },
  { light: ['Lilac', '#9A7CC9'], dark: ['Lilac', '#B599D9'] },
  { light: ['Light sky', '#A6E0F7'], dark: ['Deep sky', '#2E6EA6'] },
  { light: ['Forest', '#1E4A2A'], dark: ['Mint', '#BFF2C7'] },
  { light: ['Lagoon', '#1A8FA3'], dark: ['Lagoon', '#3BB8CC'] },
  { light: ['Plum', '#5E4A8C'], dark: ['Plum', '#7B5FB8'] },
  { light: ['Mint', '#BFE8B5'], dark: ['Forest', '#3F8F4A'] },
  { light: ['Depth', '#1F5F99'], dark: ['Periwinkle', '#8FB4E8'] },
];

export const SCOPES: Pair[] = [p('#7FC6EC', '#2F6F9A'), p('#3FA9E6', '#61BDF0'), p('#13264A', '#CBEBFA')];
export const SEQUENTIAL: Pair[] = [
  p('#D6EEFA', '#1A2C44'), p('#9ED5F2', '#1F5F99'), p('#3FA9E6', '#3FA9E6'), p('#1F5F99', '#8CCDF2'), p('#13264A', '#E6F4FC'),
];

/** Every chart variable for one mode, as `--name: value` pairs. */
export function chartVars(mode: 'light' | 'dark'): [string, string][] {
  const out: [string, string][] = Object.entries(CHART).map(([k, v]) => [`--${k}`, v[mode]]);
  CATEGORIES.forEach((c, i) => out.push([`--cat-${i + 1}`, c[mode][1]]));
  SCOPES.forEach((s, i) => out.push([`--scope-${i + 1}`, s[mode]]));
  SEQUENTIAL.forEach((s, i) => out.push([`--seq-${i}`, s[mode]]));
  return out;
}

const frameVars = (mode: 'light' | 'dark'): [string, string][] => [
  ['--dv-card', FRAME.card[mode]], ['--dv-card-in', FRAME.cardInTile[mode]], ['--dv-divider', FRAME.divider[mode]], ['--dv-btn', FRAME.button[mode]],
  ['--dv-toggle-track', FRAME.toggleTrack[mode]], ['--dv-toggle-on', FRAME.toggleOn[mode]], ['--dv-toggle-on-text', FRAME.toggleOnText[mode]], ['--dv-toggle-text', FRAME.toggleText[mode]],
];

/** CSS for the page: chart and page tokens in both modes, and the dark frame (sidebar, canvas, tiles, text, pager). */
export function pageCss(): string {
  const block = (sel: string, vars: [string, string][]) => `${sel} {\n${vars.map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`;
  const darkFrame: [string, string][] = [
    ['--side', FRAME.side.dark], ['--canvas', FRAME.canvas.dark], ['--fill-2', FRAME.tile.dark], ['--white', FRAME.card.dark],
    ['--ink', FRAME.text1.dark], ['--ink-2', FRAME.text2.dark], ['--ink-3', FRAME.text3.dark], ['--ink-4', 'rgba(242, 244, 247, 0.45)'],
    ['--line', FRAME.hairline.dark], ['--tile', FRAME.pagerPrev.dark], ['--tile-2', FRAME.pagerNext.dark],
  ];
  return [
    block(':root', [...chartVars('light'), ...frameVars('light')]),
    block('html[data-theme="dark"]', [...chartVars('dark'), ...frameVars('dark'), ...darkFrame]),
  ].join('\n');
}

/** Downloadable token file (CSS): light on :root, dark under [data-theme="dark"]. */
export function tokensCss(): string {
  const block = (sel: string, vars: [string, string][]) => `${sel} {\n${vars.map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`;
  return `/* Breathe ESG chart tokens. Light on :root, dark under [data-theme="dark"]. Category order is fixed: cat-1 … cat-10. */\n${block(':root', chartVars('light'))}\n${block('[data-theme="dark"]', chartVars('dark'))}\n`;
}

export function tokensJson(): string {
  const mode = (m: 'light' | 'dark') => ({
    chart: Object.fromEntries(Object.entries(CHART).map(([k, v]) => [k, v[m]])),
    category: CATEGORIES.map((c, i) => ({ slot: i + 1, name: c[m][0], hex: c[m][1] })),
    scopes: SCOPES.map((s) => s[m]),
    sequential: SEQUENTIAL.map((s) => s[m]),
  });
  return JSON.stringify({ name: 'Breathe ESG chart tokens', light: mode('light'), dark: mode('dark') }, null, 2) + '\n';
}
