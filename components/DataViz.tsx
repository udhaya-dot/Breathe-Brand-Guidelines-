'use client';
/*
 * Data visualisation page: every chart, drawn as plain SVG (no chart library), built 1:1 with
 * Figma 1898:788 (light) / 1898:1135 (dark) from docs/data-visualisation-page-spec.md.
 * Colours only through CSS variables (lib/dataviz.ts), so light/dark is a token swap.
 * Motion: each chart plays once when it scrolls into view (useInView), ~250ms after its tile,
 * with CSS keyframes on the Arrive curve (globals.css, "dv-"). Numbers count up with tabular figures.
 * Reduced motion shows the final state. The mode switch never replays anything.
 */
import { useEffect, useId, useState } from 'react';
import { useInView } from './useInView';
import { CATEGORIES } from '@/lib/dataviz';
import {
  CATEGORY_ROWS, COLOUR_JOBS, DIVERGING, MONTHLY, MONTHS, PIE, PROGRESS_ACTUAL, SCOPE_ROWS, SITES, SITE_ROWS, WHERE_ROWS, heatStep,
} from '@/content/data-visualisation';

type CSS = React.CSSProperties & Record<`--${string}`, string | number>;
const d = (ms: number): CSS => ({ '--d': `${Math.round(ms)}ms` });
const fill = (c: string): React.CSSProperties => ({ fill: c });
const fmt = (v: number, dec = 0) => v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Arrive, cubic-bezier(0, .01, .38, .95): only used to ease the counting numbers.
function arrive(x: number) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bx = (t: number) => ((1 - 3 * 0.38) * t + 3 * 0.38) * t * t;
  const by = (t: number) => ((1 - 3 * 0.95 + 3 * 0.01) * t + (3 * 0.95 - 6 * 0.01)) * t * t + 3 * 0.01 * t;
  let lo = 0, hi = 1, t = x;
  for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; if (bx(t) < x) lo = t; else hi = t; }
  return by(t);
}

/** Wrapper that adds `dv-in` once the chart scrolls into view. `base` is the wait before marks start. */
function Chart({ className = '', style, children, base = 330 }: { className?: string; style?: React.CSSProperties; children: (on: boolean) => React.ReactNode; base?: number }) {
  const [ref, on] = useInView<HTMLDivElement>({ rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
  return <div ref={ref} className={`dv-chart ${on ? 'dv-in' : ''} ${className}`} style={{ ...style, '--base': `${base}ms` } as CSS}>{children(on)}</div>;
}

/** A number that counts up from 0 over 1s (Arrive) once `on` is true. */
function Count({ to, on, delay = 0, dec = 0 }: { to: number; on: boolean; delay?: number; dec?: number }) {
  const [v, setV] = useState(to);
  useEffect(() => { if (!reduced()) setV(0); }, []);
  useEffect(() => {
    if (!on) return;
    if (reduced()) { setV(to); return; }
    let raf = 0;
    const t0 = performance.now() + delay;
    const tick = (t: number) => {
      const x = Math.min(1, Math.max(0, (t - t0) / 1000));
      setV(to * arrive(x));
      if (x < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, to, delay]);
  return <>{fmt(v, dec)}</>;
}

/** Text that follows the mode (light / dark names). */
const M = ({ l, k }: { l: string; k: string }) => (l === k ? <>{l}</> : <><span className="dv-l">{l}</span><span className="dv-k">{k}</span></>);

// Bar shapes: rounded at the data end, square at the baseline.
const topBar = (x: number, y: number, w: number, h: number, r = 4) => {
  r = Math.max(0, Math.min(r, h, w / 2));
  return `M${x},${y + h}V${y + r}A${r},${r} 0 0 1 ${x + r},${y}H${x + w - r}A${r},${r} 0 0 1 ${x + w},${y + r}V${y + h}Z`;
};
const rightBar = (x: number, y: number, w: number, h: number, r = 4) => {
  r = Math.max(0, Math.min(r, w, h / 2));
  return `M${x},${y}H${x + w - r}A${r},${r} 0 0 1 ${x + w},${y + r}V${y + h - r}A${r},${r} 0 0 1 ${x + w - r},${y + h}H${x}Z`;
};
const leftBar = (x: number, y: number, w: number, h: number, r = 4) => {
  r = Math.max(0, Math.min(r, w, h / 2));
  return `M${x + w},${y}H${x + r}A${r},${r} 0 0 0 ${x},${y + r}V${y + h - r}A${r},${r} 0 0 0 ${x + r},${y + h}H${x + w}Z`;
};

/** Gridlines, zero line and tick labels for a vertical value axis. */
function YAxis({ ticks, max, min = 0, x0, x1, y0, y1, zero = true, fmtTick = (t: number) => fmt(t) }: { ticks: number[]; max: number; min?: number; x0: number; x1: number; y0: number; y1: number; zero?: boolean; fmtTick?: (t: number) => string }) {
  const y = (v: number) => y1 - ((v - min) / (max - min)) * (y1 - y0);
  return (
    <g>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x0} x2={x1} y1={y(t)} y2={y(t)} style={{ stroke: t === min && zero ? 'var(--chart-axis)' : 'var(--chart-grid)' }} strokeWidth={1} shapeRendering="crispEdges" />
          <text x={x0 - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" className="dv-t11" style={fill('var(--chart-ink-3)')}>{fmtTick(t)}</text>
        </g>
      ))}
    </g>
  );
}

function MonthLabels({ xs, y, initials = false, bold }: { xs: number[]; y: number; initials?: boolean; bold?: number }) {
  return (
    <g>
      {MONTHS.map((m, i) => (
        <text key={m} x={xs[i]} y={y} textAnchor="middle" dominantBaseline="hanging" className={`dv-t11 ${bold === i ? 'dv-med' : ''}`} style={fill(bold === i ? 'var(--chart-ink-text)' : 'var(--chart-ink-3)')}>{initials ? m[0] : m}</text>
      ))}
    </g>
  );
}

/** Card frame for SVG cards: background, 1px card-line border, title and subtitle. */
function CardSvg({ w, h, r, title, unit, titleSize = 15, unitSize = 12, pad = 24, unitY = 44, bg = 'var(--dv-card-in)', children, label }: {
  w: number; h: number; r: number; title: string; unit?: string; titleSize?: number; unitSize?: number; pad?: number; unitY?: number; bg?: string; children?: React.ReactNode; label?: string;
}) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="dv-svg" role="img" aria-label={label ?? `${title}${unit ? `, ${unit}` : ''}`}>
      <rect x={0.5} y={0.5} width={w - 1} height={h - 1} rx={r} style={{ fill: bg, stroke: 'var(--chart-card-line)' }} />
      <text x={pad} y={pad - 2} dominantBaseline="hanging" className="dv-med" style={{ ...fill('var(--chart-ink-text)'), fontSize: titleSize }}>{title}</text>
      {unit && <text x={pad} y={unitY} dominantBaseline="hanging" style={{ ...fill(titleSize > 15 ? 'var(--chart-ink-2)' : 'var(--chart-ink-3)'), fontSize: unitSize }}>{unit}</text>}
      {children}
    </svg>
  );
}

