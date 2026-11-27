import Link from 'next/link';
import type { Page } from '@/lib/types';
import { PAGES } from '@/content';
import { SITE } from '@/lib/brand';
import { isDark } from '@/lib/contrast';
import Area from './Area';
import BlockView from './Blocks';
import LineReveal from './LineReveal';
import Mosaic from './Mosaic';
import { Lockup } from './Mark';

const RIGHT = new Set(['numbered', 'list']);
const fmtLong = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

function Paragraphs({ text }: { text: string }) {
  return <div className="sec-text">{text.split(/\n\n+/).map((t, i) => <p key={i}>{t}</p>)}</div>;
}

export default function PageView({ page }: { page: Page }) {
  const i = PAGES.findIndex((p) => p.slug === page.slug);
  const prev = PAGES[i - 1];
  const next = PAGES[i + 1];
  const dark = isDark(page.hero.bg);
  const isIntro = page.slug === 'introduction';
  const noHero = page.slug === 'resources';

  return (
    <article>
      {isIntro ? (
        <header className="cover" data-hero data-dark="0" style={{ background: '#EEF3F3', color: '#1B1B1B' }}>
          <div className="mosaic-bg"><Mosaic tone="mixed" seed="cover" cols={36} rows={24} /></div>
          <div className="hero-wash" style={{ background: 'linear-gradient(180deg, rgba(238,243,243,.85) 0%, rgba(238,243,243,0) 14%, rgba(238,243,243,0) 35%, rgba(238,243,243,.92) 88%)' }} />
          <div className="cover-top">
            <Lockup color="#1B1B1B" size={18} />
            <span className="mono" style={{ fontSize: 13, opacity: 0.8, paddingTop: 6 }}>Updated {fmtLong(SITE.updated)}</span>
          </div>
          <LineReveal className="cover-title" text="Brand Guidelines" />
        </header>
      ) : noHero ? null : (
        <header className="hero" data-hero data-dark={dark ? '1' : '0'} style={{ background: page.hero.bg, color: page.hero.fg }}>
          {page.hero.mosaic && (
            <>
              <div className="mosaic-bg"><Mosaic tone={page.hero.mosaic} seed={page.slug} cols={36} rows={14} /></div>
              <div className="hero-wash" style={{ background: dark ? 'linear-gradient(180deg, transparent 30%, rgba(15,17,23,.85))' : `linear-gradient(180deg, transparent 25%, ${page.hero.bg}ee 85%)` }} />
            </>
          )}
          <LineReveal className="hero-title" text={page.title} />
        </header>
      )}

      <div className="page-body" style={noHero ? { paddingTop: 32 } : undefined}>
        {page.sections.map((s) => {
          const lead = s.blocks?.find((b) => b.type === 'lead') as { label: string; text: string } | undefined;
          const right = (s.blocks ?? []).filter((b) => RIGHT.has(b.type));
          const full = (s.blocks ?? []).filter((b) => !RIGHT.has(b.type) && b.type !== 'lead');
          return (
            <Area key={s.id} id={s.id}>
              {lead ? (
                <div>
                  <div className="lead-label">{lead.label}</div>
                  <p className="lead-text">{lead.text}</p>
                </div>
              ) : (
                <div className="sec-head">
                  <h2 className="sec-title">{s.title}</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                    {s.text && <Paragraphs text={s.text} />}
                    {right.map((b, n) => <BlockView key={n} b={b} sid={s.id} />)}
                  </div>
                </div>
              )}
              {lead && right.length > 0 && (
                <div className="sec-head" style={{ marginTop: 40 }}><div /><div>{right.map((b, n) => <BlockView key={n} b={b} sid={s.id} />)}</div></div>
              )}
              {full.length > 0 && (
                <div className="blocks">{full.map((b, n) => <BlockView key={n} b={b} sid={s.id} />)}</div>
              )}
            </Area>
          );
        })}
      </div>

      <nav className="foot-nav" aria-label="Pages">
        {prev ? (
          <Link href={`/${prev.slug}`}><span className="t">{prev.title}</span><span>←</span></Link>
        ) : <span style={{ background: 'var(--tile)' }} />}
        {next ? (
          <Link href={`/${next.slug}`} className="end"><span className="t">{next.title}</span><span>→</span></Link>
        ) : <span style={{ background: 'var(--tile-2)' }} />}
      </nav>
    </article>
  );
}
