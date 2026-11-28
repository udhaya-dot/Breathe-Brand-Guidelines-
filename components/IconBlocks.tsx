'use client';
/*
 * Iconography page blocks, built 1:1 with Figma "Brand guide / Iconography · 1440" (node 1851:310)
 * from docs/iconography-page-spec.md. Icons render only from lib/icons.ts (never redrawn).
 * Positions are given relative to the tile so it keeps the spec's proportions at any width.
 */
import { useEffect, useId, useState } from 'react';
import { BRAND_ICONS, UNTITLED_ICONS } from '@/lib/icons';

type Style = 'line' | 'solid';
const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(4)}%`;
const BRAND = Object.fromEntries(BRAND_ICONS.map((i) => [i.name, i]));

/** A brand icon (64 × 64 artwork). Gradient ids are made unique per use so repeated icons never clash. */
export function BrandIcon({ name, size, className }: { name: string; size?: number; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const icon = BRAND[name];
  if (!icon) return null;
  const svg = icon.svg.replace(/id="([^"]+)"/g, `id="$1-${uid}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${uid})`);
  return (
    <svg className={`ic-brand ${className ?? ''}`} viewBox="0 0 64 64" fill="none" width={size ?? '100%'} height={size} role="img" aria-label={`${name}: ${icon.meaning}`} dangerouslySetInnerHTML={{ __html: svg }} style={size ? undefined : { height: 'auto' }} />
  );
}

/** An Untitled UI interface icon (16 × 16 artwork, currentColor). Line keeps a 1.5px stroke at any size. */
export function UiIcon({ name, style, size, label = true }: { name: string; style: Style; size?: number; label?: boolean }) {
  return (
    <svg className={`ic-ui ic-${style}`} viewBox="0 0 16 16" fill="none" width={size ?? '100%'} height={size} role={label ? 'img' : undefined} aria-label={label ? name : undefined} aria-hidden={label ? undefined : true} dangerouslySetInnerHTML={{ __html: UNTITLED_ICONS[style][name] ?? '' }} style={size ? undefined : { height: 'auto' }} />
  );
}

