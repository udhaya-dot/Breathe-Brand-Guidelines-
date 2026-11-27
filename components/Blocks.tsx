'use client';
import { useState } from 'react';
import type { Block } from '@/lib/types';
import { COLORS, EASE, SITE } from '@/lib/brand';
import { contrast, grade, hexToRgb, isDark } from '@/lib/contrast';
import Mosaic from './Mosaic';
import Mark, { Lockup, Wordmark } from './Mark';

const TONES: Record<string, string> = {
  mint: COLORS.mint.hex, sky: COLORS.ice.hex, ice: COLORS.ice.hex, night: COLORS.night.hex, mist: COLORS.mist.hex, paper: COLORS.paper.hex, fog: '#EAEAE7',
};

function copy(text: string) {
  try { navigator.clipboard.writeText(text); } catch { /* clipboard blocked */ }
}

function useFlash(): [string | null, (k: string) => void] {
  const [k, set] = useState<string | null>(null);
  return [k, (v) => { set(v); setTimeout(() => set((c) => (c === v ? null : c)), 1200); }];
}

export default function BlockView({ b, sid }: { b: Block; sid: string }) {
  switch (b.type) {
    case 'lead':
      return null; // rendered by the section header
    case 'numbered':
      return (
        <div className="numbered">
          {b.items.map((it, i) => (
            <div className="num-row" key={i}>
              <div className="num-n">{String(i + 1).padStart(2, '0')}</div>
              <div><div className="num-title">{it.title}</div><p className="num-text" style={{ margin: '6px 0 0' }}>{it.text}</p></div>
            </div>
          ))}
        </div>
      );
    case 'list':
      return (
        <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--ink-2)', fontSize: 15, lineHeight: 1.5, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {b.items.map((i) => <li key={i}>{i}</li>)}
        </ul>
      );
    case 'table':
      return (
        <div className="tbl-wrap"><table className="tbl">
          <thead><tr>{b.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table></div>
      );
    case 'dodont':
      return (
        <div className="dodont tile-grid">
          {b.groups.flatMap((g) => [
            <div className="dd tile" key={g.label + 'd'}><div className="dd-label"><span className="dd-bar" />{g.label}: do</div><div className="dd-text">{g.do}</div></div>,
            <div className="dd dont tile" key={g.label + 'n'}><div className="dd-label">{g.label}: don’t</div><div className="dd-text">{g.dont}</div></div>,
          ])}
        </div>
      );
    case 'slots': {
      const cols = b.layout === 'wide' ? 1 : b.layout === 'grid' ? Math.min(b.items.length, 3) : 3;
      return (
        <>
          <div className={`bento cols-${cols}`}>
            {b.items.map((it, i) => {
              const bg = TONES[it.tone ?? 'mist'];
              return (
                <div key={i} className="slot" style={{ background: bg, aspectRatio: it.ratio ?? '4/3', gridColumn: it.span ? `span ${it.span}` : undefined, color: isDark(bg) ? '#fff' : 'var(--ink)' }}>
                  {it.src ? <img src={it.src} alt={it.label} /> : (
                    <div className="slot-ph" style={{ opacity: 0.35 }}>
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="m4 18 5-5 4 4 3-3 4 4" /></svg>
                    </div>
                  )}
                  <span className="slot-label">{it.label}</span>
                </div>
              );
            })}
          </div>
          {b.note && <p className="note" style={{ margin: 0 }}>{b.note}</p>}
        </>
      );
    }
    case 'swatches':
      return <Swatches groups={b.groups} />;
    case 'proportion':
      return (
        <div className="bento cols-1">
          <div className="surface" style={{ padding: 24 }}>
            <div style={{ display: 'flex', height: 180, borderRadius: 6, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.06)' }}>
              {b.parts.map((p) => (
                <div key={p.name} style={{ flex: p.pct, background: p.hex, color: isDark(p.hex) ? '#fff' : 'var(--ink)', padding: 12, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', fontSize: 12.5, minWidth: 0 }}>
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</span>
                  <span className="mono" style={{ opacity: 0.7 }}>{p.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case 'pairs':
      return (
        <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {b.pairs.map((p) => {
            const r = contrast(p.bg, p.fg);
            return (
              <div key={p.bg + p.fg} className="tile" style={{ background: p.bg, color: p.fg, aspectRatio: '4/3', padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.06)' }}>
                <div style={{ fontSize: 56, fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1 }}>Aa</div>
                <div style={{ fontSize: 12.5, display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <span>{p.fgName} on {p.bgName}</span>
                  <span className="mono">{r.toFixed(1)}:1 {grade(r)}</span>
                </div>
              </div>
            );
          })}
        </div>
      );
    case 'misuse-pairs':
      return (
        <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {b.pairs.map((p) => (
            <div key={p.bg + p.fg} className="tile" style={{ background: p.bg, color: p.fg, aspectRatio: '4/3', padding: 20, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.06)' }}>
              <div style={{ fontSize: 56, fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1 }}>Aa</div>
              <svg style={{ position: 'absolute', inset: 0 }} width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100"><line x1="0" y1="100" x2="100" y2="0" stroke="#1B1B1B" strokeOpacity=".35" strokeWidth=".4" vectorEffect="non-scaling-stroke" /></svg>
              <div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>{p.fgName} on {p.bgName}</div>
            </div>
          ))}
        </div>
      );
    case 'specimens':
      return (
        <div className="bento cols-2">
          {b.fonts.map((f) => (
            <div key={f.name} className="surface" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 28, minHeight: 460 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--ink-3)' }}><span>{f.role}</span><span>{f.source}</span></div>
              <div style={{ fontFamily: f.css, fontWeight: 300, fontSize: 120, lineHeight: 0.9, letterSpacing: '-0.04em' }}>Aa</div>
              <div style={{ fontFamily: f.css, fontWeight: 300, fontSize: 26, letterSpacing: '-0.02em' }}>{f.name}</div>
              <div style={{ fontFamily: f.css, fontWeight: 300, fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.5, wordBreak: 'break-all' }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 tCO₂e %</div>
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${f.weights.length}, 1fr)`, gap: 8, marginTop: 'auto' }}>
                {f.weights.map((w) => (
                  <div key={w.value} style={{ background: 'var(--canvas)', borderRadius: 6, padding: '14px 12px' }}>
                    <div style={{ fontFamily: f.css, fontWeight: w.value, fontSize: 28, letterSpacing: '-0.03em' }}>Ag</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 6 }}>{w.label} {w.value}</div>
                  </div>
                ))}
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.45 }}>{f.use}</p>
            </div>
          ))}
        </div>
      );
    case 'type-tester':
      return <TypeTester sample={b.sample} />;
    case 'hierarchy':
      return (
        <div className="surface">
          {b.rows.map((r, i) => (
            <div key={r.role} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 24, padding: '24px 28px', borderTop: i ? '1px solid var(--line)' : 0, alignItems: 'baseline' }}>
              <div style={{ fontSize: 12.5, color: 'var(--ink-3)', lineHeight: 1.5 }}>
                <div style={{ color: 'var(--ink)' }}>{r.role}</div>
                <div className="mono">{r.font === 'sans' ? 'Geist' : 'Geist Mono'} {r.weight}</div>
                <div className="mono">{r.size}/{Math.round(r.size * r.lineHeight)} {r.tracking}</div>
              </div>
              <div style={{ fontFamily: r.font === 'sans' ? 'var(--font-sans)' : 'var(--font-mono)', fontSize: `min(${r.size}px, ${(r.size / 14).toFixed(2)}vw + 8px)`, lineHeight: r.lineHeight, letterSpacing: r.tracking, fontWeight: r.weight, overflowWrap: 'anywhere' }}>{r.sample}</div>
            </div>
          ))}
        </div>
      );
    case 'logo-tiles':
      return <LogoTiles />;
    case 'logo-on-colors':
      return (
        <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {b.pairs.map((p) => (
            <div key={p.name} className="tile" style={{ background: p.bg, aspectRatio: '4/3', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.06)' }}>
              <Lockup color={p.fg} size={18} />
              <span style={{ position: 'absolute', left: 16, bottom: 12, fontSize: 12.5, color: p.fg, opacity: 0.7 }}>{p.name}</span>
            </div>
          ))}
        </div>
      );
    case 'logo-misuse':
      return (
        <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {b.items.map((m, i) => {
            const t: React.CSSProperties[] = [
              { transform: 'scaleX(1.5)' }, { color: COLORS.leaf.hex }, { filter: 'drop-shadow(0 4px 6px rgba(0,0,0,.45))' }, { transform: 'rotate(-14deg)' }, {}, { fontFamily: 'Georgia, serif' },
            ];
            return (
              <div key={m} className="tile surface" style={{ aspectRatio: '4/3', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: i === 4 ? undefined : '#fff' }}>
                {i === 4 && <div style={{ position: 'absolute', inset: 0 }}><Mosaic tone="mixed" seed="busy" cols={12} rows={9} cluster={false} /></div>}
                <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 8, ...t[i], color: undefined, fontFamily: undefined }}>
                  {i === 5 ? (
                    <><Mark size={22} /><span style={{ fontSize: 19, letterSpacing: '0.02em', color: COLORS.ink.hex, fontFamily: 'Georgia, serif' }}>BREATHE ESG</span></>
                  ) : <Lockup size={14} color={(t[i].color as string) ?? COLORS.ink.hex} />}
                </span>
                <svg style={{ position: 'absolute', inset: 0 }} width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100"><line x1="0" y1="100" x2="100" y2="0" stroke="#C0392B" strokeOpacity=".55" strokeWidth=".5" vectorEffect="non-scaling-stroke" /></svg>
                <span style={{ position: 'absolute', left: 16, bottom: 12, fontSize: 12.5, color: 'var(--ink-3)', background: i === 4 ? 'rgba(255,255,255,.85)' : undefined, padding: i === 4 ? '2px 6px' : 0, borderRadius: 4 }}>{m}</span>
              </div>
            );
          })}
        </div>
      );
    case 'logo-construction':
      return (
        <div className="bento cols-1">
          <div className="surface" style={{ aspectRatio: '16/7', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              <Lockup size={72} color={COLORS.ink.hex} />
              {[0, 1].map((n) => <span key={n} style={{ position: 'absolute', left: -60, right: -60, height: 1, background: 'rgba(0,174,239,.45)', top: n ? `${(69.71 / 88) * 100}%` : `${(15.79 / 88) * 100}%` }} />)}
              <span className="mono" style={{ position: 'absolute', right: -60, top: `calc(${(15.79 / 88) * 100}% - 18px)`, fontSize: 11, color: 'var(--ink-3)' }}>cap height</span>
              <span className="mono" style={{ position: 'absolute', right: -60, top: `calc(${(69.71 / 88) * 100}% + 4px)`, fontSize: 11, color: 'var(--ink-3)' }}>baseline</span>
            </div>
            <span className="slot-label">Mark and wordmark, from the official file</span>
          </div>
        </div>
      );
    case 'clearspace':
      return (
        <div className="bento cols-1">
          <div className="surface" style={{ aspectRatio: '16/7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'relative', padding: 32, outline: '1px dashed rgba(17,17,17,.25)', background: 'repeating-linear-gradient(45deg, rgba(0,174,239,.12) 0 6px, transparent 6px 12px)' }}>
              <div style={{ background: '#fff', padding: 0 }}><Lockup size={40} color={COLORS.ink.hex} /></div>
              {['top', 'bottom', 'left', 'right'].map((s) => (
                <span key={s} className="mono" style={{ position: 'absolute', fontSize: 11, color: 'var(--ink-3)', ...(s === 'top' ? { top: 12, left: '50%', transform: 'translateX(-50%)' } : s === 'bottom' ? { bottom: 12, left: '50%', transform: 'translateX(-50%)' } : s === 'left' ? { left: 10, top: '50%', transform: 'translateY(-50%)' } : { right: 10, top: '50%', transform: 'translateY(-50%)' }) }}>x</span>
              ))}
            </div>
          </div>
        </div>
      );
    case 'mosaic':
      return (
        <div className="bento cols-1">
          <div className="slot" style={{ height: b.height ?? 320, background: b.tone === 'night' ? COLORS.night.hex : '#EEF3F3' }}>
            <div style={{ position: 'absolute', inset: 0 }}><Mosaic tone={b.tone} seed={sid + (b.label ?? '')} cols={36} rows={Math.round(36 * ((b.height ?? 320) / 1128))} /></div>
            {b.tone === 'night' && <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(40% 60% at 50% 60%, rgba(166,232,144,.28), transparent 70%)' }} />}
            {b.label && <span className="slot-label" style={{ color: b.tone === 'night' ? '#fff' : 'var(--ink)' }}>{b.label}</span>}
          </div>
        </div>
      );
    case 'patterns':
      return <Patterns />;
    case 'curve':
      return <Curves curves={b.curves} durations={b.durations} />;
    case 'motion-demos':
      return <MotionDemos />;
    case 'voice':
      return <Voice traits={b.traits} />;
    case 'examples':
      return (
        <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          {b.items.map((e) => (
            <div key={e.text} className="tile" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="surface" style={{ background: 'var(--tile)', aspectRatio: '16/10', padding: 20, display: 'flex', alignItems: 'flex-start' }}>
                <div style={{ fontSize: 'clamp(22px, 2.2vw, 32px)', lineHeight: 1.15, letterSpacing: '-0.03em', fontWeight: 300 }}>{e.text}</div>
              </div>
              <div style={{ fontSize: 13 }}><div>{e.rule}</div><div style={{ color: 'var(--ink-3)' }}>{e.explain}</div></div>
            </div>
          ))}
        </div>
      );
    case 'downloads':
      return <Downloads files={b.files} />;
    case 'prompts':
      return <Prompts items={b.items} />;
    case 'icons':
      return (
        <div className="slot" style={{ background: COLORS.night.hex, color: '#fff', padding: '56px 40px 48px', display: 'block' }}>
          <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(8, 1fr)', gap: 8 }}>
            {b.names.map((n) => (
              <div key={n} className="tile" title={n} style={{ aspectRatio: '1', border: '1px solid rgba(255,255,255,.12)', borderRadius: 'var(--r)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <span style={{ width: 24, height: 24, border: '1.5px dashed rgba(255,255,255,.35)', borderRadius: 6 }} />
                <span className="mono" style={{ fontSize: 10, opacity: 0.55, textAlign: 'center', padding: '0 4px' }}>{n}</span>
              </div>
            ))}
          </div>
          <p style={{ margin: '20px 0 0', fontSize: 12.5, opacity: 0.6 }}>Icon artwork appears here once the approved set is exported from the Breathe UI kit.</p>
        </div>
      );
    case 'icon-sizes':
      return (
        <div className="surface" style={{ padding: '48px 28px', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 48, flexWrap: 'wrap' }}>
          {b.sizes.map((s) => (
            <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={COLORS.ink.hex} strokeWidth={1.5 * (24 / s)} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></svg>
              <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{s}px</span>
            </div>
          ))}
        </div>
      );
    case 'chart-demo':
      return <ChartDemo />;
    case 'stats':
      return (
        <div className="tile-grid" style={{ gridTemplateColumns: `repeat(${b.items.length}, 1fr)` }}>
          {b.items.map((s) => (
            <div key={s.label} className="tile surface" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16, minHeight: 200 }}>
              <div style={{ fontSize: 64, fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.4 }}>{s.label}</div>
              <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 'auto' }}>Source: {s.source}</div>
            </div>
          ))}
        </div>
      );
    case 'naming':
      return (
        <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          {b.items.map((n) => (
            <div key={n.name} className="tile surface" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ fontSize: 34, fontWeight: 300, letterSpacing: '-0.03em' }}>{n.name}</div>
              <div style={{ fontSize: 14.5, color: 'var(--ink-2)', lineHeight: 1.45 }}>{n.what}</div>
              <div style={{ fontSize: 13.5, lineHeight: 1.45 }}><span style={{ color: 'var(--ink-3)' }}>Write: </span>{n.write}</div>
              <div style={{ fontSize: 13.5, lineHeight: 1.45, color: 'var(--ink-3)' }}>Never: <span style={{ textDecoration: 'line-through' }}>{n.never}</span></div>
            </div>
          ))}
        </div>
      );
    case 'slides':
      return <Slides />;
    case 'social':
      return <Social />;
    case 'signature':
      return <Signature />;
    case 'ai-file':
      return <AiFile />;
    case 'grid-demo':
      return <GridDemo />;
  }
}

/* ---------- Interactive blocks ---------- */

function Swatches({ groups }: { groups: Extract<Block, { type: 'swatches' }>['groups'] }) {
  const [mode, setMode] = useState<'HEX' | 'RGB'>('HEX');
  const [flash, setFlash] = useFlash();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="seg">{(['HEX', 'RGB'] as const).map((m) => <button key={m} className={`trans ${mode === m ? 'on' : ''}`} onClick={() => setMode(m)}>{m}</button>)}</div>
      {groups.map((g) => (
        <div key={g.name} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="group-label">{g.name}</div>
          <div className="tile-grid" style={{ gridTemplateColumns: `repeat(${Math.min(g.colors.length, 3)}, 1fr)` }}>
            {g.colors.map((c) => {
              const v = mode === 'HEX' ? c.hex : hexToRgb(c.hex).join(', ');
              const dark = isDark(c.hex);
              return (
                <button key={c.name} className={`swatch tile ${flash === c.name ? 'did' : ''}`} style={{ background: c.hex, color: dark ? '#fff' : COLORS.ink.hex }} onClick={() => { copy(v); setFlash(c.name); }} aria-label={`Copy ${c.name} ${v}`}>
                  <span className="copied">Copied</span>
                  <span><span className="swatch-name" style={{ display: 'block' }}>{c.name}</span>{c.role && <span style={{ fontSize: 12.5, opacity: 0.7 }}>{c.role}</span>}</span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {c.note && <span className="swatch-note">{c.note}</span>}
                    <span className="swatch-val mono">{v}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function TypeTester({ sample }: { sample: string }) {
  const [text, setText] = useState(sample);
  const [size, setSize] = useState(72);
  const [font, setFont] = useState<'sans' | 'mono'>('sans');
  return (
    <div className="surface" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 24, minHeight: 420 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <div className="seg" style={{ alignSelf: 'auto' }}>
          <button className={font === 'sans' ? 'on' : ''} onClick={() => setFont('sans')}>Geist</button>
          <button className={font === 'mono' ? 'on' : ''} onClick={() => setFont('mono')}>Geist Mono</button>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--ink-3)', marginLeft: 'auto' }}>
          Size <input type="range" min={16} max={140} value={size} onChange={(e) => setSize(+e.target.value)} style={{ accentColor: COLORS.ink.hex }} /> <span className="mono" style={{ width: 44 }}>{size}px</span>
        </label>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} rows={3}
        style={{ border: 0, outline: 0, resize: 'none', background: 'none', fontFamily: font === 'sans' ? 'var(--font-sans)' : 'var(--font-mono)', fontWeight: 300, fontSize: size, lineHeight: 1.05, letterSpacing: font === 'sans' ? '-0.03em' : '-0.03em', flex: 1 }} />
    </div>
  );
}

function LogoTiles() {
  type Mode = 'Colour' | 'Black' | 'White';
  const [mode, setMode] = useState<Record<string, Mode>>({});
  const base = '/files/logo/';
  const tiles = [
    { k: 'primary', label: 'Primary logo', span: 2, file: { Colour: 'breathe-esg-logo.svg', Black: 'breathe-esg-logo-black.svg', White: 'breathe-esg-logo-mono-white.svg' }, render: (c: string, m: Mode) => <Lockup color={c} size={44} mono={m !== 'Colour'} /> },
    { k: 'mark', label: 'Mark', span: 1, file: { Colour: 'breathe-esg-mark.svg', Black: 'breathe-esg-mark-black.svg', White: 'breathe-esg-mark-white.svg' }, render: (c: string, m: Mode) => <Mark size={96} mono={m === 'Colour' ? undefined : c} /> },
    { k: 'word', label: 'Wordmark', span: 1, file: { Colour: 'breathe-esg-wordmark-black.svg', Black: 'breathe-esg-wordmark-black.svg', White: 'breathe-esg-wordmark-white.svg' }, render: (c: string) => <Wordmark color={c} size={30} /> },
  ];
  return (
    <div className="bento" style={{ gridTemplateColumns: '1fr 1fr' }}>
      {tiles.map((t) => {
        const m = mode[t.k] ?? 'Colour';
        const bg = m === 'White' ? COLORS.night.hex : '#fff';
        const fg = m === 'White' ? '#fff' : COLORS.ink.hex;
        return (
          <div key={t.k} className="slot logo-tile" style={{ gridColumn: `span ${t.span}`, background: bg, aspectRatio: t.span === 2 ? '16/6' : '4/3', alignItems: 'center', justifyContent: 'center', transition: 'background-color .25s var(--ease-arrive)' }}>
            <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 3 }} className="seg">
              {(['Colour', 'Black', 'White'] as const).map((v) => <button key={v} className={m === v ? 'on' : ''} onClick={() => setMode({ ...mode, [t.k]: v })}>{v}</button>)}
            </div>
            {t.render(fg, m)}
            <span className="slot-label" style={{ color: fg }}>{t.label}</span>
            <a className="btn-pill light dl-pill" href={base + t.file[m]} download>Download SVG</a>
          </div>
        );
      })}
    </div>
  );
}

function Patterns() {
  const stripes = (tone: 'mint' | 'sky' | 'night', seed: string) => (
    <div className="slot" style={{ aspectRatio: '4/3', background: tone === 'night' ? COLORS.night.hex : '#fff' }}>
      <div style={{ position: 'absolute', inset: 0 }}><Mosaic tone={tone} seed={seed} cols={16} rows={12} gap={0.12} /></div>
    </div>
  );
  return <div className="bento">{stripes('mint', 'p1')}{stripes('sky', 'p2')}{stripes('night', 'p3')}</div>;
}

function Curves({ curves, durations }: Omit<Extract<Block, { type: 'curve' }>, 'type'>) {
  const [flash, setFlash] = useFlash();
  const pts = (v: string) => v.replace('cubic-bezier', '').match(/-?\d*\.?\d+/g)!.map(Number);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="bento cols-2">
        {curves.map((c) => {
          const [x1, y1, x2, y2] = pts(c.value);
          const P = (x: number, y: number) => `${20 + x * 260},${280 - y * 260}`;
          return (
            <div key={c.name} className="surface" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 21, letterSpacing: '-0.03em' }}>{c.name}</span>
                <span style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>{c.use}</span>
              </div>
              <svg viewBox="0 0 300 300" style={{ width: '100%', maxHeight: 280 }}>
                <rect x="20" y="20" width="260" height="260" fill="none" stroke="rgba(17,17,17,.08)" />
                <line x1={20} y1={280} x2={20 + x1 * 260} y2={280 - y1 * 260} stroke="rgba(17,17,17,.25)" strokeDasharray="3 3" />
                <line x1={280} y1={20} x2={20 + x2 * 260} y2={280 - y2 * 260} stroke="rgba(17,17,17,.25)" strokeDasharray="3 3" />
                <path d={`M${P(0, 0)} C${P(x1, y1)} ${P(x2, y2)} ${P(1, 1)}`} fill="none" stroke={COLORS.ink.hex} strokeWidth="2" />
                <circle cx={20 + x1 * 260} cy={280 - y1 * 260} r="4" fill={COLORS.leaf.hex} stroke={COLORS.ink.hex} />
                <circle cx={20 + x2 * 260} cy={280 - y2 * 260} r="4" fill={COLORS.leaf.hex} stroke={COLORS.ink.hex} />
              </svg>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[['CSS', c.value], ['Figma', c.value.replace('cubic-bezier', '').replace(/[()\s]/g, '')], ['After Effects', `Out ${Math.round((1 - x2) * 100)}% / In ${Math.round(x1 * 100)}%`]].map(([k, v]) => (
                  <button key={k} className="btn-ghost" style={{ background: 'var(--canvas)' }} onClick={() => { copy(v); setFlash(c.name + k); }}>{flash === c.name + k ? 'Copied' : `Copy for ${k}`}</button>
                ))}
              </div>
              <code className="mono" style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>{c.value}</code>
            </div>
          );
        })}
      </div>
      <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {durations.map((d) => <Duration key={d.name} {...d} />)}
      </div>
    </div>
  );
}

function Duration({ name, ms, use }: { name: string; ms: number; use: string }) {
  const [go, set] = useState(false);
  return (
    <button className="tile surface" style={{ padding: 20, textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 18 }} onMouseEnter={() => set(true)} onMouseLeave={() => set(false)} onClick={() => set(!go)}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ fontSize: 17 }}>{name}</span><span className="mono" style={{ fontSize: 13, color: 'var(--ink-3)' }}>{ms}ms</span></div>
      <div style={{ height: 28, background: 'var(--canvas)', borderRadius: 6, position: 'relative' }}>
        <span style={{ position: 'absolute', top: 4, left: go ? 'calc(100% - 24px)' : 4, width: 20, height: 20, borderRadius: 4, background: COLORS.leaf.hex, transition: `left ${ms}ms ${EASE.arrive}` }} />
      </div>
      <span style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>{use}. Hover to play.</span>
    </button>
  );
}

function MotionDemos() {
  const [k, setK] = useState(0);
  const demos = [
    { name: 'Mosaic build', el: <div style={{ position: 'absolute', inset: 0 }}><Mosaic key={k} tone="mint" seed={'m' + k} cols={14} rows={10} /></div>, bg: '#EEF3F3' },
    { name: 'Tile build', el: <TileBuild key={k} />, bg: '#fff' },
    { name: 'Line reveal', el: <LineDemo key={k} />, bg: COLORS.mint.hex },
    { name: 'INARA steps', el: <InaraSteps key={k} />, bg: COLORS.night.hex },
    { name: 'Curtain', el: <Curtain key={k} />, bg: '#fff' },
    { name: 'Night mosaic', el: <div style={{ position: 'absolute', inset: 0 }}><Mosaic key={k} tone="night" seed={'n' + k} cols={14} rows={10} /></div>, bg: COLORS.night.hex },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <button className="btn-ghost" style={{ alignSelf: 'flex-end' }} onClick={() => setK(k + 1)}>↻ Replay</button>
      <div className="bento">
        {demos.map((d) => (
          <div key={d.name} className="slot" style={{ aspectRatio: '1', background: d.bg, color: d.bg === COLORS.night.hex ? '#fff' : 'var(--ink)' }}>
            {d.el}
            <span className="slot-label">{d.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TileBuild() {
  return (
    <div style={{ position: 'absolute', inset: 24, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, paddingBottom: 28 }}>
      {Array.from({ length: 9 }).map((_, i) => (
        <span key={i} style={{ background: [COLORS.mint.hex, COLORS.ice.hex, COLORS.mist.hex][i % 3], borderRadius: 6, animation: `g-tile-in .6s ${EASE.arrive} backwards`, animationDelay: `${i * 70 + 80}ms` }} />
      ))}
    </div>
  );
}

function LineDemo() {
  return (
    <div style={{ position: 'absolute', inset: 24, fontSize: 'clamp(22px, 2.4vw, 34px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.05, color: COLORS.forest.hex }}>
      {['Every number', 'has a source.'].map((l, i) => (
        <span key={l} className="g-word" style={{ display: 'block' }}><span className="g-word-in" style={{ animation: `g-line-up 1s ${EASE.glide} forwards`, animationDelay: `${i * 90 + 200}ms` }}>{l}</span></span>
      ))}
    </div>
  );
}

function InaraSteps() {
  const steps = ['Collecting activity data', 'Applying emission factors', 'Calculating Scope 1, 2 and 3', 'Finding hotspots'];
  return (
    <div className="mono" style={{ position: 'absolute', inset: 24, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12.5 }}>
      <span style={{ opacity: 0.6, animation: `fade .4s ${EASE.arrive} backwards` }}>INARA</span>
      {steps.map((s, i) => (
        <span key={s} style={{ display: 'flex', gap: 8, alignItems: 'center', animation: `g-tile-content-in .5s ${EASE.arrive} backwards`, animationDelay: `${300 + i * 300}ms` }}>
          <span style={{ color: COLORS.leaf.hex }}>✓</span>{s}
        </span>
      ))}
    </div>
  );
}

function Curtain() {
  return <div style={{ position: 'absolute', inset: 24, bottom: 52, background: COLORS.ice.hex, borderRadius: 'var(--r)', animation: `g-curtain .8s ${EASE.arrive} backwards`, animationDelay: '150ms' }} />;
}

function Voice({ traits }: { traits: Extract<Block, { type: 'voice' }>['traits'] }) {
  const [i, setI] = useState(0);
  const t = traits[i];
  return (
    <div className="surface" style={{ background: 'var(--tile)', padding: '40px 28px 32px' }}>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {traits.map((x, n) => (
          <button key={x.name} onClick={() => setI(n)} className="trans" style={{ fontSize: 'clamp(40px, 6vw, 88px)', fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1, color: n === i ? 'var(--ink)' : 'rgba(17,17,17,.3)' }}>{x.name}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 24, marginTop: 48 }} key={i}>
        <div><div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>Overview</div><p style={{ margin: '8px 0 0', fontSize: 18, lineHeight: 1.35, letterSpacing: '-0.02em', maxWidth: 28 + 'em' }}>{t.summary}</p></div>
        <div><div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>We are</div>{t.are.map((a) => <div key={a} style={{ fontSize: 15, marginTop: 4 }}>{a}</div>)}</div>
        <div><div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>We are not</div>{t.areNot.map((a) => <div key={a} style={{ fontSize: 15, marginTop: 4, color: 'var(--ink-3)' }}>{a}</div>)}</div>
      </div>
    </div>
  );
}

function Downloads({ files }: { files: Extract<Block, { type: 'downloads' }>['files'] }) {
  return (
    <div className="surface">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px 120px', padding: '14px 20px', fontSize: 12.5, color: 'var(--ink-3)', borderBottom: '1px solid var(--line)' }}><span>Name</span><span>Kind</span><span /></div>
      {files.map((f, i) => {
        const ext = f.href?.startsWith('http');
        const row = (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px 120px', alignItems: 'center', padding: '12px 20px', borderTop: i ? '1px solid var(--line)' : 0, fontSize: 14.5 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ width: 32, height: 32, borderRadius: 6, background: 'var(--canvas)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#707070" strokeWidth="1.2"><path d="M2.5 4.5a1 1 0 0 1 1-1h3l1.5 1.5h4.5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z" /></svg>
              </span>
              {f.name}
            </span>
            <span style={{ color: 'var(--ink-3)', fontSize: 13.5 }}>{f.kind}</span>
            <span style={{ textAlign: 'right', color: f.href ? 'var(--ink)' : 'var(--ink-3)', fontSize: 13 }}>{f.href ? (ext ? 'Open ↗' : 'Download ↓') : f.note ?? ''}</span>
          </div>
        );
        return f.href ? <a key={f.name} href={f.href} target={ext ? '_blank' : undefined} rel="noreferrer" className="trans" style={{ display: 'block' }}>{row}</a> : <div key={f.name}>{row}</div>;
      })}
    </div>
  );
}

function Prompts({ items }: { items: Extract<Block, { type: 'prompts' }>['items'] }) {
  const [flash, setFlash] = useFlash();
  return (
    <div className="tile-grid" style={{ gridTemplateColumns: items.length > 2 ? 'repeat(2, 1fr)' : `repeat(${items.length}, 1fr)` }}>
      {items.map((p) => (
        <div key={p.title} className="tile surface" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div><div style={{ fontSize: 19, letterSpacing: '-0.025em' }}>{p.title}</div><div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>{p.when}</div></div>
            <button className="btn-pill" onClick={() => { copy(p.prompt); setFlash(p.title); }}>{flash === p.title ? 'Copied' : 'Copy'}</button>
          </div>
          <p className="mono" style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-2)', background: 'var(--canvas)', borderRadius: 6, padding: 14, whiteSpace: 'pre-wrap' }}>{p.prompt}</p>
        </div>
      ))}
    </div>
  );
}

function AiFile() {
  const [flash, setFlash] = useFlash();
  const url = `${SITE.url}/brand.md`;
  return (
    <div className="slot" style={{ background: COLORS.night.hex, color: '#fff', padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 20, minHeight: 220 }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.5 }}><Mosaic tone="night" seed="aifile" cols={30} rows={7} /></div>
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div className="mono" style={{ fontSize: 12, opacity: 0.6, letterSpacing: '0.04em' }}>BRAND FILE FOR AI</div>
          <div style={{ fontSize: 28, fontWeight: 300, letterSpacing: '-0.03em', marginTop: 8 }}>brand.md</div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn-pill light" onClick={() => { copy(url); setFlash('link'); }}>{flash === 'link' ? 'Copied' : 'Copy link'}</button>
          <button className="btn-pill light" onClick={async () => { try { const t = await (await fetch('/brand.md')).text(); copy(t); setFlash('file'); } catch { /* offline */ } }}>{flash === 'file' ? 'Copied' : 'Copy file'}</button>
          <a className="btn-pill light" href="/brand.md" target="_blank" rel="noreferrer">Open ↗</a>
        </div>
      </div>
      <code className="mono" style={{ position: 'relative', zIndex: 2, fontSize: 13, opacity: 0.75, marginTop: 'auto', overflowWrap: 'anywhere' }}>{url}</code>
    </div>
  );
}

function ChartDemo() {
  const years = ['FY22', 'FY23', 'FY24', 'FY25'];
  const data = [[3.1, 2.2, 21.5], [2.9, 1.9, 20.8], [2.6, 1.5, 19.6], [2.3, 1.1, 18.2]];
  const cols = ['#1E4A2A', '#6CC24A', '#5AAFD6'];
  const max = 30;
  return (
    <div className="surface" style={{ padding: 32 }}>
      <div style={{ fontSize: 30, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.15 }}>Scope 3 is 84% of the footprint</div>
      <div className="mono" style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 6 }}>Emissions by scope, thousand tCO₂e</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6%', height: 280, marginTop: 32, padding: '0 4%', borderBottom: '1px solid var(--line-2)' }}>
        {data.map((d, i) => {
          const total = d.reduce((a, b) => a + b, 0);
          return (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', height: '100%', justifyContent: 'flex-end' }}>
              <div className="mono" style={{ fontSize: 12.5, textAlign: 'center', marginBottom: 6 }}>{total.toFixed(1)}</div>
              {[2, 1, 0].map((s) => <div key={s} style={{ height: `${(d[s] / max) * 100}%`, background: cols[s] }} />)}
            </div>
          );
        })}
        <div style={{ width: 90, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 4, fontSize: 12.5, paddingBottom: 4 }}>
          {['Scope 3', 'Scope 2', 'Scope 1'].map((s, i) => <span key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: cols[2 - i] }} />{s}</span>)}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '6%', padding: '8px 4%', paddingRight: 'calc(4% + 90px)' }}>{years.map((y) => <span key={y} className="mono" style={{ flex: 1, textAlign: 'center', fontSize: 12.5, color: 'var(--ink-3)' }}>{y}</span>)}</div>
      <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 16 }}>Source: illustrative data for this guide</div>
    </div>
  );
}

function Slides() {
  const N = COLORS;
  const S = ({ bg, fg = N.ink.hex, children, name }: { bg: string; fg?: string; children: React.ReactNode; name: string }) => (
    <div className="tile" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ aspectRatio: '16/9', background: bg, color: fg, borderRadius: 'var(--r)', position: 'relative', overflow: 'hidden', padding: '5%', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.06)' }}>{children}</div>
      <span style={{ fontSize: 13 }}>{name}</span>
    </div>
  );
  const h = (s: number): React.CSSProperties => ({ fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.05, fontSize: `clamp(${s * 0.6}px, ${s / 14}vw, ${s}px)` });
  return (
    <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
      <S bg={N.night.hex} fg="#fff" name="1. Cover"><div style={{ position: 'absolute', inset: 0, opacity: 0.7 }}><Mosaic tone="night" seed="s1" cols={24} rows={14} /></div><div style={{ position: 'relative', ...h(28) }}>Sustainability infrastructure</div><div style={{ position: 'absolute', left: '5%', bottom: '7%' }}><Lockup color="#fff" size={9} /></div></S>
      <S bg={N.mint.hex} fg={N.forest.hex} name="2. Section divider"><div className="mono" style={{ fontSize: 10 }}>02</div><div style={{ ...h(24), marginTop: 6 }}>How it works</div></S>
      <S bg="#fff" name="3. Statement"><div style={{ ...h(24), position: 'absolute', left: '5%', right: '20%', top: '30%' }}>Sustainability should run on connected data.</div></S>
      <S bg="#fff" name="4. Content"><div style={h(18)}>One dataset, many frameworks</div><div className="mono" style={{ fontSize: 9, color: N.stone.hex, marginTop: 12, lineHeight: 1.7 }}>01 Collect once<br />02 Validate with evidence<br />03 Report everywhere</div></S>
      <S bg="#fff" name="5. Data"><div style={h(16)}>Scope 3 is 84% of the footprint</div><div style={{ display: 'flex', alignItems: 'flex-end', gap: '8%', height: '55%', marginTop: '6%' }}>{[0.9, 0.85, 0.78, 0.7].map((v, i) => <div key={i} style={{ flex: 1, height: `${v * 100}%`, display: 'flex', flexDirection: 'column' }}><div style={{ flex: 0.84, background: '#5AAFD6' }} /><div style={{ flex: 0.06, background: '#6CC24A' }} /><div style={{ flex: 0.1, background: '#1E4A2A' }} /></div>)}</div></S>
      <S bg={N.fog.hex} name="6. Quote"><div style={{ ...h(16), maxWidth: '80%' }}>“Every emissions figure is easy to explain.”</div><div className="mono" style={{ fontSize: 9, color: N.stone.hex, position: 'absolute', bottom: '8%' }}>Name, role, company</div></S>
      <S bg="#fff" name="7. Logo wall"><div style={h(14)}>Trusted by 40+ enterprises</div><div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6%', marginTop: '8%' }}>{Array.from({ length: 10 }).map((_, i) => <span key={i} style={{ height: 10, borderRadius: 2, background: '#D9D9D9' }} />)}</div></S>
      <S bg="#EEF3F3" name="8. Closing"><div style={{ position: 'absolute', inset: 0 }}><Mosaic tone="mixed" seed="s8" cols={24} rows={14} /></div><div style={{ position: 'relative', background: '#fff', borderRadius: 6, padding: '4%', width: '60%', ...h(16) }}>Book a demo<div className="mono" style={{ fontSize: 9, color: N.stone.hex, marginTop: 6 }}>breatheesg.com</div></div></S>
    </div>
  );
}

function Social() {
  const N = COLORS;
  const P = ({ bg, fg = N.ink.hex, name, ratio = '4/5', children }: { bg: string; fg?: string; name: string; ratio?: string; children: React.ReactNode }) => (
    <div className="tile" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ aspectRatio: ratio, background: bg, color: fg, borderRadius: 'var(--r)', position: 'relative', overflow: 'hidden', padding: '7%', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.06)' }}>{children}</div>
      <span style={{ fontSize: 13 }}>{name}</span>
    </div>
  );
  const h: React.CSSProperties = { fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.05, fontSize: 'clamp(18px, 2vw, 28px)' };
  const logo = (c: string) => <div style={{ position: 'absolute', left: '7%', bottom: '6%' }}><Lockup color={c} size={8} /></div>;
  return (
    <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
      <P bg={N.mint.hex} fg={N.forest.hex} name="Statement"><div style={h}>Spend less time chasing numbers.</div>{logo(N.forest.hex)}</P>
      <P bg="#fff" name="Stat"><div style={{ fontSize: 'clamp(56px, 7vw, 96px)', fontWeight: 300, letterSpacing: '-0.05em', lineHeight: 1 }}>40+</div><div className="mono" style={{ fontSize: 11, color: N.stone.hex, marginTop: 8 }}>enterprises run sustainability on Breathe ESG</div>{logo(N.ink.hex)}</P>
      <P bg="#EEF3F3" name="Mosaic"><div style={{ position: 'absolute', inset: 0 }}><Mosaic tone="mixed" seed="soc3" cols={12} rows={15} /></div><div style={{ position: 'relative', background: '#fff', borderRadius: 6, padding: '6%', ...h, fontSize: 'clamp(15px, 1.5vw, 20px)' }}>Sustainability should run on connected data.</div></P>
      <P bg={N.fog.hex} name="Product"><div style={{ ...h, fontSize: 'clamp(15px, 1.5vw, 20px)' }}>Every answer shows its evidence.</div><div style={{ position: 'absolute', left: '12%', right: '-6%', bottom: '-4%', height: '58%', background: '#fff', borderRadius: 'var(--r)', boxShadow: '0 10px 30px -12px rgba(0,0,0,.25)' }} /></P>
      <P bg={N.ice.hex} fg={N.depth.hex} name="Quote"><div style={{ width: '42%', aspectRatio: '1', borderRadius: '50%', background: N.sky.hex, opacity: 0.6 }} /><div style={{ ...h, fontSize: 'clamp(14px, 1.4vw, 19px)', marginTop: '8%' }}>“It gave us confidence.”</div><div className="mono" style={{ fontSize: 10, marginTop: 6, opacity: 0.7 }}>Name, role, company</div></P>
      <P bg={N.night.hex} fg="#fff" name="Event"><div style={{ position: 'absolute', inset: 0, opacity: 0.6 }}><Mosaic tone="night" seed="soc6" cols={12} rows={15} /></div><div style={{ position: 'relative' }}><div className="mono" style={{ fontSize: 10, opacity: 0.6 }}>BREATHE ZERO</div><div style={{ ...h, marginTop: 8 }}>The CSO roundtable</div></div>{logo('#fff')}</P>
    </div>
  );
}

function Signature() {
  const [d, setD] = useState({ name: 'Your name', role: 'Your role', phone: '+91 00000 00000' });
  const [flash, setFlash] = useFlash();
  const html = `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;color:#1B1B1B"><tr><td style="font-size:14px;font-weight:600;padding-bottom:2px">${d.name}</td></tr><tr><td style="font-size:12px;color:#6D6D6D;padding-bottom:8px">${d.role}, Breathe ESG</td></tr><tr><td style="font-size:12px;color:#6D6D6D">${d.phone} &nbsp; <a href="https://www.breatheesg.com" style="color:#1B1B1B">breatheesg.com</a></td></tr></table>`;
  return (
    <div className="bento cols-2">
      <div className="surface" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {(['name', 'role', 'phone'] as const).map((k) => (
          <label key={k} style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5, color: 'var(--ink-3)' }}>
            {k[0].toUpperCase() + k.slice(1)}
            <input value={d[k]} onChange={(e) => setD({ ...d, [k]: e.target.value })} style={{ height: 38, borderRadius: 'var(--r)', border: '1px solid var(--line-2)', padding: '0 12px', fontSize: 14, color: 'var(--ink)', outline: 'none' }} />
          </label>
        ))}
      </div>
      <div className="surface" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ flex: 1, border: '1px solid var(--line)', borderRadius: 'var(--r)', padding: 24 }} dangerouslySetInnerHTML={{ __html: html }} />
        <button className="btn-pill" style={{ alignSelf: 'flex-start' }} onClick={() => {
          try {
            const item = new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([`${d.name}\n${d.role}, Breathe ESG\n${d.phone}  breatheesg.com`], { type: 'text/plain' }) });
            navigator.clipboard.write([item]);
          } catch { copy(html); }
          setFlash('sig');
        }}>{flash === 'sig' ? 'Copied' : 'Copy signature'}</button>
      </div>
    </div>
  );
}

function GridDemo() {
  const [f, setF] = useState(0);
  const formats = [
    { name: 'Slide 16:9', ratio: 16 / 9 },
    { name: 'Post 1:1', ratio: 1 },
    { name: 'Post 4:5', ratio: 4 / 5 },
  ];
  const fm = formats[f];
  const W = 1000, H = W / fm.ratio, m = Math.min(W, H) * 0.05, g = m / 2, cw = (W - 2 * m - 11 * g) / 12;
  return (
    <div className="surface" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="seg" style={{ alignSelf: 'flex-start' }}>{formats.map((x, i) => <button key={x.name} className={i === f ? 'on' : ''} onClick={() => setF(i)}>{x.name}</button>)}</div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: fm.ratio >= 1 ? '100%' : 420, background: COLORS.paper.hex, borderRadius: 6, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.08)' }}>
          {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={m + i * (cw + g)} y={m} width={cw} height={H - 2 * m} fill={COLORS.mint.hex} opacity=".55" />)}
          <rect x={m} y={m} width={W - 2 * m} height={H - 2 * m} fill="none" stroke={COLORS.forest.hex} strokeDasharray="6 6" opacity=".5" />
          <text x={m} y={m + 64} fontSize="56" fontWeight="300" letterSpacing="-2" fill={COLORS.ink.hex} style={{ fontFamily: 'var(--font-sans)' }}>Headline on the margin</text>
          <g transform={`translate(${m}, ${H - m - 22})`}>
            <rect width="22" height="22" fill={COLORS.leaf.hex} />
            <text x="32" y="18" fontSize="20" fontWeight="600" letterSpacing="1" fill={COLORS.ink.hex} style={{ fontFamily: 'var(--font-sans)' }}>BREATHE ESG</text>
          </g>
        </svg>
      </div>
    </div>
  );
}
