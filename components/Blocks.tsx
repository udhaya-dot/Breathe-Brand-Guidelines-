'use client';
import { useState } from 'react';
import type { Block } from '@/lib/types';
import { COLORS, EASE, SITE } from '@/lib/brand';
import { contrast, grade, hexToRgb, isDark } from '@/lib/contrast';
import Mosaic from './Mosaic';
import Gradients from './GradientBlocks';
import { ArtDirection, Gallery, MosaicVideo } from './VisualIdentity';
import { DvCategories, DvColourJobs, DvExamples, DvFiles, DvInteraction, DvPrinciples, DvStructures, DvWhere } from './DataViz';
import { BrandIcons, IconConstruction, IconPrinciples, IconSizes, IconUsage, InterfaceIcons } from './IconBlocks';
import { LogoClearspace, LogoConstruction, LogoMisuse, LogoVersions } from './LogoBlocks';
import Mark, { Lockup, Wordmark } from './Mark';

const TONES: Record<string, string> = {
  mint: COLORS.mint.hex, sky: COLORS.ice.hex, ice: COLORS.ice.hex, night: COLORS.night.hex, mist: COLORS.mist.hex, paper: COLORS.paper.hex, fog: '#EAEAE7',
};

function copy(text: string) {
  try { navigator.clipboard.writeText(text).catch(() => { /* clipboard blocked */ }); } catch { /* no clipboard */ }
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
    case 'gradients':
      return <Gradients />;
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
      return <LogoVersions />;
    case 'logo-misuse':
      return <LogoMisuse items={b.items} />;
    case 'logo-construction':
      return <LogoConstruction />;
    case 'clearspace':
      return <LogoClearspace />;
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
    case 'brand-icons':
      return <BrandIcons />;
    case 'icon-construction':
      return <IconConstruction />;
    case 'icon-principles':
      return <IconPrinciples items={b.items} />;
    case 'ui-icons':
      return <InterfaceIcons names={b.names} />;
    case 'icon-sizes':
      return <IconSizes brand={b.brand} ui={b.ui} />;
    case 'icon-usage':
      return <IconUsage />;
    case 'dv-principles':
      return <DvPrinciples captions={b.captions} />;
    case 'dv-colour-jobs':
      return <DvColourJobs />;
    case 'dv-categories':
      return <DvCategories cards={b.cards} />;
    case 'dv-structures':
      return <DvStructures />;
    case 'dv-examples':
      return <DvExamples />;
    case 'dv-where':
      return <DvWhere />;
    case 'dv-interaction':
      return <DvInteraction />;
    case 'dv-files':
      return <DvFiles />;
    case 'vi-video':
      return <MosaicVideo src={b.src} poster={b.poster} />;
    case 'vi-art':
      return <ArtDirection steps={b.steps} />;
    case 'vi-gallery':
      return <Gallery posts={b.posts} empty={b.empty} />;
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
    case 'signature':
      return <Signature />;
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

function Patterns() {
  const stripes = (tone: 'mint' | 'sky' | 'night', seed: string) => (
    <div className="slot" style={{ aspectRatio: '4/3', background: tone === 'night' ? COLORS.night.hex : '#fff' }}>
      <div style={{ position: 'absolute', inset: 0 }}><Mosaic tone={tone} seed={seed} cols={16} rows={12} gap={0.12} /></div>
    </div>
  );
  return <div className="bento">{stripes('mint', 'p1')}{stripes('sky', 'p2')}{stripes('night', 'p3')}</div>;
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
      <S bg={N.mint.hex} fg={N.ink.hex} name="2. Section divider"><div className="mono" style={{ fontSize: 10 }}>02</div><div style={{ ...h(24), marginTop: 6 }}>How it works</div></S>
      <S bg="#fff" name="3. Statement"><div style={{ ...h(24), position: 'absolute', left: '5%', right: '20%', top: '30%' }}>Sustainability should run on connected data.</div></S>
      <S bg="#fff" name="4. Content"><div style={h(18)}>One dataset, many frameworks</div><div className="mono" style={{ fontSize: 9, color: N.stone.hex, marginTop: 12, lineHeight: 1.7 }}>01 Collect once<br />02 Validate with evidence<br />03 Report everywhere</div></S>
      <S bg="#fff" name="5. Data"><div style={h(16)}>Scope 3 is 84% of the footprint</div><div style={{ display: 'flex', alignItems: 'flex-end', gap: '8%', height: '55%', marginTop: '6%' }}>{[0.9, 0.85, 0.78, 0.7].map((v, i) => <div key={i} style={{ flex: 1, height: `${v * 100}%`, display: 'flex', flexDirection: 'column' }}><div style={{ flex: 0.84, background: '#13264A' }} /><div style={{ flex: 0.06, background: '#3FA9E6', borderTop: '2px solid #fff' }} /><div style={{ flex: 0.1, background: '#7FC6EC', borderTop: '2px solid #fff' }} /></div>)}</div></S>
      <S bg={N.fog.hex} name="6. Quote"><div style={{ ...h(16), maxWidth: '80%' }}>“Every emissions figure is easy to explain.”</div><div className="mono" style={{ fontSize: 9, color: N.stone.hex, position: 'absolute', bottom: '8%' }}>Name, role, company</div></S>
      <S bg="#fff" name="7. Logo wall"><div style={h(14)}>Trusted by 40+ enterprises</div><div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6%', marginTop: '8%' }}>{Array.from({ length: 10 }).map((_, i) => <span key={i} style={{ height: 10, borderRadius: 2, background: '#D9D9D9' }} />)}</div></S>
      <S bg="#EEF3F3" name="8. Closing"><div style={{ position: 'absolute', inset: 0 }}><Mosaic tone="mixed" seed="s8" cols={24} rows={14} /></div><div style={{ position: 'relative', background: '#fff', borderRadius: 6, padding: '4%', width: '60%', ...h(16) }}>Book a demo<div className="mono" style={{ fontSize: 9, color: N.stone.hex, marginTop: 6 }}>breatheesg.com</div></div></S>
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
          <rect x={m} y={m} width={W - 2 * m} height={H - 2 * m} fill="none" stroke={COLORS.ink.hex} strokeDasharray="6 6" opacity=".5" />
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