/** Legend as HTML inside a foreignObject, so it flows like text. */
function Legend({ x, y, w, items, gap = 16, size = 12, cls = '' }: { x: number; y: number; w: number; items: { name: string; color: string; extra?: string }[]; gap?: number; size?: number; cls?: string }) {
  return (
    <foreignObject x={x} y={y} width={w} height={size * 2}>
      <div className={`dv-legend ${cls}`} style={{ gap, fontSize: size }}>
        {items.map((it) => <span key={it.name}><i style={{ background: it.color }} />{it.name}{it.extra && <b>{it.extra}</b>}</span>)}
      </div>
    </foreignObject>
  );
}

/* ================= Principles ================= */
export function DvPrinciples({ captions }: { captions: string[] }) {
  const max = 1120, x0 = (371 - 180) / 2;
  const bars = (focus: boolean) => MONTHLY.map((v, i) => {
    const h = (v / max) * 150, last = i === 11 && focus;
    return <path key={i} d={topBar(x0 + i * 15 + 3, 206 - h, 9, h, 2)} className="dv-a dv-gy" style={{ fill: focus ? (last ? 'var(--chart-focus)' : 'var(--chart-context)') : 'var(--chart-ink)', ...d(last ? 11 * 35 + 150 : i * 35) }} />;
  });
  const rows = [[40, 22, 38], [30, 34, 36]];
  const seg = (row: number[], y: number, start: number) => {
    let x = (371 - 196) / 2;
    const avail = 196 - 4;
    return row.map((p, i) => {
      const w = (p / 100) * avail;
      const el = <rect key={i} x={x} y={y} width={w} height={18} rx={2} className="dv-a dv-seg" style={{ fill: `var(--cat-${i + 1})`, ...d(start + i * 560) }} />;
      x += w + 2;
      return el;
    });
  };
  return (
    <div className="tile-grid dv-stack3" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
      {[0, 1, 2].map((n) => (
        <div key={n} className="tile dv-tile" style={{ aspectRatio: '371 / 300' }}>
          <Chart className="dv-fill">
            {() => (
              <svg viewBox="0 0 371 300" className="dv-svg" aria-hidden="true">
                {n === 0 && bars(false)}
                {n === 1 && <>{bars(true)}<text x={x0 + 11 * 15 + 7.5} y={206 - (900 / max) * 150 - 6} textAnchor="middle" className="dv-a dv-fade dv-med" style={{ ...fill('var(--chart-ink-text)'), fontSize: 11, ...d(11 * 35 + 150 + 800) }}>900 t</text></>}
                {n === 2 && (
                  <>
                    <text x={(371 - 196) / 2} y={66} dominantBaseline="hanging" style={{ ...fill('var(--ink-2)'), fontSize: 11 }}>FY 2024–25</text>
                    {seg(rows[0], 82, 0)}
                    <text x={(371 - 196) / 2} y={116} dominantBaseline="hanging" style={{ ...fill('var(--ink-2)'), fontSize: 11 }}>FY 2025–26</text>
                    {seg(rows[1], 132, 200)}
                    <g className="dv-a dv-fade" style={d(2000)}>
                      <Legend x={(371 - 196) / 2} y={176} w={240} size={11} gap={14} items={[{ name: 'Fuel', color: 'var(--cat-1)' }, { name: 'Electricity', color: 'var(--cat-2)' }, { name: 'Travel', color: 'var(--cat-3)' }]} />
                    </g>
                  </>
                )}
              </svg>
            )}
          </Chart>
          <span className="lg-cap">{captions[n]}</span>
        </div>
      ))}
    </div>
  );
}

/* ================= Colour jobs ================= */
export function DvColourJobs() {
  return (
    <div className="tile-grid dv-one">
      <div className="tile dv-tile dv-table-tile">
        <Chart className="dv-jobs" base={250}>
          {() => (
            <>
              <div className="dv-jobs-row dv-jobs-head"><span>Colour</span><span>Name · token</span><span>Job</span><span>Never</span></div>
              {COLOUR_JOBS.map((r, i) => (
                <div key={r.token} className="dv-jobs-row">
                  <span className="dv-jobs-sw">
                    {r.swatch === 'cat'
                      ? CATEGORIES.map((_, k) => <i key={k} className="dv-a dv-sw dv-chipsw" style={{ background: `var(--cat-${k + 1})`, ...d(i * 40 + k * 30) }} />)
                      : <i className="dv-a dv-sw" style={{ background: `var(--${r.swatch})`, ...d(i * 40) }} />}
                  </span>
                  <span><b className="dv-jobs-name"><M l={r.name[0]} k={r.name[1]} /></b><code>{r.token}</code></span>
                  <span className="dv-jobs-job">{r.job}</span>
                  <span className="dv-jobs-never">{r.never}</span>
                </div>
              ))}
            </>
          )}
        </Chart>
      </div>
    </div>
  );
}

