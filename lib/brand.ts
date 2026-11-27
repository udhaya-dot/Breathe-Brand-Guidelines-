// Single source for brand values used by components and by the AI file.
// DRAFT palette, revised from the colours rendered on breatheesg.com (docs/colour-review.md).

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
  'Draft, revised 27 Nov 2026 against the colours rendered on breatheesg.com (docs/colour-review.md). Final values are still to be confirmed; treat names and roles as stable, hex values as provisional.';

export const COLORS = {
  // Neutrals
  ink: { name: 'Ink', hex: '#1B1B1B' },
  graphite: { name: 'Graphite', hex: '#383838' },
  stone: { name: 'Stone', hex: '#6D6D6D' },
  paper: { name: 'Paper', hex: '#FCFCFC' },
  white: { name: 'White', hex: '#FFFFFF' },
  fog: { name: 'Fog', hex: '#F8F8F8' },
  // Dark
  night: { name: 'Night', hex: '#080B12' },
  nightRaised: { name: 'Night raised', hex: '#121419' },
  lineDark: { name: 'Line on dark', hex: '#2D3036' },
  onDark: { name: 'Text on dark', hex: '#F7F7F7' },
  onDarkMuted: { name: 'Muted on dark', hex: '#DCDCDC' },
  iceText: { name: 'Ice text', hex: '#CAE3FF' },
  // Colour: the five pixel colours
  sky: { name: 'Sky', hex: '#61BDF0' },
  lightSky: { name: 'Light sky', hex: '#A6E0F7' },
  leaf: { name: 'Leaf', hex: '#78DE6B' },
  mint: { name: 'Mint', hex: '#BFF2C7' },
  lilac: { name: 'Lilac', hex: '#B599D9' },
  // Soft tints for fields
  ice: { name: 'Ice', hex: '#E8F7FC' },
  lavender: { name: 'Lavender', hex: '#C4A8D9' },
  haze: { name: 'Haze', hex: '#E7DBEE' },
  // Support
  mist: { name: 'Mist', hex: '#E6EEF0' },
  // Logo only
  logoBlue: { name: 'Logo blue', hex: '#00AEEF' },
  logoGreen: { name: 'Logo green', hex: '#39B54A' },
} as const;

export type Gradient = { name: string; angle: number; stops: [string, number][]; use: string };
const css = (g: Gradient) => `linear-gradient(${g.angle}deg, ${g.stops.map(([c, p]) => `${c} ${p}%`).join(', ')})`;
export const gradientCss = css;

/** Gradients (docs/colour-review.md, Figma 1816:5014). Built from the five pixel colours, except the logo gradient. */
export const GRADIENTS = {
  logo: { name: 'Logo gradient', angle: 135, stops: [['#00AEEF', 0], ['#39B54A', 100]], use: 'The mark only. Never on type, shapes, buttons or backgrounds.' } as Gradient,
  pixel: [
    { name: 'Sky to Leaf', angle: 90, stops: [['#61BDF0', 0], ['#78DE6B', 100]], use: 'The most used: mosaic pixels, bars, accents' },
    { name: 'Light sky to Leaf', angle: 90, stops: [['#A6E0F7', 0], ['#78DE6B', 100]], use: 'Mosaic pixels, softer' },
    { name: 'Mint to Lilac', angle: 90, stops: [['#BFF2C7', 0], ['#B599D9', 100]], use: 'Mosaic pixels' },
    { name: 'Light sky to Lilac', angle: 90, stops: [['#A6E0F7', 0], ['#B599D9', 100]], use: 'Mosaic pixels' },
    { name: 'Sky to Lilac', angle: 90, stops: [['#61BDF0', 0], ['#B599D9', 100]], use: 'Mosaic pixels' },
    { name: 'Mint to Sky', angle: 90, stops: [['#BFF2C7', 0], ['#61BDF0', 100]], use: 'Mosaic pixels' },
  ] as Gradient[],
  field: [
    { name: 'Morning', angle: 180, stops: [['#E8F7FC', 0], ['#C4A8D9', 50], ['#7DCFF5', 100]], use: 'Behind product shots and hero visuals' },
    { name: 'Daylight', angle: 180, stops: [['#76CDF5', 0], ['#74CBFC', 50], ['#C3F9C1', 75], ['#E7DBEE', 100]], use: 'Behind product shots and hero visuals' },
  ] as Gradient[],
  rules: [
    'Don’t put text on a gradient.',
    'Don’t use the logo gradient on anything but the mark.',
    'Don’t mix in colours outside the five pixel colours (Sky, Light sky, Leaf, Mint, Lilac).',
    'Don’t use more than three stops.',
  ],
};

/** Squares used by the pixel mosaic, weighted by how often they appear on the website mosaic. */
export const MOSAIC = {
  mint: ['#D0F0C8', '#C8F0C0', '#B8F0A8', '#B0F0A0', '#A8F090', '#98E878', '#E0F8D8', '#E8F0F0', '#D8F0D8'],
  sky: ['#88C8E8', '#90D0E8', '#98D8F0', '#A8E0F0', '#B0E0F0', '#C8E8F0', '#D8E8F0', '#E8F0F0', '#80C8E8'],
  mixed: ['#D0F0C8', '#C8F0C0', '#B0F0A0', '#98E878', '#E8F0F0', '#E0F0F0', '#90D0E8', '#88C8E8', '#A8E0F0', '#D8E8F0', '#E8E8F0', '#DCD6F0', '#C9B8E6', '#B599D9'],
  night: ['#080B12', '#121419', '#16202A', '#1A2A22', '#1E4A2A', '#245A34', '#0E3A52', '#123247', '#080B12', '#080B12'],
};

export const EASE = {
  arrive: 'cubic-bezier(0, .01, .38, .95)',
  glide: 'cubic-bezier(.77, 0, .175, 1)',
};
