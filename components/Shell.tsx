'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { NavPage, SearchItem } from '@/lib/nav';
import Mark from './Mark';

const fmt = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export default function Shell({ nav, index, updated, children }: { nav: NavPage[]; index: SearchItem[]; updated: string; children: React.ReactNode }) {
  const path = usePathname();
  const slug = (path || '/').replace(/^\//, '').split('/')[0] || 'introduction';
  const current = nav.find((n) => n.slug === slug);
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [dark, setDark] = useState(false);

  useEffect(() => { document.body.classList.add('g-live'); }, []);
  useEffect(() => { setMobile(false); setActive(null); }, [path]);

  // Scroll spy: the section nearest the top of the viewport is "on".
  useEffect(() => {
    const onScroll = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
      let cur: string | null = els[0]?.id ?? null;
      for (const el of els) if (el.getBoundingClientRect().top < window.innerHeight * 0.35) cur = el.id;
      setActive(cur);
      const hero = document.querySelector<HTMLElement>('[data-hero]');
      setDark(!!hero && hero.dataset.dark === '1' && hero.getBoundingClientRect().bottom > window.innerHeight - 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch((s) => !s); }
      if (e.key === 'Escape') { setSearch(false); setMobile(false); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  return (
    <div className={`shell ${collapsed ? 'collapsed' : ''} ${mobile ? 'mobile-open' : ''}`} onClick={(e) => { if (mobile && (e.target as HTMLElement).classList.contains('shell')) setMobile(false); }}>
      <aside className="side">
        <div className="side-top">
          <Link href="/introduction" className="brand-link">
            <Mark size={28} mono="#1B1B1B" />
            <span style={{ minWidth: 0 }}>
              <span className="brand-name">Breathe ESG</span>
              <span className="brand-sub">Brand guidelines</span>
            </span>
          </Link>
          <button className="icon-btn trans" aria-label="Hide sidebar" onClick={() => (window.innerWidth <= 900 ? setMobile(false) : setCollapsed(true))}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="2" y="2.5" width="12" height="11" rx="2" /><path d="M6 2.5v11" /></svg>
          </button>
        </div>
        <button className="search-btn trans" onClick={() => setSearch(true)}>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="7" cy="7" r="4.6" /><path d="m10.5 10.5 3.2 3.2" strokeLinecap="round" /></svg>
          <span style={{ flex: 1, textAlign: 'left' }}>Search</span>
        </button>
        <nav className="nav">
          {nav.map((n) => {
            const on = n.slug === slug;
            return (
              <div key={n.slug}>
                <Link href={`/${n.slug}`} className={`nav-item trans ${on ? 'active' : ''}`}>{n.title}</Link>
                {on && (
                  <div className="nav-sub">
                    {n.sections.map((s) => (
                      <a key={s.id} href={`#${s.id}`} className={`trans ${active === s.id ? 'on' : ''}`}>{s.title}</a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="side-foot">Updated {fmt(updated)}</div>
      </aside>

      <main className="main">{children}</main>

      <button className="g-liquid glass" data-tone={dark ? 'dark' : 'light'} onClick={() => setCollapsed(false)} aria-label="Show sidebar">
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="2" y="2.5" width="12" height="11" rx="2" /><path d="M6 2.5v11" /></svg>
        <span className="dim">Breathe ESG</span>
        <span className="sep">/</span>
        <span>{current?.title ?? 'Brand guidelines'}</span>
      </button>

      <button className="menu-fab glass" data-tone={dark ? 'dark' : 'light'} aria-label="Open menu" onClick={() => setMobile(true)}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M3 6h12M3 12h12" /></svg>
      </button>

      {search && <Search index={index} onClose={() => setSearch(false)} />}
    </div>
  );
}

function Search({ index, onClose }: { index: SearchItem[]; onClose: () => void }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { input.current?.focus(); }, []);
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    const list = t ? index.filter((i) => (i.title + ' ' + (i.snippet ?? '') + ' ' + (i.where ?? '')).toLowerCase().includes(t)) : index.filter((i) => i.group === 'Pages');
    const order = ['Downloads', 'Pages', 'In the guide'];
    return list.sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group)).slice(0, 40);
  }, [q, index]);
  const go = (i: SearchItem) => { onClose(); window.location.href = i.href; };
  const snip = (s: string | undefined) => {
    if (!s) return '';
    const t = q.trim().toLowerCase();
    const at = t ? s.toLowerCase().indexOf(t) : -1;
    return at > 30 ? '…' + s.slice(at - 24) : s;
  };
  let lastGroup = '';
  return (
    <div className="k-scrim" onClick={onClose}>
      <div className="k-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Search the guide">
        <div className="k-input">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#707070" strokeWidth="1.4"><circle cx="7" cy="7" r="4.6" /><path d="m10.5 10.5 3.2 3.2" strokeLinecap="round" /></svg>
          <input ref={input} value={q} placeholder="Search the guide" onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
              if (e.key === 'Enter' && results[sel]) go(results[sel]);
            }} />
          <button className="icon-btn" onClick={onClose} aria-label="Close search">
            <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><path d="m3 3 8 8M11 3l-8 8" /></svg>
          </button>
        </div>
        <div className="k-list">
          {results.length === 0 && <div className="k-empty">Nothing found for “{q}”.</div>}
          {results.map((r, i) => {
            const head = r.group !== lastGroup ? <div className="k-group">{r.group}</div> : null;
            lastGroup = r.group;
            return (
              <div key={r.href + r.title + i}>
                {head}
                <button className={`k-item ${i === sel ? 'sel' : ''}`} onMouseEnter={() => setSel(i)} onClick={() => go(r)}>
                  <span style={{ flexShrink: 0 }}>{r.title}</span>
                  {r.group !== 'Pages' && <span className="snip">{snip(r.snippet)}</span>}
                  {r.where && <span className="where">{r.where}</span>}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
