// Breathe ESG Recharts theme. Generated from the brand guide (Data visualisation page); do not edit by hand.
// Usage: const t = breatheChartTheme.light; <Bar {...barDefaults} fill={t.ink} /> <CartesianGrid {...gridDefaults(t)} />

export const breatheChartTheme = {
  light: {
    ink: '#13264A',
    focus: '#3FA9E6',
    context: '#D3D9E1',
    text: '#0E1726',
    text2: '#4A5568',
    axisText: '#6B7585',
    grid: '#EEF0F3',
    axis: '#CDD3DC',
    cardLine: '#E6E9EE',
    track: '#EEF1F5',
    better: '#6BAF6A',
    worse: '#9A7CC9',
    warning: '#D97706',
    danger: '#E11D48',
    category: ['#13264A', '#3FA9E6', '#6BAF6A', '#9A7CC9', '#A6E0F7', '#1E4A2A', '#1A8FA3', '#5E4A8C', '#BFE8B5', '#1F5F99'],
    scopes: ['#7FC6EC', '#3FA9E6', '#13264A'],
    sequential: ['#D6EEFA', '#9ED5F2', '#3FA9E6', '#1F5F99', '#13264A'],
  },
  dark: {
    ink: '#E6F4FC',
    focus: '#61BDF0',
    context: '#3A4352',
    text: '#F2F5F9',
    text2: '#A4ADBB',
    axisText: '#7E8899',
    grid: '#262E3B',
    axis: '#3A4456',
    cardLine: '#262E3B',
    track: '#222A36',
    better: '#78DE6B',
    worse: '#B599D9',
    warning: '#F59E0B',
    danger: '#FB7185',
    category: ['#E6F4FC', '#61BDF0', '#78DE6B', '#B599D9', '#2E6EA6', '#BFF2C7', '#3BB8CC', '#7B5FB8', '#3F8F4A', '#8FB4E8'],
    scopes: ['#2F6F9A', '#61BDF0', '#CBEBFA'],
    sequential: ['#1A2C44', '#1F5F99', '#3FA9E6', '#8CCDF2', '#E6F4FC'],
  },
} as const;

export type BreatheChartTokens = (typeof breatheChartTheme)['light'];

/** Category names in their fixed slot order (light / dark share the order). Colour follows the entity, never the rank. */
export const categoryOrder = ['Deep night / Ice', 'Sky / Sky', 'Leaf / Leaf', 'Lilac / Lilac', 'Light sky / Deep sky', 'Forest / Mint', 'Lagoon / Lagoon', 'Plum / Plum', 'Mint / Forest', 'Depth / Periwinkle'] as const;

export const barDefaults = { radius: [4, 4, 0, 0] as [number, number, number, number], maxBarSize: 24, isAnimationActive: true };
export const lineDefaults = { strokeWidth: 2, dot: false, activeDot: { r: 5 }, type: 'monotone' as const };
export const gridDefaults = (t: BreatheChartTokens) => ({ vertical: false, stroke: t.grid, strokeWidth: 1 });
export const axisDefaults = (t: BreatheChartTokens) => ({ tick: { fill: t.axisText, fontSize: 11 }, tickLine: false, axisLine: { stroke: t.axis } });
export const tooltipDefaults = (t: BreatheChartTokens) => ({
  cursor: { stroke: t.text2, strokeWidth: 1 },
  contentStyle: { background: t.text, border: 'none', borderRadius: 8, padding: '8px 12px', boxShadow: '0 6px 14px rgba(0,0,0,.18)' },
  labelStyle: { color: t.ink === '#13264A' ? '#FFFFFF' : '#0E1726', fontWeight: 500, fontSize: 12 },
  itemStyle: { color: t.ink === '#13264A' ? '#FFFFFF' : '#0E1726', fontSize: 12 },
});
export const legendDefaults = (t: BreatheChartTokens) => ({ iconType: 'square' as const, iconSize: 8, wrapperStyle: { color: t.text2, fontSize: 12 } });
