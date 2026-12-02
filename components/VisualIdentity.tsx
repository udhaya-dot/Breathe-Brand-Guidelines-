'use client';
/*
 * Visual identity page blocks: docs/visual-identity-page-spec.md (Figma 2122:790).
 * - Mosaic video: autoplay muted loop, pauses off screen and in hidden tabs, poster only under reduced motion.
 * - Art direction: four SVG tiles from docs/visual-identity-tiles.json, animated once as one story (vi- keyframes in globals.css).
 * - In use: square gallery from content/visual-identity-posts.json (generated from the posts folder) with a lightbox.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from './useInView';
import TILES from '../docs/visual-identity-tiles.json';

type CSS = React.CSSProperties & Record<`--${string}`, string | number>;
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= 1. Mosaic video ================= */
export function MosaicVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (reduced()) { v.pause(); return; }
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) v.play().catch(() => { /* autoplay blocked: the poster stays */ });
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.05 });
    io.observe(v);
    document.addEventListener('visibilitychange', sync);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', sync); v.pause(); };
  }, []);
  return (
    <div className="tile-grid vi-one">
      <div className="tile vi-video">
        <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} disablePictureInPicture />
      </div>
    </div>
  );
}

/* ================= 3. Art direction ================= */
type Sq = [number, number, number, string];
const T = TILES as unknown as {
  Fragment: { squares: Sq[] };
  Connect: { squares: Sq[]; lines: [number, number, number, number][] };
  Structure: { squares: Sq[] };
  ActLit: { squares: [number, number, string][] };
};

// Deterministic "random" numbers, so the server and the browser draw the same offsets.
const rnd = (a: number, b: number) => {
  let h = (a * 374761393 + b * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const ms = (v: number) => `${Math.round(v)}ms`;
/** px rounded to 0.1, so server and browser maths print the same value. */
const px = (v: number) => `${Math.round(v * 10) / 10}px`;

// Story timing (ms from the start, spec table).
const START = { Fragment: 0, Connect: 700, Structure: 1600, Act: 2700 };

function FragmentArt() {
  const order = T.Fragment.squares.map((_, i) => i).sort((a, b) => rnd(a, 7) - rnd(b, 7));
  return (
    <>
      {T.Fragment.squares.map(([x, y, s, c], i) => {
        const ang = rnd(i, 1) * Math.PI * 2, dist = 24 + rnd(i, 2) * 24;
        const style: CSS = { '--dx': px(Math.cos(ang) * dist), '--dy': px(Math.sin(ang) * dist), '--d': ms(START.Fragment + order.indexOf(i) * 45) };
        const idle: CSS = { '--ix': `${(rnd(i, 3) < 0.5 ? -1 : 1) * 2}px`, '--iy': `${(rnd(i, 4) < 0.5 ? -1 : 1) * 2}px`, '--id': ms(rnd(i, 5) * -6000) };
        return (
          <g key={i} className="vi-a vi-drift" style={style}>
            <rect x={x} y={y} width={s} height={s} fill={c} className="vi-idle" style={idle} />
          </g>
        );
      })}
    </>
  );
}

function ConnectArt() {
  const sqEnd = START.Connect + T.Connect.squares.length * 30 + 350;
  return (
    <>
      {T.Connect.lines.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1B1B1B" strokeOpacity={0.35} strokeWidth={1} pathLength={1} className="vi-a vi-draw" style={{ '--d': ms(sqEnd + i * 60) } as CSS} />
      ))}
      {T.Connect.squares.map(([x, y, s, c], i) => (
        <rect key={i} x={x} y={y} width={s} height={s} fill={c} className="vi-a vi-pop" style={{ '--d': ms(START.Connect + i * 30) } as CSS} />
      ))}
    </>
  );
}

const XS = [...new Set(T.Structure.squares.map((q) => q[0]))].sort((a, b) => a - b);
const YS = [...new Set(T.Structure.squares.map((q) => q[1]))].sort((a, b) => a - b);

function StructureArt() {
  return (
    <>
      {T.Structure.squares.map(([x, y, s, c], i) => {
        const col = XS.indexOf(x), row = YS.indexOf(y);
        const style: CSS = { '--dx': px((rnd(i, 11) * 2 - 1) * 40), '--dy': px((rnd(i, 12) * 2 - 1) * 40), '--d': ms(START.Structure + (col + row) * 18) };
        return <rect key={i} x={x} y={y} width={s} height={s} fill={c} className="vi-a vi-fly" style={style} />;
      })}
    </>
  );
}

function ActArt() {
  const lit = new Map(T.ActLit.squares.map(([x, y, c]) => [`${x},${y}`, c]));
  // Ripple from the centre: centre 0, edges 1, corners 2 (Chebyshev rings within the 3 × 3).
  const cx = 138, cy = 200;
  return (
    <g className="vi-a vi-fadein" style={{ '--d': ms(START.Act) } as CSS}>
      {T.Structure.squares.map(([x, y, s, c], i) => {
        const on = lit.get(`${x},${y}`);
        if (!on) return <rect key={i} x={x} y={y} width={s} height={s} fill={c} />;
        const ring = Math.abs(x - cx) / 16 + Math.abs(y - cy) / 16; // 0 centre, 1 edge, 2 corner
        const d: CSS = { '--d': ms(START.Act + 250 + ring * 70) };
        return (
          <g key={i} className="vi-a vi-pulse" style={d}>
            <rect x={x} y={y} width={s} height={s} fill={c} />
            <rect x={x} y={y} width={s} height={s} fill={on} className="vi-a vi-lit" style={d} />
          </g>
        );
      })}
    </g>
  );
}

