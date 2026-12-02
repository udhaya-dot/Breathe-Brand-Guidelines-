import type { Metadata } from 'next';
import Forward from '@/components/Forward';
import { SITE } from '@/lib/brand';

// The Social media page was removed. Old links land on the home page.
export const metadata: Metadata = {
  title: 'Breathe ESG brand guidelines',
  alternates: { canonical: SITE.url },
  robots: { index: false, follow: true },
};

export default function SocialMediaRedirect() {
  return <Forward to="/" message="Social media is no longer part of the guide." label="Go to the brand guidelines" />;
}
