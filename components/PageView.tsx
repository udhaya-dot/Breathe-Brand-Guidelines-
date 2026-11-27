import Link from 'next/link';
import type { Page } from '@/lib/types';
import { PAGES } from '@/content';
import { COVER_IMAGE, COVER_IMAGE_MOBILE, SITE } from '@/lib/brand';
import { isDark } from '@/lib/contrast';
import Area from './Area';
import BlockView from './Blocks';
import LineReveal from './LineReveal';
import Mosaic from './Mosaic';
import { Lockup } from './Mark';

const RIGHT = new Set(['numbered', 'list']);
const fmtLong = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

// Plain text with URLs turned into links (Joisti's For AI row links the brand file inline).
function Linked({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+?)(?=[.,]?(?:\s|$))/g);
  return <>{parts.map((t, i) => (i % 2 ? <a key={i} href={t} className="inline-link">{t.replace(/^https?:\/\//, '')}</a> : t))}</>;
}

function Paragraphs({ text }: { text: string }) {
  return <div className="sec-text">{text.split(/\n\n+/).map((t, i) => <p key={i}><Linked text={t} /></p>)}</div>;
}

export default function PageView({ page }: { page: Page }) {
  const i = PAGES.findIndex((p) => p.slug === page.slug);
  const prev = PAGES[i - 1];
  const next = PAGES[i + 1];
  const dark = isDark(page.hero.bg);
  const isIntro = page.slug === 'introduction';
  const noHero = page.slug === 'resources';

  return (
    <article className="g-scale">
      {isIntro ? (
        <header className="cover" data-hero data-dark="0" style={{ background: '#EEF3F3', color: '#1B1B1B' }}>
          {COVER_IMAGE && (
            <picture>
              {COVER_IMAGE_MOBILE && <source media="(max-width: 767px)" srcSet={COVER_IMAGE_MOBILE} />}
              <img className="cover-img" src={COVER_IMAGE} alt="" />
            </picture>
          )}
          <div className="cover-top">
            <Lockup color="#1B1B1B" size={18} />
            <span style={{ fontSize: 13, opacity: 0.8, paddingTop: 6 }}>Updated {fmtLong(SITE.updated)}</span>
          </div>
          <LineReveal className="cover-title" text="Brand Guidelines" />
        </header>
      ) : noHero ? null : (
        <header className="hero" data-hero data-dark={dark ? '1' : '0'} style={{ background: page.hero.bg, color: page.hero.fg }}>
          {page.hero.mosaic && <div className="mosaic-bg"><Mosaic tone={page.hero.mosaic} seed={page.slug} cols={16} rows={6} /></div>}
          <LineReveal className="hero-title" text={page.title} />
        </header>
      )}

      <div className={`page-body ${noHero ? 'no-hero' : ''}`}>
        {page.sections.map((s) => {
          const lead = s.blocks?.find((b) => b.type === 'lead') as { label: string; text: string } | undefined;
          const right = (s.blocks ?? []).filter((b) => RIGHT.has(b.type));
          const full = (s.blocks ?? []).filter((b) => !RIGHT.has(b.type) && b.type !== 'lead');
          return (
            <Area key={s.id} id={s.id}>
              <div className="g-row">
                {lead ? (
                  <div>
                    <div className="lead-label">{lead.label}</div>
                    <p className="lead-text">{lead.text}</p>
                  </div>
                ) : (
                  <div className="sec-head">
                    <h2 className="sec-title">{s.title}</h2>
                    <div className="right-col" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                      {s.text && <Paragraphs text={s.text} />}
                      {right.map((b, n) => <BlockView key={n} b={b} sid={s.id} />)}
                    </div>
                  </div>
                )}
                {lead && right.length > 0 && (
                  <div className="sec-head" style={{ marginTop: 40 }}><div /><div className="right-col">{right.map((b, n) => <BlockView key={n} b={b} sid={s.id} />)}</div></div>
                )}
              </div>
              {full.length > 0 && (
                <div className="showcase">{full.map((b, n) => <BlockView key={n} b={b} sid={s.id} />)}</div>
              )}
            </Area>
          );
        })}
      </div>

      <nav className="foot-nav" aria-label="Pages">
        {prev ? (
          <Link href={`/${prev.slug}`} className="pager"><span className="t">{prev.title}</span><span>←</span></Link>
        ) : <span className="pager" />}
        {next ? (
          <Link href={`/${next.slug}`} className="pager end"><span className="t">{next.title}</span><span>→</span></Link>
        ) : <span className="pager" />}
      </nav>
    </article>
  );
}
