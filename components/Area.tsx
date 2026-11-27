'use client';
import { useInView } from './useInView';

/** A guide section. Fades and rises 32px when it enters view; its tiles and bento blocks animate after. */
export default function Area({ id, children }: { id: string; children: React.ReactNode }) {
  const [ref, on] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} id={id} className={`g-area ${on ? 'is-in' : ''}`} data-section>
      {children}
    </div>
  );
}
