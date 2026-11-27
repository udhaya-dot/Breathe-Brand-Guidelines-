// Single source for brand values used by components and by the AI file.
// DRAFT palette: sampled from breatheesg.com (text colours from the site CSS,
// greens and blues from the homepage mosaic). Replace when the palette is decided.

export const SITE = {
  name: 'Breathe ESG',
  guideName: 'Brand guidelines',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://breathe-brand-guide-rho.vercel.app',
  updated: '2026-11-27',
  contact: 'the brand team',
  website: 'https://www.breatheesg.com',
};

/** Cover artwork for the Introduction. Paste the image URL (Cloudinary or /files/...) here.
 * Design it at 2400 × 1800 (4:3). See the cover spec in CLAUDE.md. Empty = plain ground. */
export const COVER_IMAGE = '';
export const COVER_IMAGE_MOBILE = '';

export const PALETTE_STATUS =
  'Draft. Sampled from breatheesg.com. Final values are still being decided; treat names and roles as stable, hex values as provisional.';

export const COLORS = {
  ink: { name: 'Ink', hex: '#1B1B1B' },
  graphite: { name: 'Graphite', hex: '#383838' },
  stone: { name: 'Stone', hex: '#6D6D6D' },
  paper: { name: 'Paper', hex: '#FFFFFF' },
  fog: { name: 'Fog', hex: '#F4F4F2' },
  mint: { name: 'Mint', hex: '#D3F2CB' },
  leaf: { name: 'Leaf', hex: '#A6E890' },
  forest: { name: 'Forest', hex: '#1E4A2A' },
  ice: { name: 'Ice', hex: '#DCF4FC' },
  sky: { name: 'Sky', hex: '#8FCFE8' },
  depth: { name: 'Depth', hex: '#0E3A52' },
  mist: { name: 'Mist', hex: '#E6EEF0' },
  night: { name: 'Night', hex: '#0F1117' },
} as const;

/** Squares used by the pixel mosaic, weighted by how often they appear on the website mosaic. */
export const MOSAIC = {
  mint: ['#D0F0C8', '#C8F0C0', '#B8F0A8', '#B0F0A0', '#A8F090', '#98E878', '#E0F8D8', '#E8F0F0', '#D8F0D8'],
  sky: ['#88C8E8', '#90D0E8', '#98D8F0', '#A8E0F0', '#B0E0F0', '#C8E8F0', '#D8E8F0', '#E8F0F0', '#80C8E8'],
  mixed: ['#D0F0C8', '#C8F0C0', '#B0F0A0', '#98E878', '#E8F0F0', '#E0F0F0', '#90D0E8', '#88C8E8', '#A8E0F0', '#D8E8F0', '#E8E8F0', '#DCD6F0'],
  night: ['#0F1117', '#13171D', '#16202A', '#1A2A22', '#1E4A2A', '#245A34', '#0E3A52', '#123247', '#0F1117', '#0F1117'],
};

export const EASE = {
  arrive: 'cubic-bezier(0, .01, .38, .95)',
  glide: 'cubic-bezier(.77, 0, .175, 1)',
};
