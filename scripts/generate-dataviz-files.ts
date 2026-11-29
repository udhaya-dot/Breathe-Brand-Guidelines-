// Writes the Data visualisation downloads from lib/dataviz.ts (runs in prebuild and predev):
//   public/files/dataviz/breathe-chart-tokens.css   CSS variables, light on :root, dark under [data-theme="dark"]
//   public/files/dataviz/breathe-chart-tokens.json  the same tokens as JSON
//   public/files/dataviz/breathe-recharts-theme.ts  the Recharts theme the platform uses
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATEGORIES, CHART, SCOPES, SEQUENTIAL, tokensCss, tokensJson } from '../lib/dataviz';

const dir = join(process.cwd(), 'public', 'files', 'dataviz');
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'breathe-chart-tokens.css'), tokensCss());
writeFileSync(join(dir, 'breathe-chart-tokens.json'), tokensJson());

const mode = (m: 'light' | 'dark') => `{
    ink: '${CHART['chart-ink'][m]}',
    focus: '${CHART['chart-focus'][m]}',
    context: '${CHART['chart-context'][m]}',
    text: '${CHART['chart-ink-text'][m]}',
    text2: '${CHART['chart-ink-2'][m]}',
    axisText: '${CHART['chart-ink-3'][m]}',
    grid: '${CHART['chart-grid'][m]}',
    axis: '${CHART['chart-axis'][m]}',
    cardLine: '${CHART['chart-card-line'][m]}',
    track: '${CHART['chart-track'][m]}',
    better: '${CHART['div-better'][m]}',
    worse: '${CHART['div-worse'][m]}',
    warning: '${CHART['status-warning'][m]}',
    danger: '${CHART['status-danger'][m]}',
    category: [${CATEGORIES.map((c) => `'${c[m][1]}'`).join(', ')}],
    scopes: [${SCOPES.map((s) => `'${s[m]}'`).join(', ')}],
    sequential: [${SEQUENTIAL.map((s) => `'${s[m]}'`).join(', ')}],
  }`;

const theme = `// Breathe ESG Recharts theme. Generated from the brand guide (Data visualisation page); do not edit by hand.
// Usage: const t = breatheChartTheme.light; <Bar {...barDefaults} fill={t.ink} /> <CartesianGrid {...gridDefaults(t)} />

export const breatheChartTheme = {
  light: ${mode('light')},
  dark: ${mode('dark')},
} as const;

export type BreatheChartTokens = (typeof breatheChartTheme)['light'];

/** Category names in their fixed slot order (light / dark share the order). Colour follows the entity, never the rank. */
export const categoryOrder = [${CATEGORIES.map((c) => `'${c.light[0]} / ${c.dark[0]}'`).join(', ')}] as const;

export const barDefaults = { radius: [4, 4, 0, 0] as [number, number, number, number], maxBarSize: 24, isAnimationActive: true };
export const lineDefaults = { strokeWidth: 2, dot: false, activeDot: { r: 5 }, type: 'monotone' as const };
export const gridDefaults = (t: BreatheChartTokens) => ({ vertical: false, stroke: t.grid, strokeWidth: 1 });
export const axisDefaults = (t: BreatheChartTokens) => ({ tick: { fill: t.axisText, fontSize: 11 }, tickLine: false, axisLine: { stroke: t.axis } });
export const tooltipDefaults = (t: BreatheChartTokens) => ({
  cursor: { stroke: t.text2, strokeWidth: 1 },
  contentStyle: { background: t.text, border: 'none', borderRadius: 8, padding: '8px 12px', boxShadow: '0 6px 14px rgba(0,0,0,.18)' },
  labelStyle: { color: t.ink === '${CHART['chart-ink'].light}' ? '#FFFFFF' : '#0E1726', fontWeight: 500, fontSize: 12 },
  itemStyle: { color: t.ink === '${CHART['chart-ink'].light}' ? '#FFFFFF' : '#0E1726', fontSize: 12 },
});
export const legendDefaults = (t: BreatheChartTokens) => ({ iconType: 'square' as const, iconSize: 8, wrapperStyle: { color: t.text2, fontSize: 12 } });
`;
writeFileSync(join(dir, 'breathe-recharts-theme.ts'), theme);
console.log('Data visualisation files written: breathe-chart-tokens.css, .json, breathe-recharts-theme.ts');
