'use client';
import { useEffect, useRef, useState } from 'react';

/** Fires once when the element enters the viewport. Same trigger Joisti uses. */
export function useInView<T extends Element>(opts: IntersectionObserverInit = { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) {
  const ref = useRef<T | null>(null);
  const [inView, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { set(true); io.disconnect(); }
    }, opts);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, inView] as const;
}