export function DownloadIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M6 1.5v6.2M3.4 5.3 6 7.9l2.6-2.6M2 10.5h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- 2. Brand icons: 6 × 4 grid, PNG on hover, two zips ---------- */
export function BrandIcons() {
  return (
    <div className="tile-grid ic-grid-wrap">
      <div className="tile ic-tile ic-brand-tile">
        <div className="ic-grid ic-brand-grid">
          {BRAND_ICONS.map((i) => (
            <div key={i.name} className="ic-cell" tabIndex={0} title={i.meaning} aria-label={`${i.name}: ${i.meaning}`}>
              <span className="ic-hover" aria-hidden="true" />
              <span className="ic-art"><BrandIcon name={i.name} /></span>
              <a className="ic-pill" href={`/files/icons/brand/png/${i.name}.png`} download={`breathe-${i.name}.png`} aria-label={`Download ${i.name} as PNG`}><DownloadIcon />PNG</a>
            </div>
          ))}
        </div>
        <span className="lg-cap">Brand icons · 64 px</span>
        <div className="ic-zips">
          <a href="/files/icons/breathe-brand-icons-svg.zip" download="breathe-brand-icons-svg.zip"><DownloadIcon />All as SVG</a>
          <a href="/files/icons/breathe-brand-icons-png.zip" download="breathe-brand-icons-png.zip"><DownloadIcon />All as PNG</a>
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. Construction: Joisti keyline grid ---------- */
function Keylines() {
  const lines = Array.from({ length: 25 }, (_, i) => i);
  return (
    <svg className="ic-keylines" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <g className="g">{lines.map((i) => <line key={`v${i}`} x1={i} y1={0} x2={i} y2={24} />)}{lines.map((i) => <line key={`h${i}`} x1={0} y1={i} x2={24} y2={i} />)}</g>
      <g className="k">
        <rect x={0} y={0} width={24} height={24} />
        <rect x={2} y={2} width={20} height={20} />
        <line x1={0} y1={0} x2={24} y2={24} />
        <line x1={24} y1={0} x2={0} y2={24} />
        <circle cx={12} cy={12} r={10} />
      </g>
    </svg>
  );
}

export function IconConstruction() {
  // 290px square in a 560 × 420 tile, centred, 12px above centre.
  const box = { left: pct((560 - 290) / 2, 560), top: pct((420 - 290) / 2 - 12, 420), width: pct(290, 560) };
  return (
    <div className="tile-grid ic-grid-wrap" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <div className="tile ic-tile" style={{ aspectRatio: '560 / 420' }}>
        <div className="ic-con" style={box}><Keylines /><BrandIcon name="network" /></div>
        <div className="ic-specs"><span>64 × 64 px canvas</span><span>1 px line</span><span>30° isometric</span></div>
      </div>
      <div className="tile ic-tile" style={{ aspectRatio: '560 / 420', background: '#080B12' }}>
        <div className="ic-con" style={box}><BrandIcon name="network" /></div>
      </div>
    </div>
  );
}

/* ---------- 4. Principles ---------- */
export function IconPrinciples({ items }: { items: { icon: string; text: string }[] }) {
  return (
    <div className="tile-grid ic-grid-wrap" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
      {items.map((it) => (
        <div key={it.icon} className="ic-principle">
          <div className="tile ic-tile ic-square"><span style={{ width: pct(96, (1128 - 16) / 3) }}><BrandIcon name={it.icon} /></span></div>
          <p>{it.text}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- 5. Interface icons: 11 × 4, Line / Solid, SVG on hover ---------- */
const STYLE_KEY = 'breathe-guide-icon-style';

export function InterfaceIcons({ names }: { names: string[] }) {
  const [style, setStyle] = useState<Style>('line');
  useEffect(() => {
    try { const v = localStorage.getItem(STYLE_KEY); if (v === 'line' || v === 'solid') setStyle(v); } catch { /* storage blocked */ }
  }, []);
  const choose = (s: Style) => {
    setStyle(s);
    try { localStorage.setItem(STYLE_KEY, s); } catch { /* storage blocked */ }
  };
  return (
    <div className="tile-grid ic-grid-wrap">
      <div className="tile ic-tile ic-ui-tile" data-style={style}>
        <div className="lg-toggle" role="group" aria-label="Icon style">
          {(['line', 'solid'] as Style[]).map((s) => (
            <button key={s} type="button" className={s === style ? 'on' : ''} aria-pressed={s === style} onClick={() => choose(s)}>{s === 'line' ? 'Line' : 'Solid'}</button>
          ))}
        </div>
        <div className="ic-grid ic-ui-grid">
          {names.map((n) => (
            <div key={n} className="ic-cell" tabIndex={0} title={n} aria-label={n}>
              <span className="ic-hover" aria-hidden="true" />
              <span className="ic-art">
                <span className="ic-layer l"><UiIcon name={n} style="line" label={false} /></span>
                <span className="ic-layer s"><UiIcon name={n} style="solid" label={false} /></span>
              </span>
              <a className="ic-pill" href={`/files/icons/untitled/${style}/${n}.svg`} download={`untitled-${n}-${style}.svg`} aria-label={`Download ${n}, ${style}, SVG`}><DownloadIcon />SVG</a>
            </div>
          ))}
        </div>
        <span className="lg-cap">Untitled UI · 16 px · line and solid</span>
      </div>
    </div>
  );
}

/* ---------- 6. Sizes ---------- */
export function IconSizes({ brand, ui }: { brand: number[]; ui: number[] }) {
  return (
    <div className="tile-grid ic-grid-wrap">
      <div className="tile ic-tile ic-sizes" style={{ aspectRatio: '1128 / 280' }}>
        <div className="ic-size-group" style={{ left: pct(120, 1128) }}>
          <div className="ic-size-label">Brand icons</div>
          <div className="ic-size-row">{brand.map((s) => <div key={s} className="ic-size"><BrandIcon name="storage" size={s} /><span>{s} px</span></div>)}</div>
        </div>
        <span className="ic-size-divider" style={{ left: pct(690, 1128) }} aria-hidden="true" />
        <div className="ic-size-group" style={{ left: pct(760, 1128) }}>
          <div className="ic-size-label">Interface icons</div>
          <div className="ic-size-row">{ui.map((s) => <div key={s} className="ic-size ink"><UiIcon name="database-01" style="line" size={s} /><span>{s} px</span></div>)}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 7. Usage: misuse tiles ---------- */
export function IconUsage() {
  const items: { label: string; art: React.ReactNode }[] = [
    { label: 'Don’t mix brand and interface icons', art: <><BrandIcon name="clock" size={64} /><span className="ink"><UiIcon name="calendar" style="line" size={48} /></span></> },
    { label: 'Don’t recolour brand icons', art: <span className="ic-recolour"><BrandIcon name="folder" size={80} /></span> },
    { label: 'Don’t mix line and solid icons', art: <span className="ink ic-pair"><UiIcon name="bell-01" style="line" size={48} /><UiIcon name="lock-01" style="solid" size={48} /></span> },
  ];
  return (
    <div className="tile-grid ic-grid-wrap" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
      {items.map((it) => (
        <div key={it.label} className="tile ic-tile" style={{ aspectRatio: `${(1128 - 16) / 3} / 280` }}>
          <div className="ic-usage">{it.art}</div>
          <svg className="lg-strike" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="18" y1="72" x2="82" y2="28" /></svg>
          <span className="lg-cap">{it.label}</span>
        </div>
      ))}
    </div>
  );
}
