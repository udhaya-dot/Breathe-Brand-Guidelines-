import type { Metadata } from 'next';
import Forward from '@/components/Forward';
import { SITE } from '@/lib/brand';

// The Graphics page is now Visual identity. It is not in the sidebar or search.
export const metadata: Metadata = {
  title: 'Visual identity: Breathe ESG brand guidelines',
  alternates: { canonical: `${SITE.url}/visual-identity` },
  robots: { index: false, follow: true },
};

export default function GraphicsRedirect() {
  return <Forward to="/visual-identity" message="Graphics is now" label="Visual identity" />;
}
