'use client';
/*
 * Colour page: Gradients section (docs/colour-review.md, "New section: Gradients").
 * Values live in GRADIENTS (lib/brand.ts) so the same list reaches brand.md.
 * Standard tiles and motion from docs/joisti-reference.md; nothing here animates on its own.
 */
import { useState } from 'react';
import { GRADIENTS, gradientCss, type Gradient } from '@/lib/brand';
import Mark from './Mark';

const NIGHT = '#080B12';

function useCopied(): [string | null, (key: string, text: string) => void] {
  const [k, set] = useState<string | null>(null);
  return [k, (key, text) => {
    try { navigator.clipboard.writeText(text).catch(() => { /* clipboard blocked */ }); } catch { /* no clipboard */ }
    set(key);
    setTimeout(() => set((c) => (c === key ? null : c)), 1200);
  }];
}

const stopsText = (g: Gradient) => g.stops.map(([c, p], i) => (g.stops.length > 2 && i > 0 && i < g.stops.length - 1 ? `${c} ${p}%` : c)).join(' → ');

/** "Copy CSS" hint that cross-fades to "Copied" (0.25s Arrive), like the palette swatches. */
function CopyHint({ on, light }: { on: boolean; light?: boolean }) {
  return (
    <span className={`gr-copy mono ${on ? 'did' : ''} ${light ? 'light' : ''}`} aria-hidden="true">
      <span className="a">Copy CSS</span><span className="b">Copied</span>
    </span>
  );
}

/** A gradient on a standard tile: the field, then name and stops underneath (never text on the gradient). */
function GradientTile({ g, ratio, copied, onCopy, note }: { g: Gradient; ratio: string; copied: boolean; onCopy: () => void; note?: string }) {
  return (
    <button type="button" className="tile gr-tile" style={{ aspectRatio: ratio }} onClick={onCopy} aria-label={`Copy CSS for ${g.name}: ${gradientCss(g)}`}>
      <span className="gr-field" style={{ backgroundImage: gradientCss(g) }} />
      <span className="gr-name">{g.name}{note ? <span className="gr-note"> · {note}</span> : null}</span>
      <span className="gr-stops mono">{stopsText(g)}</span>
      <CopyHint on={copied} />
    </button>
  );
}

// Deterministic pseudo-random, so the server and browser draw the same strip.
const hash = (a: number, b: number) => {
  let h = (a * 374761393 + b * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const mix = (a: string, b: string, t: number) => {
  const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',')})`;
};

/** 24 columns of 73 × 8 bars on Night, coloured along the pixel gradients, like the cover. */
function PixelStrip() {
  const W = 2400, H = 340, cols = 24, dx = 97, x0 = 48, dy = 16, y0 = 26, rows = Math.floor((H - y0 - 84) / dy) + 1; // bottom kept clear for the caption
  const bars: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const g = GRADIENTS.pixel[Math.floor(hash(r, 7) * GRADIENTS.pixel.length)];
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * dx, y = y0 + r * dy;
      // Lit bars cluster in soft waves; the rest stay as faint base bars.
      const wave = 0.5 + 0.5 * Math.sin(c * 0.45 + r * 0.6 + hash(r, 3) * 6);
      const lit = hash(c, r) < 0.25 + 0.55 * wave;
      bars.push(<rect key={`${c}-${r}`} x={x} y={y} width={73} height={8} fill={lit ? mix(g.stops[0][0], g.stops[g.stops.length - 1][0], c / (cols - 1)) : 'rgba(255,255,255,0.04)'} />);
    }
  }
  return (
    <div className="tile gr-strip" style={{ aspectRatio: '1128 / 160', background: NIGHT }}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">{bars}</svg>
      <span className="gr-cap light">In use: pixels on Night</span>
    </div>
  );
}

/** The four don'ts, struck through like the other misuse tiles. */
function Donts() {
  const sky = gradientCss(GRADIENTS.pixel[0]);
  const items: { label: string; demo: React.ReactNode }[] = [
    { label: 'Don’t put text on a gradient', demo: <span className="gr-demo" style={{ backgroundImage: sky }}><span className="gr-demo-text">Net zero by 2040</span></span> },
    { label: 'Don’t use the logo gradient on anything but the mark', demo: <span className="gr-demo gr-demo-pill" style={{ backgroundImage: gradientCss(GRADIENTS.logo) }}>Book a demo</span> },
    { label: 'Don’t mix in colours outside the five', demo: <span className="gr-demo" style={{ backgroundImage: 'linear-gradient(90deg, #FF8A5B 0%, #FFD166 100%)' }} /> },
    { label: 'Don’t use more than three stops', demo: <span className="gr-demo" style={{ backgroundImage: 'linear-gradient(90deg, #61BDF0 0%, #78DE6B 25%, #BFF2C7 50%, #B599D9 75%, #A6E0F7 100%)' }} /> },
  ];
  return (
    <div className="tile-grid gr-donts" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
      {items.map((it) => (
        <div key={it.label} className="tile gr-dont">
          <div className="gr-dont-stage">{it.demo}</div>
          <svg className="lg-strike" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="18" y1="72" x2="82" y2="28" /></svg>
          <span className="gr-cap">{it.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Gradients() {
  const [copied, copy] = useCopied();
  const L = GRADIENTS.logo;
  return (
    <>
      <div className="group-label">Logo gradient</div>
      <div className="tile-grid">
        <button type="button" className="tile gr-logo" style={{ aspectRatio: '1128 / 280', backgroundImage: gradientCss(L) }} onClick={() => copy(L.name, gradientCss(L))} aria-label={`Copy CSS for the logo gradient: ${gradientCss(L)}`}>
          <span className="gr-logo-mark"><Mark fluid mono="#FFFFFF" /></span>
          <span className="gr-cap light">Logo gradient · the mark only</span>
          <span className="gr-logo-hex mono">{stopsText(L)}</span>
          <CopyHint on={copied === L.name} light />
        </button>
      </div>

      <div className="group-label">Pixel gradients</div>
      <div className="tile-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {GRADIENTS.pixel.map((g, i) => (
          <GradientTile key={g.name} g={g} ratio={`${(1128 - 16) / 3} / 280`} copied={copied === g.name} onCopy={() => copy(g.name, gradientCss(g))} note={i === 0 ? 'the most used' : undefined} />
        ))}
      </div>
      <div className="tile-grid"><PixelStrip /></div>

      <div className="group-label">Field gradients · behind product shots and hero visuals</div>
      <div className="tile-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {GRADIENTS.field.map((g) => (
          <GradientTile key={g.name} g={g} ratio="560 / 360" copied={copied === g.name} onCopy={() => copy(g.name, gradientCss(g))} />
        ))}
      </div>

      <div className="group-label">Don’ts</div>
      <Donts />
    </>
  );
}