/* ================= Category colours ================= */

export function DvCategories({ cards }: { cards: { title: string; text: string }[] }) {
  return (
    <>
      <div className="tile-grid dv-one">
        <div className="tile dv-tile dv-cats">
          <Chart base={250}>
            {() => (
              <>
                <div className="dv-cats-labels"><span>Everyday · 1–5</span><span>Long breakdowns · 6–10</span></div>
                <div className="dv-cats-row">
                  {CATEGORIES.map((c, i) => (
                    <div key={i} className="dv-cat">
                      <i className="dv-a dv-rise" style={{ background: `var(--cat-${i + 1})`, ...d(i * 40) }} />
                      <code className="dv-cat-n">{String(i + 1).padStart(2, '0')}</code>
                      <b><M l={c.light[0]} k={c.dark[0]} /></b>
                      <code className="dv-cat-hex"><M l={c.light[1]} k={c.dark[1]} /></code>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Chart>
        </div>
      </div>
      <div className="tile-grid dv-stack3" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {cards.map((c) => (
          <div key={c.title} className="tile dv-tile dv-mini"><b>{c.title}</b><p>{c.text}</p></div>
        ))}
      </div>
    </>
  );
}

/* ================= Structures ================= */
const PX0 = 64, PX1 = 496, PY0 = 96, PY1 = 326;
const slotX = (i: number, w = 20) => PX0 + i * ((PX1 - PX0) / 12) + ((PX1 - PX0) / 12 - w) / 2;
const midX = (i: number) => PX0 + (i + 0.5) * ((PX1 - PX0) / 12);
const yOf = (v: number, max = 1200) => PY1 - (v / max) * (PY1 - PY0);

function BarsCard({ focus, label }: { focus?: boolean; label: string }) {
  return (
    <>
      <YAxis ticks={[0, 400, 800, 1200]} max={1200} x0={PX0} x1={PX1} y0={PY0} y1={PY1} />
      {MONTHLY.map((v, i) => {
        const last = focus && i === 11;
        return <path key={i} d={topBar(slotX(i), yOf(v), 20, PY1 - yOf(v))} className="dv-a dv-gy" style={{ fill: focus ? (last ? 'var(--chart-focus)' : 'var(--chart-context)') : 'var(--chart-ink)', ...d(last ? 11 * 35 + 150 : i * 35) }} />;
      })}
      {focus && <text x={midX(11)} y={yOf(900) - 8} textAnchor="middle" className="dv-a dv-fade dv-med" style={{ ...fill('var(--chart-ink-text)'), fontSize: 12, ...d(11 * 35 + 150 + 800) }}>{label}</text>}
      <MonthLabels xs={MONTHLY.map((_, i) => midX(i))} y={336} />
    </>
  );
}

/** Stacked monthly bars split 38 / 27 / 20 / 15% with a ±10% wobble per month. */
const STACK_BASE = [38, 27, 20, 15];
const stackParts = (i: number) => {
  const raw = STACK_BASE.map((b, k) => b * (1 + 0.1 * Math.sin(i * 1.7 + k * 2.3)));
  const sum = raw.reduce((a, b) => a + b, 0);
  return raw.map((r) => (r / sum) * MONTHLY[i]);
};

function Stacks({ x, w, y1, scale, grey }: { x: (i: number) => number; w: number; y1: number; scale: (v: number) => number; grey?: boolean }) {
  return (
    <g>
      {MONTHLY.map((_, i) => {
        const parts = stackParts(i);
        let base = y1;
        return (
          <g key={i}>
            {parts.map((v, k) => {
              const h = scale(v), top = base - h, isTop = k === parts.length - 1;
              const gapH = isTop ? h : h - 2;
              const el = (
                <g key={k}>
                  <g className={grey && k !== 1 ? 'dv-a dv-out' : undefined} style={grey && k !== 1 ? d(11 * 35 + 3 * 120 + 500 + 600) : undefined}>
                    <path d={isTop ? topBar(x(i), top, w, gapH) : `M${x(i)},${base}V${top + 2}H${x(i) + w}V${base}Z`} className="dv-a dv-stk" style={{ fill: `var(--cat-${k + 1})`, ...d(i * 35 + k * 120) }} />
                  </g>
                  {grey && k !== 1 && <path d={isTop ? topBar(x(i), top, w, gapH) : `M${x(i)},${base}V${top + 2}H${x(i) + w}V${base}Z`} className="dv-a dv-togrey" style={{ fill: 'var(--chart-context)', ...d(11 * 35 + 3 * 120 + 500 + 600) }} />}
                </g>
              );
              base = top;
              return el;
            })}
          </g>
        );
      })}
    </g>
  );
}

function SegRow({ x, y, w, h, r, gap, values, colors, step = 560 }: { x: number; y: number; w: number; h: number; r: number; gap: number; values: number[]; colors: string[]; step?: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const total = values.reduce((a, b) => a + b, 0), avail = w - gap * (values.length - 1);
  let cx = x;
  return (
    <g>
      <clipPath id={`c${id}`}><rect x={x} y={y} width={w} height={h} rx={r} /></clipPath>
      <g clipPath={`url(#c${id})`}>
        {values.map((v, i) => {
          const sw = (v / total) * avail;
          const el = <rect key={i} x={cx} y={y} width={sw} height={h} className="dv-a dv-seg" style={{ fill: colors[i], ...d(i * step) }} />;
          cx += sw + gap;
          return el;
        })}
      </g>
    </g>
  );
}

/** Columns of scope text under a segmented scope bar. */
function ScopeText({ on, x, w, gap, y, size }: { on: boolean; x: number; w: number; gap: number; y: number; size: [number, number, number, number] }) {
  const total = SCOPE_ROWS.reduce((a, b) => a + b.t, 0), avail = w - gap * 2;
  let cx = x;
  return (
    <g className="dv-a dv-fade" style={d(3 * 560 + 100)}>
      {SCOPE_ROWS.map((s, i) => {
        const sw = (s.t / total) * avail, at = cx;
        cx += sw + gap;
        return (
          <foreignObject key={s.name} x={at} y={y} width={Math.max(sw - 8, 80)} height={size[0] * 5}>
            <div className="dv-scope-col" style={{ fontSize: size[2] }}>
              <b style={{ fontSize: size[1] }}><i style={{ background: `var(--scope-${i + 1})`, width: size[3], height: size[3] }} />{s.name}</b>
              <span><Count to={s.t} on={on} delay={3 * 560 + 100} /> t · {s.pct}%</span>
              <small style={{ fontSize: size[0] }}>{s.desc}</small>
            </div>
          </foreignObject>
        );
      })}
    </g>
  );
}

function Heat({ x0, y0, w, h, gx, gy, labelX, labelSize, monthsY, legendY, legendX }: { x0: number; y0: number; w: number; h: number; gx: number; gy: number; labelX: number; labelSize: number; monthsY: number; legendY: number; legendX: number }) {
  return (
    <g>
      {SITES.map((s, r) => (
        <g key={s}>
          <text x={labelX} y={y0 + r * (h + gy) + h / 2} dominantBaseline="middle" style={{ ...fill('var(--chart-ink-2)'), fontSize: labelSize }}>{s}</text>
          {MONTHS.map((_, c) => <rect key={c} x={x0 + c * (w + gx)} y={y0 + r * (h + gy)} width={w} height={h} rx={h > 40 ? 5 : 4} className="dv-a dv-cell" style={{ fill: `var(--seq-${heatStep(r, c)})`, ...d((r + c) * 25) }} />)}
        </g>
      ))}
      <MonthLabels xs={MONTHS.map((_, c) => x0 + c * (w + gx) + w / 2)} y={monthsY} initials />
      <g className="dv-a dv-fade" style={d(16 * 25 + 400)}>
        <text x={legendX - 6} y={legendY + 5} textAnchor="end" dominantBaseline="middle" className="dv-t11" style={fill('var(--chart-ink-3)')}>Less</text>
        {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={legendX + k * 30} y={legendY} width={28} height={10} rx={2} style={fill(`var(--seq-${k})`)} />)}
        <text x={legendX + 5 * 30 + 4} y={legendY + 5} dominantBaseline="middle" className="dv-t11" style={fill('var(--chart-ink-3)')}>More</text>
      </g>
    </g>
  );
}

const STRUCTURES: { name: string; rule: React.ReactNode; used: string; draw: (on: boolean) => React.ReactNode; title: string; unit: string }[] = [
  {
    name: 'Single measure', title: 'Electricity', unit: 'MWh by month · FY 2025–26',
    rule: <>One series is always <M l="Deep night" k="Ice" />. Nothing is special, so nothing is coloured.</>,
    used: 'Used for: dashboard metric trends (energy, water, waste), totals, ranked sites and business units.',
    draw: () => <BarsCard label="" />,
  },
  {
    name: 'Highlight', title: 'Emissions', unit: 'tCO2e by month · FY 2025–26',
    rule: <>Everything in <M l="Mist grey" k="Slate" />, one item in Sky with a label. A rule picks it: the latest period, a selection or a threshold.</>,
    used: 'Used for: the latest month, the selected site, the biggest source, sites above average.',
    draw: () => <BarsCard focus label="900 t" />,
  },
  {
    name: 'Categorical', title: 'Emissions by source', unit: 'tCO2e by month · FY 2025–26',
    rule: 'The category set in its fixed order, slot 1 at the bottom as the anchor. Up to ten, then Everything else in grey.',
    used: 'Used for: emissions by source, Scope 3 categories, report topics, materiality themes.',
    draw: () => (
      <>
        <YAxis ticks={[0, 400, 800, 1200]} max={1200} x0={PX0} x1={PX1} y0={PY0} y1={PY1} />
        <Stacks x={(i) => slotX(i)} w={20} y1={PY1} scale={(v) => (v / 1200) * (PY1 - PY0)} />
        <MonthLabels xs={MONTHLY.map((_, i) => midX(i))} y={336} />
        <g className="dv-a dv-fade" style={d(11 * 35 + 3 * 120 + 600)}>
          <Legend x={24} y={362} w={472} items={['Electricity', 'Fuel', 'Travel', 'Waste'].map((n, k) => ({ name: n, color: `var(--cat-${k + 1})` }))} />
        </g>
      </>
    ),
  },
  {
    name: 'Ordered', title: 'Emissions by scope', unit: 'tCO2e · FY 2025–26 · total 9,920',
    rule: 'Things with a natural order get steps of one hue. Scopes always run from light (Scope 1) to strong (Scope 3).',
    used: 'Used for: Scope 1, 2 and 3 everywhere, data quality levels, maturity stages.',
    draw: (on) => (
      <>
        <SegRow x={24} y={110} w={472} h={40} r={6} gap={4} values={SCOPE_ROWS.map((s) => s.t)} colors={['var(--scope-1)', 'var(--scope-2)', 'var(--scope-3)']} />
        <ScopeText on={on} x={24} w={472} gap={4} y={172} size={[12, 14, 13, 10]} />
      </>
    ),
  },
  {
    name: 'Sequential', title: 'Emissions by site', unit: 'tCO2e by month · FY 2025–26',
    rule: 'One hue, light means less and strong means more. Five steps of Sky.',
    used: 'Used for: heatmaps (site by month), intensity, coverage.',
    draw: () => <Heat x0={120} y0={92} w={(376 - 33) / 12} h={40} gx={3} gy={4} labelX={24} labelSize={12} monthsY={318} legendY={352} legendX={168} />,
  },
  {
    name: 'Diverging', title: 'Change against last year', unit: 'by source · % of tCO2e',
    rule: 'Two colours around a grey middle: Leaf for better, Lilac for worse. The metric sets the direction; for emissions, lower is better.',
    used: 'Used for: change against last year by source, sites against target, scores against average.',
    draw: () => {
      const cx = 300, k = 150 / 20;
      return (
        <>
          <line x1={cx} x2={cx} y1={84} y2={328} style={{ stroke: 'var(--chart-axis)' }} strokeWidth={1} />
          {DIVERGING.map((r, i) => {
            const y = 94 + i * 38, len = Math.abs(r.v) * k, neg = r.v < 0;
            const label = `${neg ? '−' : '+'}${fmt(Math.abs(r.v), r.v % 1 === 0 ? 0 : 1)}%`;
            return (
              <g key={r.name}>
                <text x={24} y={y + 10} dominantBaseline="middle" style={{ ...fill('var(--chart-ink-2)'), fontSize: 12 }}>{r.name}</text>
                <path d={neg ? leftBar(cx - len, y, len, 20) : rightBar(cx, y, len, 20)} className={`dv-a ${neg ? 'dv-gxr' : 'dv-gx'}`} style={{ fill: neg ? 'var(--div-better)' : 'var(--div-worse)', ...d(i * 80) }} />
                <text x={neg ? cx - len - 6 : cx + len + 6} y={y + 10} textAnchor={neg ? 'end' : 'start'} dominantBaseline="middle" className="dv-a dv-fade dv-t11" style={{ ...fill('var(--chart-ink-2)'), ...d(5 * 80 + 800) }}>{label}</text>
              </g>
            );
          })}
          <text x={cx - 10} y={346} textAnchor="end" dominantBaseline="hanging" className="dv-t11" style={fill('var(--chart-ink-3)')}>← better</text>
          <text x={cx + 10} y={346} dominantBaseline="hanging" className="dv-t11" style={fill('var(--chart-ink-3)')}>worse →</text>
        </>
      );
    },
  },
];

export function DvStructures() {
  return (
    <div className="tile-grid dv-two" style={{ gridTemplateColumns: '1fr 1fr' }}>
      {STRUCTURES.map((s) => (
        <div key={s.name} className="tile dv-tile dv-struct">
          <b className="dv-struct-name">{s.name}</b>
          <p className="dv-struct-rule">{s.rule}</p>
          <Chart className="dv-struct-card">
            {(on) => <CardSvg w={520} h={400} r={12} title={s.title} unit={s.unit}>{s.draw(on)}</CardSvg>}
          </Chart>
          <p className="dv-used">{s.used}</p>
        </div>
      ))}
    </div>
  );
}

/* ================= Examples ================= */
function Chip({ better, children, delay }: { better: boolean; children: React.ReactNode; delay: number }) {
  return <span className={`dv-chipx ${better ? 'better' : 'worse'} dv-a dv-chip`} style={d(delay)}>{children}</span>;
}

function ExCard({ w, h, title, sub, children, wide, label }: { w: number; h: number; title: string; sub: string; children: (on: boolean) => React.ReactNode; wide?: boolean; label?: string }) {
  return (
    <Chart className={`dv-ex ${wide ? 'dv-ex-wide' : ''}`} style={{ aspectRatio: `${w} / ${h}` }}>
      {(on) => (
        <CardSvg w={w} h={h} r={16} title={title} unit={sub} titleSize={19} unitSize={14} pad={28} unitY={54} bg="var(--dv-card)" label={label}>
          {children(on)}
        </CardSvg>
      )}
    </Chart>
  );
}

function pieSlice(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => `${cx + r * Math.sin(a)},${cy - r * Math.cos(a)}`;
  return `M${cx},${cy}L${p(a0)}A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}Z`;
}

export function DvExamples() {
  const maskId = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <div className="tile-grid dv-examples">
      {/* 1. Metric */}
      <ExCard w={560} h={420} title="Electricity" sub="MWh · FY 2025–26">
        {(on) => {
          const x = (i: number) => 60 + i * (472 / 12) + (472 / 12 - 24) / 2;
          const y = (v: number) => 350 - (v / 1200) * 180;
          return (
            <>
              <foreignObject x={28} y={78} width={504} height={56}>
                <div className="dv-metric"><span className="dv-big"><Count to={11620} on={on} /></span><span className="dv-unit">MWh</span><Chip better delay={11 * 35 + 900}>↓ 4.8% vs last year</Chip></div>
              </foreignObject>
              <YAxis ticks={[0, 600, 1200]} max={1200} x0={60} x1={532} y0={170} y1={350} />
              {MONTHLY.map((v, i) => <path key={i} d={topBar(x(i), y(v), 24, 350 - y(v))} className="dv-a dv-gy" style={{ fill: 'var(--chart-ink)', ...d(i * 35) }} />)}
              <MonthLabels xs={MONTHLY.map((_, i) => x(i) + 12)} y={362} />
            </>
          );
        }}
      </ExCard>

      {/* 2. Pie */}
      <ExCard w={560} h={420} title="Energy by source" sub="Share of 41,800 GJ · FY 2025–26" label="Energy by source: Grid electricity 58%, Solar 24%, Diesel 12%, Other 6%">
        {(on) => {
          let a = 0;
          return (
            <>
              <mask id={`m${maskId}`}>
                {/* The mask circle starts at 12 o'clock (rotated group) and its stroke sweeps clockwise. */}
                <g transform="rotate(-90 150 250)">
                  <circle cx={150} cy={250} r={61} fill="none" stroke="#fff" strokeWidth={122} pathLength={1} className="dv-a dv-sweep" />
                </g>
              </mask>
              <g mask={`url(#m${maskId})`}>
                {PIE.map((s) => {
                  const a0 = a, a1 = a + (s.pct / 100) * Math.PI * 2;
                  a = a1;
                  return <path key={s.name} d={pieSlice(150, 250, 120, a0, a1)} style={{ fill: s.color, stroke: 'var(--dv-card)' }} strokeWidth={2} strokeLinejoin="round" />;
                })}
              </g>
              {PIE.map((s, i) => {
                const y = 170 + i * 44;
                return (
                  <g key={s.name} className="dv-a dv-fade" style={d(1100 + i * 60)}>
                    <rect x={320} y={y - 5} width={10} height={10} rx={2} style={fill(s.color)} />
                    <text x={340} y={y} dominantBaseline="middle" style={{ ...fill('var(--chart-ink-text)'), fontSize: 14 }}>{s.name}</text>
                    <text x={532} y={y} textAnchor="end" dominantBaseline="middle" className="dv-med dv-num" style={{ ...fill('var(--chart-ink-text)'), fontSize: 14 }}><Count to={s.pct} on={on} delay={1100 + i * 60} />%</text>
                    <line x1={320} x2={532} y1={y + 22.5} y2={y + 22.5} style={{ stroke: 'var(--chart-card-line)' }} strokeWidth={1} />
                  </g>
                );
              })}
              <text x={320} y={362} className="dv-a dv-fade" style={{ ...fill('var(--chart-ink-3)'), fontSize: 12, ...d(1400) }}>Up to four slices. Past that, use bars.</text>
            </>
          );
        }}
      </ExCard>

      {/* 3. Scopes */}
      <ExCard w={1128} h={300} title="Scopes" sub="Scope 3 is 46% of the footprint" wide>
        {(on) => (
          <>
            <SegRow x={28} y={104} w={1072} h={32} r={6} gap={4} values={SCOPE_ROWS.map((s) => s.t)} colors={['var(--scope-1)', 'var(--scope-2)', 'var(--scope-3)']} />
            <ScopeText on={on} x={28} w={1072} gap={4} y={164} size={[14, 17, 15, 11]} />
          </>
        )}
      </ExCard>

      {/* 4. Emissions by category */}
      <ExCard w={560} h={440} title="Emissions by category" sub="FY 2025–26">
        {(on) => (
          <>
            {CATEGORY_ROWS.map((r, i) => {
              const y = 100 + i * 64;
              return (
                <g key={r.name}>
                  <text x={28} y={y} dominantBaseline="hanging" style={{ ...fill('var(--chart-ink-text)'), fontSize: 15 }}>{r.name}</text>
                  <text x={532} y={y} textAnchor="end" dominantBaseline="hanging" className="dv-med dv-num" style={{ ...fill('var(--chart-ink-text)'), fontSize: 15 }}><Count to={r.pct} dec={1} on={on} delay={i * 80} />%</text>
                  <path d={rightBar(28, y + 26, (r.pct / 37.1) * 504, 10, 5)} className="dv-a dv-gx" style={{ fill: r.color, ...d(i * 80) }} />
                </g>
              );
            })}
          </>
        )}
      </ExCard>

      {/* 5. Highest emitting sites */}
      <ExCard w={560} h={440} title="Highest emitting sites" sub="tCO2e · FY 2025–26">
        {(on) => (
          <>
            {SITE_ROWS.map((r, i) => {
              const y = 100 + i * 64;
              return (
                <g key={r.name}>
                  <text x={28} y={y} dominantBaseline="hanging" style={{ ...fill('var(--chart-ink-text)'), fontSize: 15 }}>{r.name}</text>
                  <text x={532} y={y} textAnchor="end" dominantBaseline="hanging" className="dv-num" style={{ ...fill('var(--chart-ink-2)'), fontSize: 15 }}><Count to={r.v} on={on} delay={i * 80} /></text>
                  <rect x={28} y={y + 26} width={504} height={10} rx={5} style={fill('var(--chart-track)')} />
                  <rect x={28} y={y + 26} width={(r.v / 3120) * 504} height={10} rx={5} className="dv-a dv-gx" style={{ fill: 'var(--chart-ink)', ...d(i * 80) }} />
                </g>
              );
            })}
          </>
        )}
      </ExCard>

      {/* 6. Progress to target */}
      <ExCard w={560} h={440} title="Progress to target" sub="tCO2e · 50% cut by FY 2029–30">
        {() => {
          const x = (i: number) => 72 + i * 46;
          const y = (v: number) => 334 - ((v - 6000) / 9000) * 230;
          const pts = PROGRESS_ACTUAL.map((v, i) => `${x(i)},${y(v)}`).join(' ');
          const line = 400 + 1200;
          return (
            <>
              <foreignObject x={300} y={24} width={232} height={30}>
                <div className="dv-chip-right"><Chip better delay={line + 1300}>↓ 2% below pathway</Chip></div>
              </foreignObject>
              <YAxis ticks={[6000, 9000, 12000, 15000]} min={6000} max={15000} x0={72} x1={532} y0={104} y1={334} zero={false} />
              {Array.from({ length: 11 }, (_, i) => <text key={i} x={x(i)} y={346} textAnchor="middle" dominantBaseline="hanging" className="dv-t11" style={fill('var(--chart-ink-3)')}>FY{20 + i}</text>)}
              <line x1={x(0)} y1={y(14200)} x2={x(10)} y2={y(7100)} style={{ stroke: 'var(--chart-ink-text)' }} strokeWidth={1.5} strokeDasharray="5 4" className="dv-a dv-ref" />
              <polyline points={pts} fill="none" style={{ stroke: 'var(--chart-ink)' }} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" pathLength={1} className="dv-a dv-draw" />
              <circle cx={x(6)} cy={y(9920)} r={5} style={{ fill: 'var(--chart-ink)', stroke: 'var(--dv-card)' }} strokeWidth={2} className="dv-a dv-pop" />
              <text x={x(6)} y={y(9920) - 12} textAnchor="middle" className="dv-a dv-fade dv-med dv-num" style={{ ...fill('var(--chart-ink-text)'), fontSize: 12, ...d(line + 300) }}>9,920</text>
              <g className="dv-a dv-fade" style={d(line + 700)}>
                <circle cx={x(10)} cy={y(7100)} r={4} style={{ fill: 'var(--dv-card)', stroke: 'var(--chart-ink-text)' }} strokeWidth={1.5} />
                <text x={x(10) + 4} y={y(7100) + 10} textAnchor="end" dominantBaseline="hanging" className="dv-med" style={{ ...fill('var(--chart-ink-text)'), fontSize: 11.5 }}>Target 7,100</text>
              </g>
              <g className="dv-a dv-fade" style={d(line + 900)}>
                <line x1={28} x2={46} y1={398} y2={398} style={{ stroke: 'var(--chart-ink)' }} strokeWidth={2.5} strokeLinecap="round" />
                <text x={52} y={398} dominantBaseline="middle" style={{ ...fill('var(--chart-ink-2)'), fontSize: 12 }}>Actual</text>
                <line x1={112} x2={130} y1={398} y2={398} style={{ stroke: 'var(--chart-ink-text)' }} strokeWidth={1.5} strokeDasharray="5 4" />
                <text x={136} y={398} dominantBaseline="middle" style={{ ...fill('var(--chart-ink-2)'), fontSize: 12 }}>Pathway</text>
              </g>
            </>
          );
        }}
      </ExCard>

      {/* 7. Heat map */}
      <ExCard w={560} h={440} title="Electricity by site" sub="MWh by month · FY 2025–26">
        {() => <Heat x0={130} y0={100} w={(402 - 33) / 12} h={44} gx={3} gy={4} labelX={28} labelSize={12.5} monthsY={346} legendY={392} legendX={196} />}
      </ExCard>
    </div>
  );
}

/* ================= What goes where ================= */
export function DvWhere() {
  return (
    <div className="tile-grid dv-one">
      <div className="tile dv-tile dv-table-tile dv-scroll">
        <div className="dv-where">
          <div className="dv-where-row dv-jobs-head"><span>Where</span><span>Chart</span><span>Structure</span><span>Colours</span></div>
          {WHERE_ROWS.map((r) => (
            <div key={r.chart} className={`dv-where-row ${r.group ? 'dv-group' : ''}`}>
              <b>{r.group ?? ''}</b>
              <span>{r.chart}</span>
              <span className="dv-where-struct">{r.structure}</span>
              <span className="dv-where-col">
                <span className="dv-where-sw">{r.swatches.map((c, i) => <i key={i} style={{ background: c }} />)}</span>
                {r.colours}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= Interaction ================= */
export function DvInteraction() {
  const ix0 = 48, ix1 = 496, iy0 = 80, iy1 = 236;
  const ix = (i: number) => ix0 + i * ((ix1 - ix0) / 11);
  const iy = (v: number) => iy1 - ((v - 700) / 500) * (iy1 - iy0);
  const line = 400 + 1200;
  const bx = (i: number) => 24 + i * (472 / 12) + (472 / 12 - 24) / 2;
  const build = 11 * 35 + 3 * 120 + 500;
  return (
    <div className="tile-grid dv-two" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <div className="tile dv-tile dv-int">
        <div className="dv-int-head"><b>Hover and focus</b><p>A crosshair and one tooltip with every series, the total and the change. The hit area is the whole column, not the thin mark. Keyboard: arrow keys move between points.</p></div>
        <Chart className="dv-int-card">
          {() => (
            <CardSvg w={520} h={276} r={12} title="Electricity intensity" unit="kWh per tonne produced" label="Electricity intensity with the December point focused: 1,080 kWh per tonne, 130 over target">
              <YAxis ticks={[700, 950, 1200]} min={700} max={1200} x0={ix0} x1={ix1} y0={iy0} y1={iy1} zero={false} />
              <g className="dv-a dv-ref">
                <line x1={ix0} x2={ix1} y1={iy(950)} y2={iy(950)} style={{ stroke: 'var(--chart-ink-text)' }} strokeWidth={1.5} strokeDasharray="5 4" />
                <text x={ix1} y={iy(950) - 6} textAnchor="end" style={{ ...fill('var(--chart-ink-2)'), fontSize: 11 }}>Target 950</text>
              </g>
              <polyline points={MONTHLY.map((v, i) => `${ix(i)},${iy(v)}`).join(' ')} fill="none" style={{ stroke: 'var(--chart-ink)' }} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" pathLength={1} className="dv-a dv-draw" />
              <line x1={ix(8)} x2={ix(8)} y1={iy0 - 6} y2={iy1} style={{ stroke: 'var(--chart-ink-2)', ...d(line + 50) }} strokeWidth={1} className="dv-a dv-ref" />
              <circle cx={ix(8)} cy={iy(1080)} r={5} style={{ fill: 'var(--chart-ink)', stroke: 'var(--dv-card-in)', ...d(line + 200) }} strokeWidth={2} className="dv-a dv-pop" />
              <g className="dv-a dv-tip" style={d(line + 350)}>
                <rect x={ix(8) - 162} y={60} width={150} height={74} rx={8} className="dv-tooltip" style={fill('var(--chart-ink-text)')} />
                <text x={ix(8) - 150} y={74} dominantBaseline="hanging" className="dv-med" style={{ ...fill('var(--dv-card-in)'), fontSize: 12 }}>December 2025</text>
                <text x={ix(8) - 150} y={94} dominantBaseline="hanging" className="dv-med dv-num" style={{ ...fill('var(--dv-card-in)'), fontSize: 15 }}>1,080 kWh/t</text>
                <text x={ix(8) - 150} y={116} dominantBaseline="hanging" style={{ ...fill('var(--dv-card-in)'), fontSize: 11.5, opacity: 0.8 }}>↑ 130 over target</text>
              </g>
              <MonthLabels xs={MONTHLY.map((_, i) => ix(i))} y={246} initials bold={8} />
            </CardSvg>
          )}
        </Chart>
      </div>
      <div className="tile dv-tile dv-int">
        <div className="dv-int-head"><b>Legend</b><p>Click a legend item to focus on it: the others fade to grey and the axis keeps its scale. Click again to bring everything back. Colours never move.</p></div>
        <Chart className="dv-int-card">
          {() => (
            <CardSvg w={520} h={276} r={12} title="Emissions by source" label="Emissions by source with Fuel focused: the other sources fade to grey">
              <foreignObject x={24} y={44} width={472} height={20}>
                <div className="dv-legend dv-int-legend" style={{ fontSize: 11.5, gap: 18 }}>
                  {['Electricity', 'Fuel', 'Travel', 'Waste'].map((n, k) => (
                    <span key={n} className={k === 1 ? 'sel' : 'dv-a dv-dim'} style={k === 1 ? undefined : d(build + 600)}>
                      <i style={{ background: `var(--cat-${k + 1})` }}>{k !== 1 && <i className="dv-a dv-togrey" style={{ background: 'var(--chart-context)', ...d(build + 600) }} />}</i>{n}
                    </span>
                  ))}
                </div>
              </foreignObject>
              <line x1={24} x2={496} y1={236.5} y2={236.5} style={{ stroke: 'var(--chart-axis)' }} strokeWidth={1} />
              <Stacks x={bx} w={24} y1={236} scale={(v) => (v / 1200) * 150} grey />
              <MonthLabels xs={MONTHLY.map((_, i) => bx(i) + 12)} y={246} initials />
            </CardSvg>
          )}
        </Chart>
      </div>
    </div>
  );
}

/* ================= Files and tokens ================= */
export function DvFiles() {
  const [copied, setCopied] = useState(false);
  const copyLink = () => {
    const url = `${window.location.origin}/data-visualisation.md`;
    try { navigator.clipboard.writeText(url).catch(() => { /* clipboard blocked */ }); } catch { /* no clipboard */ }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };
  const tiles: { title: string; text: string; btn: React.ReactNode }[] = [
    { title: 'Chart tokens', text: 'CSS variables and JSON, light and dark', btn: <a className="dv-btn" href="/files/dataviz/breathe-chart-tokens.css" download="breathe-chart-tokens.css">↓ Download</a> },
    { title: 'Recharts theme', text: 'Colours, marks, tooltip and legend, as one file', btn: <a className="dv-btn" href="/files/dataviz/breathe-recharts-theme.ts" download="breathe-recharts-theme.ts">↓ Download</a> },
    { title: 'Slides and Excel', text: 'Chart colour theme for decks and workbooks', btn: <span className="dv-btn off" aria-disabled="true">Coming soon</span> },
    { title: 'For AI', text: 'data-visualisation.md, the rules as plain text', btn: <button type="button" className="dv-btn" onClick={copyLink}>{copied ? 'Copied' : 'Copy link'}</button> },
  ];
  return (
    <div className="tile-grid dv-files" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
      {tiles.map((t) => (
        <div key={t.title} className="tile dv-tile dv-file"><b>{t.title}</b><p>{t.text}</p>{t.btn}</div>
      ))}
    </div>
  );
}

/* ================= Light | Dark switch ================= */
export function ThemeSwitch() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  useEffect(() => {
    const html = document.documentElement;
    if (mode === 'dark') html.setAttribute('data-theme', 'dark');
    else html.removeAttribute('data-theme');
  }, [mode]);
  useEffect(() => {
    // Leaving the page always returns the site to light: on client navigation (cleanup), on pagehide, and after back/forward cache.
    const clear = () => document.documentElement.removeAttribute('data-theme');
    const show = (e: PageTransitionEvent) => { if (e.persisted) { clear(); setMode('light'); } };
    window.addEventListener('pagehide', clear);
    window.addEventListener('pageshow', show);
    return () => { window.removeEventListener('pagehide', clear); window.removeEventListener('pageshow', show); clear(); };
  }, []);
  const choose = (m: 'light' | 'dark') => {
    if (m === mode) return;
    const html = document.documentElement;
    html.classList.add('dv-theme-anim');
    setMode(m);
    window.setTimeout(() => html.classList.remove('dv-theme-anim'), 400);
  };
  return (
    <div className="dv-switch" role="group" aria-label="Colour mode">
      {(['light', 'dark'] as const).map((m) => (
        <button key={m} type="button" className={m === mode ? 'on' : ''} aria-pressed={m === mode} onClick={() => choose(m)}>{m === 'light' ? 'Light' : 'Dark'}</button>
      ))}
    </div>
  );
}
