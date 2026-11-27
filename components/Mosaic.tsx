'use client';
import { MOSAIC } from '@/lib/brand';
import { hash, rng } from './rand';
import { useInView } from './useInView';

type Tone = keyof typeof MOSAIC;

/** The pixel mosaic: square cells from one palette, built square by square when it enters view. */
export default function Mosaic({ tone, seed = 'x', cols = 30, rows = 12, className = '', gap = 0, cluster = true }: { tone: Tone; seed?: string; cols?: number; rows?: number; className?: string; gap?: number; cluster?: boolean }) {
  const [ref, on] = useInView<SVGSVGElement>({ threshold: 0.05 });
  const r = rng(hash(seed + tone));
  const pal = MOSAIC[tone];
  // a few "hotspots" pull deeper colours together, like clusters in a dataset
  const spots = Array.from({ length: 3 }, () => [r() * cols, r() * rows]);
  const cells: { x: number; y: number; c: string; d: number }[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let i = Math.floor(r() * pal.length);
      if (cluster) {
        const near = Math.min(...spots.map(([sx, sy]) => Math.hypot(sx - x, sy - y)));
        if (near < 3 && r() > 0.35) i = Math.min(pal.length - 1, Math.floor(r() * 3) + (tone === 'night' ? 4 : 2));
      }
      cells.push({ x, y, c: pal[i], d: Math.floor(r() * 900) });
    }
  }
  return (
    <svg ref={ref} className={`mosaic ${on ? 'on' : ''} ${className}`} viewBox={`0 0 ${cols} ${rows}`} preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden>
      {cells.map((c, i) => (
        <rect key={i} x={c.x + gap / 2} y={c.y + gap / 2} width={1 - gap + 0.02} height={1 - gap + 0.02} fill={c.c} style={{ ['--d' as string]: `${c.d}ms` }} />
      ))}
    </svg>
  );
}
