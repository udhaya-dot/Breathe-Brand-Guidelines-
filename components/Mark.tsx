'use client';
import { useId } from 'react';
import { MARK_GRADIENT as G, MARK_PATH, WORD_PATHS } from '@/lib/logo';

// `fluid`: fill the width of the parent box (height follows the artwork's proportions). The artwork never changes.
const FLUID: React.CSSProperties = { display: 'block', width: '100%', height: 'auto', overflow: 'visible' };

/** The Breathe ESG mark. Brand gradient by default; pass `mono` for a one-colour version. */
export default function Mark({ size = 28, mono, fluid }: { size?: number; mono?: string; fluid?: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={fluid ? '100%' : (size * 85) / 88} height={fluid ? undefined : size} viewBox="0 0 85 88" aria-label="Breathe ESG" role="img" style={fluid ? FLUID : { flexShrink: 0, display: 'block' }}>
      {!mono && (
        <defs>
          <linearGradient id={id} x1={G.x1} y1={G.y1} x2={G.x2} y2={G.y2} gradientUnits="userSpaceOnUse">
            <stop stopColor={G.from} />
            <stop offset="1" stopColor={G.to} />
          </linearGradient>
        </defs>
      )}
      <path d={MARK_PATH} fill={mono ?? `url(#${id})`} />
    </svg>
  );
}

/** The wordmark alone. `size` is the cap height in px. */
export function Wordmark({ color = 'currentColor', size = 20, fluid }: { color?: string; size?: number; fluid?: boolean }) {
  const h = (size * 58) / 54.7;
  return (
    <svg width={fluid ? '100%' : (h * 583) / 58} height={fluid ? undefined : h} viewBox="99 14 583 58" aria-label="Breathe ESG" role="img" style={fluid ? FLUID : { display: 'block', flexShrink: 0 }}>
      {WORD_PATHS.map((d) => <path key={d.slice(0, 24)} d={d} fill={color} />)}
    </svg>
  );
}

/** The primary logo: mark and wordmark, exactly as drawn in the official file. `size` is the cap height of the wordmark. */
export function Lockup({ color = 'currentColor', size = 20, mono, fluid }: { color?: string; size?: number; mono?: boolean; fluid?: boolean }) {
  const id = useId().replace(/:/g, '');
  const h = (size * 88) / 54.7;
  return (
    <svg width={fluid ? '100%' : (h * 681) / 88} height={fluid ? undefined : h} viewBox="0 0 681 88" aria-label="Breathe ESG" role="img" style={fluid ? FLUID : { display: 'block', flexShrink: 0 }}>
      {!mono && (
        <defs>
          <linearGradient id={id} x1={G.x1} y1={G.y1} x2={G.x2} y2={G.y2} gradientUnits="userSpaceOnUse">
            <stop stopColor={G.from} />
            <stop offset="1" stopColor={G.to} />
          </linearGradient>
        </defs>
      )}
      <path d={MARK_PATH} fill={mono ? color : `url(#${id})`} />
      {WORD_PATHS.map((d) => <path key={d.slice(0, 24)} d={d} fill={color} />)}
    </svg>
  );
}
