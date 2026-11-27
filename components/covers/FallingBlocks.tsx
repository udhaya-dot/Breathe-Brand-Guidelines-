'use client';

import { useEffect, useRef } from 'react';
import { COVER_MOTION as M, COVER_PALETTE, GRID } from '@/lib/coverGrid';

/*
 * The animated cover: falling blocks built from the Figma bars.
 * One block is one column wide and 4 bars tall. Pieces of 3 or 4 blocks drift down,
 * glide sideways into place, land softly with a small glow, and stack up above the title.
 * Full rows light up and clear; if the stack grows too tall, the bottom row clears anyway.
 * Everything moves continuously (no stepping). Pauses off screen and in hidden tabs;
 * reduced motion shows a still stack.
 */

type Pt = [number, number]; // [column, row], row 0 = bottom
type Cell = { color: string; pending: boolean; off: number; glow: number };
type Piece = { cells: Pt[]; color: string; x: number; tx: number; y: number; ty: number; a: number; lo: number; hi: number };

// Piece shapes (x right, y up). Rotations are generated below.
const BASE: Pt[][] = [
  [[0, 0], [1, 0], [2, 0], [3, 0]],
  [[0, 0], [1, 0], [0, 1], [1, 1]],
  [[0, 0], [1, 0], [2, 0], [1, 1]],
  [[0, 0], [1, 0], [2, 0], [2, 1]],
  [[0, 0], [1, 0], [2, 0], [0, 1]],
  [[0, 0], [1, 0], [1, 1], [2, 1]],
  [[1, 0], [2, 0], [0, 1], [1, 1]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 0], [1, 0], [0, 1]],
];
const norm = (s: Pt[]): Pt[] => {
  const mx = Math.min(...s.map((p) => p[0])), my = Math.min(...s.map((p) => p[1]));
  return s.map(([x, y]) => [x - mx, y - my] as Pt).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
};
const SHAPES: Pt[][] = [];
BASE.forEach((b) => {
  let s = b;
  for (let i = 0; i < 4; i++) {
    const n = norm(s);
    if (!SHAPES.some((t) => JSON.stringify(t) === JSON.stringify(n))) SHAPES.push(n);
    s = s.map(([x, y]) => [y, -x] as Pt);
  }
});

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const rand = (a: number, b: number) => a + Math.random() * (b - a);

