'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Headline reveal: each line slides up from a mask, 90ms apart, on the Glide curve. */
export default function LineReveal({ text, as: Tag = 'h1', className = '', style }: { text: string; as?: 'h1' | 'h2' | 'div'; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, set] = useState(false);
  useIso(() => {
    const el = ref.current;
    if (!el) return;
    const mark = () => {
      let line = -1, top: number | null = null;
      el.querySelectorAll<HTMLElement>('.g-word').forEach((w) => {
        if (top === null || Math.abs(w.offsetTop - top) > 2) line++;
        top = w.offsetTop;
        w.style.setProperty('--line-i', String(line));
      });
    };
    mark();
    const ro = new ResizeObserver(mark);
    ro.observe(el);
    document.fonts?.ready.then(mark);
    return () => ro.disconnect();
  }, [text]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { set(true); io.disconnect(); } }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const words = text.split(' ');
  return (
    // @ts-expect-error polymorphic ref
    <Tag ref={ref} aria-label={text} className={`g-reveal ${inView ? 'is-in' : ''} ${className}`} style={style}>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <span className="g-word"><span className="g-word-in">{w}</span></span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
