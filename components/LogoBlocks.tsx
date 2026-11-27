'use client';
/*
 * Logo page blocks, built 1:1 with Figma "Brand guide / Logo · 1440" (node 1831:57).
 * Every number comes from docs/logo-page-spec.md and is expressed relative to the tile,
 * so the tiles keep their exact proportions at any width (they match the spec at 1440).
 * The logo is never redrawn: it is always Mark / Wordmark / Lockup from ./Mark.
 */
import { useState } from 'react';
import Mark, { Lockup, Wordmark } from './Mark';

const INK = '#1B1B1B';
const NIGHT = '#080B12';
const TILE = '#ECECEC';
const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(4)}%`;

// Logo geometry (viewBoxes in components/Mark.tsx).
const LOCKUP = { w: 681, h: 88 };
const MARK = { w: 85, h: 88 };
const WORD = { w: 583, h: 58 };

type Mode = 'Colour' | 'Black' | 'White';
const MODES: Mode[] = ['Colour', 'Black', 'White'];
type Kind = 'logo' | 'mark' | 'word';

// Download files per tile and colour (docs/logo-page-spec.md, "Downloads").
const FILES: Record<Kind, Record<Mode, string>> = {
  logo: { Colour: 'breathe-esg-logo', Black: 'breathe-esg-logo-black', White: 'breathe-esg-logo-mono-white' },
  mark: { Colour: 'breathe-esg-mark', Black: 'breathe-esg-mark-black', White: 'breathe-esg-mark-white' },
  word: { Colour: 'breathe-esg-wordmark-black', Black: 'breathe-esg-wordmark-black', White: 'breathe-esg-wordmark-white' },
};

/** The real logo in the chosen colour version, filling its box's width. */
function Art({ kind, mode }: { kind: Kind; mode: Mode }) {
  const fg = mode === 'White' ? '#FFFFFF' : INK;
  if (kind === 'mark') return <Mark fluid mono={mode === 'Colour' ? undefined : fg} />;
  if (kind === 'word') return <Wordmark fluid color={fg} />;
  return <Lockup fluid color={fg} mono={mode !== 'Colour'} />;
}

function DownloadIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M6 1.5v6.2M3.4 5.3 6 7.9l2.6-2.6M2 10.5h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A logo tile with the Colour / Black / White toggle and SVG + PNG downloads. */
function LogoTile({ kind, label, ratio, span, initial = 'Colour', children }: {
  kind: Kind; label: string; ratio: string; span?: 2; initial?: Mode; children: (mode: Mode) => React.ReactNode;
}) {
  const [mode, setMode] = useState<Mode>(initial);
  const name = FILES[kind][mode];
  return (
    <div className="tile lg-tile lg-has-ui" data-mode={mode} style={{ aspectRatio: ratio, gridColumn: span ? 'span 2' : undefined, background: mode === 'White' ? NIGHT : TILE }}>
      <div className="lg-stage">{children(mode)}</div>
      <div className="lg-toggle" role="group" aria-label={`${label}: colour version`}>
        {MODES.map((m) => (
          <button key={m} type="button" className={m === mode ? 'on' : ''} aria-pressed={m === mode} onClick={() => setMode(m)}>{m}</button>
        ))}
      </div>
      <span className="lg-cap">{label}</span>
      <div className="lg-dl">
        <a href={`/files/logo/${name}.svg`} download={`${name}.svg`} aria-label={`Download ${label}, ${mode.toLowerCase()}, SVG`}><DownloadIcon />SVG</a>
        <a href={`/files/logo/png/${name}.png`} download={`${name}.png`} aria-label={`Download ${label}, ${mode.toLowerCase()}, PNG`}><DownloadIcon />PNG</a>
      </div>
    </div>
  );
}

/* ---------- 1. Construction ---------- */
export function LogoConstruction() {
  const TW = 1128, TH = 440, LW = 632;
  const s = LW / LOCKUP.w;
  const x0 = (TW - LW) / 2; // 248
  const y0 = (TH - LOCKUP.h * s) / 2; // ≈ 179.2
  const half = (v: number) => Math.floor(v) + 0.5; // draw on the half pixel
  const xs = [0, 84.02, 99.85, 680.77].map((x) => half(x0 + x * s));
  const ys = [0, 15.79, 69.71, 87.06].map((y) => half(y0 + y * s));
  return (
    <div className="tile-grid">
      <div className="tile lg-tile" style={{ aspectRatio: `${TW} / ${TH}`, background: TILE }}>
        <svg className="lg-guides" viewBox={`0 0 ${TW} ${TH}`} preserveAspectRatio="none" aria-hidden="true">
          {xs.map((x) => <line key={`x${x}`} x1={x} y1={0} x2={x} y2={TH} />)}
          {ys.map((y) => <line key={`y${y}`} x1={0} y1={y} x2={TW} y2={y} />)}
        </svg>
        <div className="lg-stage"><div style={{ width: pct(LW, TW) }}><Lockup fluid color={INK} /></div></div>
      </div>
    </div>
  );
}

/* ---------- 2. Logos ---------- */
export function LogoVersions() {
  return (
    <div className="tile-grid lg-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <LogoTile kind="logo" label="Primary logo" ratio="1128 / 448" span={2}>
        {(m) => <div style={{ width: pct(609, 1128) }}><Art kind="logo" mode={m} /></div>}
      </LogoTile>
      <LogoTile kind="mark" label="Mark" ratio="560 / 280">
        {(m) => <div style={{ width: pct((106 * MARK.w) / MARK.h, 560) }}><Art kind="mark" mode={m} /></div>}
      </LogoTile>
      <LogoTile kind="word" label="Wordmark" ratio="560 / 280">
        {(m) => <div style={{ width: pct(WORD.w * 0.55, 560) }}><Art kind="word" mode={m} /></div>}
      </LogoTile>
    </div>
  );
}

/* ---------- 3. Clearspace ---------- */
/** Logo plus clearspace box: dashed outline and a c × c square with the mark in each corner. */
function Clear({ kind, mode, tileW, w, h, c }: { kind: Kind; mode: Mode; tileW: number; w: number; h: number; c: number }) {
  const W = w + 2 * c, H = h + 2 * c;
  const mh = c * 0.7, mw = (mh * MARK.w) / MARK.h; // corner mark: 70% of c
  const corners: [number, number][] = [[0, 0], [W - c, 0], [0, H - c], [W - c, H - c]];
  return (
    <div className="lg-clear" style={{ width: pct(W, tileW), aspectRatio: `${W} / ${H}` }}>
      <svg className="lg-clear-box" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        {corners.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={c} height={c} className="sq" />)}
        <rect x={0.5} y={0.5} width={W - 1} height={H - 1} rx={2} className="box" />
      </svg>
      {corners.map(([x, y]) => (
        <div key={`m${x}-${y}`} className="lg-clear-mark" style={{ left: pct(x + (c - mw) / 2, W), top: pct(y + (c - mh) / 2, H), width: pct(mw, W) }}>
          <Mark fluid mono={mode === 'White' ? '#FFFFFF' : INK} />
        </div>
      ))}
      <div style={{ position: 'absolute', left: pct(c, W), top: pct(c, H), width: pct(w, W) }}><Art kind={kind} mode={mode} /></div>
    </div>
  );
}

export function LogoClearspace() {
  const logoW = 500, logoH = (500 * LOCKUP.h) / LOCKUP.w;
  const markH = 86, markW = (86 * MARK.w) / MARK.h;
  const wordW = WORD.w * 0.48, wordH = WORD.h * 0.48;
  return (
    <div className="tile-grid lg-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <LogoTile kind="logo" label="Primary logo" ratio="1128 / 360" span={2} initial="Black">
        {(m) => <Clear kind="logo" mode={m} tileW={1128} w={logoW} h={logoH} c={32.3} />}
      </LogoTile>
      <LogoTile kind="mark" label="Mark" ratio="560 / 280" initial="Black">
        {(m) => <Clear kind="mark" mode={m} tileW={560} w={markW} h={markH} c={43} />}
      </LogoTile>
      <LogoTile kind="word" label="Wordmark" ratio="560 / 280" initial="Black">
        {(m) => <Clear kind="word" mode={m} tileW={560} w={wordW} h={wordH} c={13} />}
      </LogoTile>
    </div>
  );
}

/* ---------- 4. Misuse ---------- */
const MISUSE: { cls: string; w: number }[] = [
  { cls: 'mis-stretch', w: 120 },
  { cls: 'mis-rotate', w: 152 },
  { cls: 'mis-recolour', w: 190 },
  { cls: 'mis-effects', w: 190 },
  { cls: 'mis-outline', w: 190 },
  { cls: 'mis-fade', w: 190 },
];

export function LogoMisuse({ items }: { items: string[] }) {
  const TW = (1128 - 16) / 3; // ≈ 370.7
  return (
    <div className="tile-grid lg-grid lg-misuse" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
      {items.map((label, i) => {
        const t = MISUSE[i] ?? MISUSE[MISUSE.length - 1];
        return (
          <div key={label} className="tile lg-tile" style={{ aspectRatio: `${TW} / 280`, background: TILE }}>
            <div className="lg-stage"><div className={t.cls} style={{ width: pct(t.w, TW) }}><Lockup fluid color={INK} /></div></div>
            <svg className="lg-strike" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="18" y1="72" x2="82" y2="28" /></svg>
            <span className="lg-cap">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