export default function FallingBlocks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const COLS = GRID.cols;
    const B = M.barsPerBlock;

    // Board: rows from the bottom, each an array of COLS cells.
    let board: (Cell | null)[][] = [];
    const row = (r: number) => (board[r] ??= new Array(COLS).fill(null));
    const at = (c: number, r: number) => board[r]?.[c] ?? null;
    let pieces: Piece[] = [];
    let clearing: { rows: number[]; t: number } | null = null;

    // Layout (in CSS px of the canvas).
    let w = 0, h = 0, scale = 1, ox = 0, oy = 0, ratio = 1;
    let floorPx = 0, blockPx = 0, H = 8, c0 = 0, c1 = COLS - 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      ratio = Math.min(window.devicePixelRatio || 1, 2) * (rect.width / w || 1);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      scale = Math.max(w / GRID.width, h / GRID.height);
      ox = (w - GRID.width * scale) / 2;
      oy = Math.min(0, (h - GRID.height * scale) * 0.35);
      // The stack sits on a floor just above the title.
      const title = canvas.parentElement?.querySelector<HTMLElement>('.cover-title');
      const limit = (title ? title.offsetTop : h * 0.62) - 28;
      let floorBar = Math.floor((limit - oy) / (GRID.dy * scale) - GRID.y0 / GRID.dy);
      floorBar = Math.max(B * 3, Math.min(GRID.rows, floorBar));
      floorPx = oy + (GRID.y0 + floorBar * GRID.dy) * scale - (GRID.dy - GRID.barH) * scale;
      blockPx = B * GRID.dy * scale;
      H = Math.max(3, Math.floor(floorPx / blockPx));
      // Only columns that are fully on screen take part.
      c0 = 0; c1 = COLS - 1;
      while (c0 < COLS - 1 && ox + (GRID.x0 + c0 * GRID.dx) * scale < 0) c0++;
      while (c1 > c0 && ox + (GRID.x0 + c1 * GRID.dx + GRID.barW) * scale > w) c1--;
      draw(0);
    };

    const heightOf = (c: number) => {
      for (let r = board.length - 1; r >= 0; r--) if (at(c, r)) return r + 1;
      return 0;
    };
    const stackHeight = () => {
      let m = 0;
      for (let c = c0; c <= c1; c++) m = Math.max(m, heightOf(c));
      return m;
    };

    // Choose where the next piece goes: a tidy spot (few gaps, low), with some randomness.
    function plan(): { shape: Pt[]; x: number; y: number } | null {
      const busy = (lo: number, hi: number) => pieces.some((p) => lo <= p.hi + 1 && hi >= p.lo - 1);
      const heights: number[] = [];
      for (let c = 0; c < COLS; c++) heights[c] = heightOf(c);
      const blocked = new Set(clearing?.rows ?? []);
      const options: { shape: Pt[]; x: number; y: number; score: number }[] = [];
      SHAPES.forEach((shape) => {
        const sw = Math.max(...shape.map((p) => p[0])) + 1;
        for (let x = c0; x + sw - 1 <= c1; x++) {
          if (busy(x, x + sw - 1)) continue;
          let y = 0;
          shape.forEach(([dx, dy]) => { y = Math.max(y, heights[x + dx] - dy); });
          let top = 0, holes = 0;
          for (let dx = 0; dx < sw; dx++) {
            const bottom = Math.min(...shape.filter((p) => p[0] === dx).map((p) => p[1]));
            holes += y + bottom - heights[x + dx];
          }
          shape.forEach(([, dy]) => { top = Math.max(top, y + dy + 1); });
          if (top > H - 1 || shape.some(([, dy]) => blocked.has(y + dy))) continue;
          const score = holes * 6 + y * 1.4 + top * 0.4 + Math.random() * 3.5;
          options.push({ shape, x, y, score });
        }
      });
      if (!options.length) return null;
      options.sort((a, b) => a.score - b.score);
      return pick(options.slice(0, 3));
    }

    function spawn(instant = false) {
      const p = plan();
      if (!p) return false;
      const color = pick(COVER_PALETTE);
      const sw = Math.max(...p.shape.map((q) => q[0])) + 1;
      p.shape.forEach(([dx, dy]) => { row(p.y + dy)[p.x + dx] = { color, pending: !instant, off: 0, glow: 0 }; });
      if (instant) return true;
      // Start above the top, a few columns off, and drift into place while falling.
      const drift = Math.round(rand(-3, 3));
      const sx = Math.max(c0, Math.min(c1 - sw + 1, p.x + drift));
      pieces.push({ cells: p.shape, color, x: sx, tx: p.x, y: H + 0.4, ty: p.y, a: 0, lo: Math.min(sx, p.x), hi: Math.max(sx, p.x) + sw - 1 });
      return true;
    }

    function land(p: Piece) {
      p.cells.forEach(([dx, dy]) => {
        const cell = at(p.tx + dx, p.ty + dy);
        if (cell) { cell.pending = false; cell.glow = 1; }
      });
      checkRows();
    }

    function checkRows() {
      if (clearing) return;
      const full: number[] = [];
      for (let r = 0; r < board.length; r++) {
        let ok = true;
        for (let c = c0; c <= c1 && ok; c++) { const cell = at(c, r); ok = !!cell && !cell.pending; }
        if (ok) full.push(r);
      }
      if (!full.length && stackHeight() > Math.max(3, Math.floor(H * M.maxFill))) {
        if (!(board[0] ?? []).some((cell) => cell?.pending)) full.push(0);
      }
      if (full.length) clearing = { rows: full, t: performance.now() };
    }

    function finishClear() {
      if (!clearing) return;
      const rows = [...clearing.rows].sort((a, b) => b - a);
      rows.forEach((r) => {
        board.splice(r, 1);
        for (let k = r; k < board.length; k++) board[k]?.forEach((cell) => { if (cell) cell.off += 1; });
        pieces.forEach((p) => { if (p.ty > r) p.ty -= 1; });
      });
      clearing = null;
      checkRows();
    }

    // Drawing.
    const bw = () => GRID.barW * scale;
    const colX = (c: number) => ox + (GRID.x0 + c * GRID.dx) * scale;
    const block = (x: number, r: number, color: string, alpha: number, glow: number) => {
      if (alpha <= 0.01) return;
      const top = floorPx - (r + 1) * blockPx;
      const bh = Math.max(1, GRID.barH * scale);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      for (let i = 0; i < B; i++) ctx.fillRect(x, top + i * GRID.dy * scale, bw(), bh);
      if (glow > 0.01) {
        ctx.globalAlpha = alpha * glow * 0.55;
        ctx.fillStyle = '#FFFFFF';
        for (let i = 0; i < B; i++) ctx.fillRect(x, top + i * GRID.dy * scale, bw(), bh);
      }
    };

    let intro = reduce ? 1 : 0;
    function draw(t: number) {
      if (!ctx || !w) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = GRID.bg;
      ctx.fillRect(0, 0, w, h);
      const bh = Math.max(1, GRID.barH * scale);
      ctx.fillStyle = GRID.base;
      for (let c = 0; c < COLS; c++) {
        const x = colX(c);
        for (let r = 0; r < GRID.rows; r++) ctx.fillRect(x, oy + (GRID.y0 + r * GRID.dy) * scale, bw(), bh);
      }
      // Clearing rows: light up, then fade.
      let flash = 0, fade = 1;
      if (clearing) {
        const e = t - clearing.t;
        flash = Math.min(1, e / M.flashMs);
        fade = e < M.flashMs ? 1 : Math.max(0, 1 - (e - M.flashMs) / M.clearMs);
      }
      const ease = (x: number) => 1 - Math.pow(1 - x, 3);
      board.forEach((cells, r) => cells?.forEach((cell, c) => {
        if (!cell || cell.pending) return;
        const isClearing = clearing?.rows.includes(r);
        block(colX(c), r + cell.off, cell.color, intro * (isClearing ? ease(fade) : 1), isClearing ? flash * fade : cell.glow);
      }));
      pieces.forEach((p) => p.cells.forEach(([dx, dy]) => block(colX(p.x + dx), p.y + dy, p.color, p.a * intro, 0)));
      ctx.globalAlpha = 1;
    }

    function step(dt: number, t: number) {
      intro = Math.min(1, intro + dt / 1.2);
      // Falling pieces: steady speed, then a soft slow-down into place.
      for (const p of [...pieces]) {
        const dist = p.y - p.ty;
        const v = Math.min(M.fallSpeed, Math.max(0.35, dist * M.settle));
        p.y = Math.max(p.ty, p.y - v * dt);
        const dx = p.tx - p.x;
        p.x = Math.abs(dx) < 0.002 ? p.tx : p.x + Math.sign(dx) * Math.min(Math.abs(dx), Math.max(0.25, Math.abs(dx) * M.glide) * dt);
        p.a = Math.min(1, p.a + dt * 2.5);
        if (p.y - p.ty < 0.002 && p.x === p.tx) {
          p.y = p.ty;
          pieces.splice(pieces.indexOf(p), 1);
          land(p);
        }
      }
      // Landed blocks: glow fades, blocks above a cleared row slide down.
      board.forEach((cells) => cells?.forEach((cell) => {
        if (!cell) return;
        cell.glow = Math.max(0, cell.glow - dt * 1.6);
        if (cell.off > 0) cell.off = Math.max(0, cell.off - Math.max(0.6, cell.off * 9) * dt);
      }));
      if (clearing && t - clearing.t >= M.flashMs + M.clearMs) finishClear();
    }

    resize();
    // A low, uneven stack to start from.
    for (let i = 0; i < (c1 - c0 + 1) * 0.9; i++) spawn(true);
    for (let r = board.length - 1; r >= 0; r--) {
      let full = true;
      for (let c = c0; c <= c1 && full; c++) full = !!at(c, r);
      if (full) board.splice(r, 1);
    }
    while (stackHeight() > Math.max(2, Math.floor(H * M.maxFill) - 1)) board.shift();
    draw(0);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.fonts?.ready.then(resize); // the title's height (and so the floor) settles once fonts load
    if (reduce) return () => ro.disconnect();

    let visible = true, raf = 0, last = 0, nextSpawn = performance.now() + 500;
    const loop = (t: number) => {
      raf = 0;
      if (!visible || document.hidden) { last = 0; return; }
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      const maxAir = Math.max(2, Math.round((c1 - c0 + 1) / M.perColumns));
      if (t >= nextSpawn && pieces.length < maxAir) {
        spawn();
        nextSpawn = t + rand(M.spawnMinMs, M.spawnMaxMs);
      }
      step(dt, t);
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
    io.observe(canvas);
    const onVis = () => { if (!document.hidden) start(); };
    document.addEventListener('visibilitychange', onVis);
    start();

    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="cover-grid" aria-hidden="true" />;
}
