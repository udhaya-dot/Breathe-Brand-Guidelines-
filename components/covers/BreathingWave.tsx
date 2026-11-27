'use client';

import { useEffect, useRef } from 'react';
import { BREATH as S, COVER_PALETTE, GRID } from '@/lib/coverGrid';

/*
 * Breathing wave: the bar grid breathes.
 * Every breath draws a different shape (soft clouds, rings, diagonal waves or a bloom), with its own length and depth. On the out-breath the shape
 * morphs into the next one. Colours drift slowly across the grid (greens, blues, lilacs),
 * so bars change colour over time, and a few bars sparkle at the top of each breath.
 * The area behind the title stays dark. Pauses off screen and in hidden tabs;
 * reduced motion shows a single still frame.
 */

const hash3 = (x: number, y: number, s: number) => {
  let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

// Smooth value noise (two layers), roughly 0..1.
function noise(x: number, y: number, seed: number) {
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const layer = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = smooth(x - xi), yf = smooth(y - yi);
    const a = hash3(xi, yi, seed), b = hash3(xi + 1, yi, seed), c = hash3(xi, yi + 1, seed), d = hash3(xi + 1, yi + 1, seed);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
  return layer(x, y) * 0.7 + layer(x * 2.1 + 17.3, y * 2.1 + 5.1) * 0.3;
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const rand = (a: number, b: number) => a + Math.random() * (b - a);

// Arrive, the site's main curve: cubic-bezier(0, .01, .38, .95) (docs/joisti-reference.md).
function arrive(x: number) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const [x1, y1, x2, y2] = [0, 0.01, 0.38, 0.95];
  const bx = (t: number) => ((1 - 3 * x2 + 3 * x1) * t + (3 * x2 - 6 * x1)) * t * t + 3 * x1 * t;
  const by = (t: number) => ((1 - 3 * y2 + 3 * y1) * t + (3 * y2 - 6 * y1)) * t * t + 3 * y1 * t;
  let lo = 0, hi = 1, t = x;
  for (let i = 0; i < 20; i++) { t = (lo + hi) / 2; if (bx(t) < x) lo = t; else hi = t; }
  return by(t);
}

// Palette sorted by hue (green → teal → blue → lilac), so neighbours blend nicely.
const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const hue = ([r, g, b]: number[]) => {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  if (mx === mn) return 0;
  const d = mx - mn;
  const hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (hh * 60 + 360) % 360;
};
const RAMP = [...new Set(COVER_PALETTE)].map(hex).sort((a, b) => hue(a) - hue(b));

type Kind = 'clouds' | 'rings' | 'diagonal' | 'bloom';
// The user's chosen four. (Tiles, rising columns and sparkles were tried and removed.)
const KINDS: Kind[] = ['clouds', 'rings', 'diagonal', 'bloom'];
type Breath = {
  start: number; dur: number; depth: number; kind: Kind; seed: number;
  size: number; angle: number; fx: number; fy: number; hueShift: number;
};

export default function BreathingWave() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { cols, rows } = GRID;
    const t0 = performance.now();

    // The breaths, made as we go. Each one differs from the one before.
    const breaths: Breath[] = [];
    const makeBreath = (start: number): Breath => {
      const prev = breaths[breaths.length - 1];
      let kind = KINDS[Math.floor(Math.random() * KINDS.length)];
      while (prev && kind === prev.kind) kind = KINDS[Math.floor(Math.random() * KINDS.length)];
      return {
        start, kind,
        dur: rand(S.cycleMinMs, S.cycleMaxMs),
        depth: rand(S.depthMin, S.depthMax),
        seed: Math.floor(Math.random() * 1e6),
        size: rand(380, 720),
        angle: rand(0, Math.PI),
        fx: rand(0.15, 0.85), fy: rand(0.1, 0.6),
        hueShift: Math.random(),
      };
    };
    breaths.push(makeBreath(t0));
    const breathAt = (t: number) => {
      // Always keep the next breath ready, so the current one can morph into it.
      while (t >= breaths[breaths.length - 1].start) {
        const last = breaths[breaths.length - 1];
        breaths.push(makeBreath(last.start + last.dur));
        if (breaths.length > 8) breaths.shift();
      }
      for (let i = breaths.length - 1; i >= 0; i--) if (t >= breaths[i].start) return i;
      return 0;
    };

    let w = 0, h = 0, scale = 1, ox = 0, oy = 0, ratio = 1;
    let titleTop = 0, titleLeft = 0, titleRight = 0, cx = 0, cy = 0, maxD = 1;
    // One box per word of the title, so the dark area follows the words (not one big rectangle).
    let words: { l: number; t: number; r: number; b: number }[] = [];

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
      const title = canvas.parentElement?.querySelector<HTMLElement>('.cover-title');
      titleTop = title ? title.offsetTop : h * 0.62;
      // Where the title text actually ends on the right (the heading box itself is full width).
      titleLeft = title ? title.offsetLeft : 0;
      titleRight = titleLeft;
      words = [];
      title?.querySelectorAll<HTMLElement>('.g-word').forEach((el) => {
        let x = el.offsetLeft, y = el.offsetTop, p = el.offsetParent as HTMLElement | null;
        while (p && p !== title && p !== canvas.parentElement) { x += p.offsetLeft; y += p.offsetTop; p = p.offsetParent as HTMLElement | null; }
        if (p === title) { x += title.offsetLeft; y += title.offsetTop; }
        // Trim the empty space above and below the letters a little.
        const hh = el.offsetHeight;
        words.push({ l: x, t: y + hh * 0.12, r: x + el.offsetWidth, b: y + hh * 0.95 });
        titleRight = Math.max(titleRight, x + el.offsetWidth);
      });
      if (titleRight <= titleLeft) titleRight = w * 0.6;
      // The breath spreads from the middle of the space above the title.
      cx = w * 0.55;
      cy = titleTop * 0.45;
      maxD = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
      draw(reduce ? t0 + 3600 : performance.now());
    };

    // The shape of one breath at a bar, roughly 0..1 (higher = lights up sooner).
    function shape(b: Breath, ax: number, ay: number, time: number) {
      const n = noise(ax / b.size + time * S.drift, ay / b.size - time * S.drift * 0.6, b.seed);
      const px = b.fx * GRID.width, py = b.fy * GRID.height;
      switch (b.kind) {
        case 'clouds':
          return n;
        case 'rings': {
          const d = Math.hypot(ax - px, ay - py);
          return 0.55 * (0.5 + 0.5 * Math.cos((d / b.size) * Math.PI * 2)) + 0.45 * n;
        }
        case 'diagonal': {
          const u = ax * Math.cos(b.angle) + ay * Math.sin(b.angle);
          return 0.55 * (0.5 + 0.5 * Math.sin((u / b.size) * Math.PI * 2)) + 0.45 * n;
        }
        case 'bloom': {
          const d = Math.hypot(ax - px, ay - py) / (GRID.width * 0.55);
          return 0.65 * (1 - Math.min(1, d)) + 0.35 * n;
        }
      }
    }

    function colourAt(ax: number, ay: number, time: number, shift: number) {
      let v = noise(ax / S.colourSize + time * S.colourDrift, ay / S.colourSize + 40 - time * S.colourDrift * 0.7, 99) * 1.6 - 0.3 + shift;
      v = ((v % 2) + 2) % 2;
      v = v > 1 ? 2 - v : v; // back and forth along the ramp, no jump at the ends
      const p = v * (RAMP.length - 1), i = Math.floor(p), f = p - i;
      const a = RAMP[i], b = RAMP[Math.min(RAMP.length - 1, i + 1)];
      return `rgb(${Math.round(a[0] + (b[0] - a[0]) * f)},${Math.round(a[1] + (b[1] - a[1]) * f)},${Math.round(a[2] + (b[2] - a[2]) * f)})`;
    }

    function draw(t: number) {
      if (!ctx || !w) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = GRID.bg;
      ctx.fillRect(0, 0, w, h);
      const bw = GRID.barW * scale, bh = Math.max(1, GRID.barH * scale);
      const time = (t - t0) / 1000;
      const ease = reduce ? 1 : arrive((t - t0) / 1000); // fade-in on load: 1s Arrive, per the motion spec
      breathAt(t); // make sure upcoming breaths exist

      for (let c = 0; c < cols; c++) {
        const ax = GRID.x0 + c * GRID.dx;
        const x = ox + ax * scale;
        if (x + bw < 0 || x > w) continue;
        for (let r = 0; r < rows; r++) {
          const ay = GRID.y0 + r * GRID.dy;
          const y = oy + ay * scale;
          if (y + bh < 0 || y > h) continue;
          // Faint base bar.
          ctx.globalAlpha = 1;
          ctx.fillStyle = GRID.base;
          ctx.fillRect(x, y, bw, bh);

          // Keep the area behind the title text dark.
          // Distance from this bar to the nearest word, with an uneven, slowly shifting edge.
          let out = Infinity;
          for (const wd of words) out = Math.min(out, Math.max(wd.l - (x + bw), x - wd.r, wd.t - (y + bh), y - wd.b, 0));
          if (!words.length) out = Math.max(titleLeft - (x + bw), x - titleRight, titleTop - (y + bh), 0);
          // The uneven edge only ever widens the dark area; it never lets colour in over the words.
          out = Math.max(0, out - noise(ax / 260 + time * 0.02, ay / 260, 31) * S.titleWobble);
          const behindTitle = 1 - smoothstep(0, S.titleFade, out);
          // Behind the words: only a few bars, very faint.
          const leak = hash3(c, r, 7) < S.titleLeakShare ? S.titleLeak : 0;
          if (behindTitle > 0.98 && leak === 0) continue;

          // The breath reaches this bar a little later the further it is from the centre.
          const local = t - (Math.hypot(x - cx, y - cy) / maxD) * S.spreadMs;
          const k = breathAt(Math.max(t0, local));
          const b = breaths[k];
          const p = Math.min(1, Math.max(0, (local - b.start) / b.dur));
          const breath = 0.5 - 0.5 * Math.cos(p * Math.PI * 2); // 0 = out, 1 = in

          // This breath's shape; late in the out-breath it morphs into the next one.
          let n = shape(b, ax, ay, time);
          let depth = b.depth, shift = b.hueShift;
          const m = smoothstep(1 - S.morph, 1, p);
          if (m > 0) {
            const nb = breaths[k + 1] ?? b;
            n += (shape(nb, ax, ay, time) - n) * m;
            depth += (nb.depth - depth) * m;
            shift += (nb.hueShift - shift) * m;
          }
          // Beside the title (bottom right) gets a little extra colour.
          if (y > titleTop - 24 && x > titleRight) n += S.cornerBoost * smoothstep(0, S.titleFade * 2, x - titleRight);

          const share = S.fullOut + (depth - S.fullOut) * (reduce ? 0.8 : breath);
          const cut = 0.82 - share * 0.75;
          let a = smoothstep(cut - 0.12, cut + 0.16, n) * (0.5 + 0.3 * breath);
          a *= (1 - behindTitle * (1 - leak)) * ease;
          if (a < 0.02) continue;
          ctx.globalAlpha = a;
          ctx.fillStyle = colourAt(ax, ay, time, shift);
          ctx.fillRect(x, y, bw, bh);

          // A few bars sparkle briefly around the top of the breath.
          if (!reduce && hash3(c, r, b.seed) < S.twinkle) {
            const at = 0.38 + hash3(r, c, b.seed) * 0.24;
            const s = Math.max(0, 1 - Math.abs(p - at) / 0.06);
            if (s > 0) {
              ctx.globalAlpha = a * s * s * 0.85;
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(x, y, bw, bh);
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.fonts?.ready.then(resize);
    if (reduce) return () => ro.disconnect();

    let visible = true, raf = 0;
    const loop = (t: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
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