const ART = [FragmentArt, ConnectArt, StructureArt, ActArt];
const ARROW_AT = [START.Connect, START.Structure, START.Act];

// The story plays, holds, fades out softly and plays again (owner's request: it keeps going).
const PLAY_MS = 3700; // Act's ripple ends at about 2.7s + 0.25s + 0.14s + 0.5s
const HOLD_MS = 2500; // how long the finished picture stays before the next round
const FADE_MS = 450;  // soft fade out before replaying

export function ArtDirection({ steps }: { steps: { name: string; text: string }[] }) {
  const [ref, on] = useInView<HTMLDivElement>({ rootMargin: '0px 0px -8% 0px', threshold: 0.2 });
  const [cycle, setCycle] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!on || !el || reduced()) return; // reduced motion: the final picture, no loop
    let visible = true, t = 0;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(el);
    const next = (wait: number) => {
      t = window.setTimeout(() => {
        // Only replay while someone can see it; otherwise check again shortly.
        if (!visible || document.hidden) { next(800); return; }
        setOut(true);
        t = window.setTimeout(() => { setCycle((c) => c + 1); setOut(false); next(150 + PLAY_MS + HOLD_MS); }, FADE_MS);
      }, wait);
    };
    next(330 + PLAY_MS + HOLD_MS);
    return () => { window.clearTimeout(t); io.disconnect(); };
  }, [on, ref]);
  return (
    <div ref={ref} className={`tile-grid vi-art ${on ? 'vi-in' : ''} ${out ? 'vi-out' : ''}`} style={{ '--base': cycle ? '150ms' : '330ms' } as CSS}>
      {steps.map((s, i) => {
        const Art = ART[i];
        return (
          <div key={s.name} className="tile vi-step">
            <svg viewBox="0 0 276 340" className="vi-svg" role="img" aria-label={`${s.name}: ${s.text}`}>
              {/* A new key each round remounts the art, so every animation starts again from the top. */}
              <g key={cycle} className="vi-round">
                <Art />
                {i < 3 && <text x={262} y={170} textAnchor="middle" dominantBaseline="middle" className="vi-a vi-arrow" style={{ '--d': ms(ARROW_AT[i]) } as CSS}>→</text>}
              </g>
            </svg>
            <div className="vi-step-text">
              <code>{String(i + 1).padStart(2, '0')}</code>
              <b>{s.name}</b>
              <p>{s.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ================= 4. In use: gallery + lightbox ================= */
function GalleryItem({ post, i, onOpen }: { post: { src: string; alt: string }; i: number; onOpen: (i: number, el: HTMLButtonElement) => void }) {
  const [ref, on] = useInView<HTMLButtonElement>({ rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
  return (
    <button ref={ref} type="button" className={`vi-post ${on ? 'vi-in' : ''}`} style={{ '--d': ms(Math.min(i, 8) * 70 + 80) } as CSS} onClick={(e) => onOpen(i, e.currentTarget)} aria-label={`Open “${post.alt}”`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.src} alt={post.alt} loading="lazy" decoding="async" />
    </button>
  );
}

function Lightbox({ posts, index, onClose, onMove }: { posts: { src: string; alt: string }[]; index: number; onClose: () => void; onMove: (d: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  // Close with the same 0.25s fade as opening (immediately under reduced motion).
  const shut = useCallback(() => { setShown(false); window.setTimeout(onClose, reduced() ? 0 : 250); }, [onClose]);
  useEffect(() => {
    const t = window.setTimeout(() => setShown(true), 16); // next frame: lets the 0.25s fade-in run
    box.current?.querySelector<HTMLButtonElement>('.vi-lb-close')?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.clearTimeout(t); document.body.style.overflow = prev; };
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); shut(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); onMove(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); onMove(-1); }
      else if (e.key === 'Tab') {
        // Keep focus inside the lightbox.
        const f = [...(box.current?.querySelectorAll<HTMLElement>('button') ?? [])];
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [shut, onMove]);
  const p = posts[index];
  return (
    <div ref={box} className={`vi-lb ${shown ? 'on' : ''}`} role="dialog" aria-modal="true" aria-label={p.alt} onClick={(e) => { if (e.target === e.currentTarget) shut(); }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.src} alt={p.alt} />
      <button type="button" className="vi-lb-close" onClick={shut} aria-label="Close">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="m4 4 10 10M14 4 4 14" /></svg>
      </button>
      {posts.length > 1 && (
        <>
          <button type="button" className="vi-lb-nav prev" onClick={() => onMove(-1)} aria-label="Previous post">←</button>
          <button type="button" className="vi-lb-nav next" onClick={() => onMove(1)} aria-label="Next post">→</button>
        </>
      )}
      <span className="vi-lb-count">{index + 1} / {posts.length}</span>
    </div>
  );
}

export function Gallery({ posts, empty }: { posts: { src: string; alt: string }[]; empty: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const close = useCallback(() => {
    setOpen(null);
    window.setTimeout(() => opener.current?.focus(), 0);
  }, []);
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + posts.length) % posts.length)), [posts.length]);

  if (!posts.length) {
    return (
      <div className="tile-grid vi-gallery">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="tile vi-empty">{i === 0 && <span className="lg-cap">{empty}</span>}</div>
        ))}
      </div>
    );
  }
  return (
    <>
      <div className="vi-gallery vi-gallery-live">
        {posts.map((p, i) => (
          <GalleryItem key={p.src} post={p} i={i} onOpen={(n, el) => { opener.current = el; setOpen(n); }} />
        ))}
      </div>
      {open !== null && <Lightbox posts={posts} index={open} onClose={close} onMove={move} />}
    </>
  );
}
