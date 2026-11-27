import { PAGES } from '@/content';

export type NavPage = { slug: string; title: string; sections: { id: string; title: string }[] };
export type SearchItem = { group: 'Downloads' | 'Pages' | 'In the guide'; title: string; snippet?: string; href: string; where?: string };

export const NAV: NavPage[] = PAGES.map((p) => ({ slug: p.slug, title: p.title, sections: p.sections.filter((s) => s.nav !== false).map((s) => ({ id: s.id, title: s.title })) }));

export function searchIndex(): SearchItem[] {
  const items: SearchItem[] = [];
  for (const p of PAGES) {
    items.push({ group: 'Pages', title: p.title, snippet: p.description, href: `/${p.slug}` });
    for (const s of p.sections) {
      const lead = s.blocks?.find((b) => b.type === 'lead') as { text?: string } | undefined;
      items.push({ group: 'In the guide', title: s.title, snippet: (s.text ?? lead?.text ?? '').replace(/\n+/g, ' '), href: `/${p.slug}#${s.id}`, where: p.title });
      for (const b of s.blocks ?? []) {
        if (b.type === 'downloads') for (const f of b.files) items.push({ group: 'Downloads', title: f.name, snippet: f.kind, href: f.href ?? `/${p.slug}#${s.id}`, where: p.title });
      }
    }
  }
  return items;
}
