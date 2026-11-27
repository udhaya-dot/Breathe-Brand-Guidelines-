import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PAGES, getPage } from '@/content';
import PageView from '@/components/PageView';
import { SITE } from '@/lib/brand';

export const dynamicParams = false;
export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPage(slug);
  if (!p) return {};
  return {
    title: `${p.title}: Breathe ESG brand guidelines`,
    description: p.description,
    alternates: { canonical: `${SITE.url}/${p.slug}`, types: { 'text/markdown': `/${p.slug}.md` } },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPage(slug);
  if (!p) notFound();
  return <PageView page={p} />;
}
