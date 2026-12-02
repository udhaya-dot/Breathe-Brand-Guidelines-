import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import Shell from '@/components/Shell';
import { NAV, searchIndex } from '@/lib/nav';
import { SITE } from '@/lib/brand';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Breathe ESG brand guidelines',
  description: 'How the Breathe ESG brand looks, sounds and writes: logo, colour, type, visual identity, data visualisation, language and decks.',
  openGraph: { title: 'Breathe ESG brand guidelines', description: 'How the Breathe ESG brand looks, sounds and writes.', siteName: 'Breathe ESG' },
  alternates: { types: { 'text/markdown': '/brand.md' } },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f6f6f6' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body style={{ ['--font-sans' as string]: 'var(--font-geist-sans)', ['--font-mono' as string]: 'var(--font-geist-mono)' } as React.CSSProperties}>
        <Shell nav={NAV} index={searchIndex()} updated={SITE.updated}>{children}</Shell>
      </body>
    </html>
  );
}
