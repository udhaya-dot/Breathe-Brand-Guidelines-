import type { Page } from '@/lib/types';
import { COLORS, SITE } from '@/lib/brand';

const F = (f: string) => `${SITE.url}/files/logo/${f}`;

const page: Page = {
  slug: 'logo',
  title: 'Logo',
  description: 'The Breathe ESG logo, its versions, clearspace, colours and misuse.',
  hero: { bg: COLORS.fog.hex, fg: COLORS.ink.hex },
  sections: [
    {
      id: 'construction',
      title: 'Construction',
      text: 'The logo is the mark and the BREATHE ESG wordmark, side by side. The mark is a stylised B, filled with our gradient from blue (#00AEEF) to green (#39B54A); the wordmark is set in capitals and drawn to sit on the same baseline. Always use the files from this guide; never redraw or rebuild either part.',
      blocks: [{ type: 'logo-construction' }],
      ai: `Logo files (SVG). Primary, colour: ${F('breathe-esg-logo.svg')}. Colour mark with white wordmark, for dark grounds: ${F('breathe-esg-logo-white.svg')}. All black: ${F('breathe-esg-logo-black.svg')}. All white: ${F('breathe-esg-logo-mono-white.svg')}. Mark: ${F('breathe-esg-mark.svg')}. Wordmark: ${F('breathe-esg-wordmark-black.svg')}. Mark gradient: #00AEEF to #39B54A. Never redraw the logo; place the file.`,
    },
    {
      id: 'logos',
      title: 'Logos',
      text: 'The primary logo pairs the mark with the wordmark: use it first, wherever there is room. The mark stands alone only where Breathe ESG is already clear, such as an app icon, a favicon or a social avatar.',
      blocks: [{ type: 'logo-tiles' }],
    },
    {
      id: 'clearspace',
      title: 'Clearspace',
      text: 'Give the logo room to breathe. Keep a clear area equal to half the height of the mark on every side, and never let type, photographs, other logos or the edge of the format cross into it. On screen, never set the primary logo smaller than 96px wide.',
      blocks: [{ type: 'clearspace' }],
    },
    {
      id: 'logo-colors',
      title: 'Logo colours',
      text: 'Use the colour logo wherever you can: the gradient mark with an Ink wordmark on light grounds, or a Paper wordmark on dark grounds. When only one colour is possible, use the all-black or all-white version.',
      blocks: [
        {
          type: 'logo-on-colors',
          pairs: [
            { bg: COLORS.paper.hex, fg: COLORS.ink.hex, name: 'Ink on Paper' },
            { bg: COLORS.fog.hex, fg: COLORS.ink.hex, name: 'Ink on Fog' },
            { bg: COLORS.mint.hex, fg: COLORS.ink.hex, name: 'Ink on Mint' },
            { bg: COLORS.ice.hex, fg: COLORS.ink.hex, name: 'Ink on Ice' },
            { bg: COLORS.night.hex, fg: COLORS.paper.hex, name: 'Paper on Night' },
            { bg: COLORS.depth.hex, fg: COLORS.paper.hex, name: 'Paper on Depth' },
          ],
        },
      ],
    },
    {
      id: 'misuse',
      title: 'Misuse',
      text: 'Keep the logo as it was drawn. These are the mistakes we see most often.',
      blocks: [
        {
          type: 'logo-misuse',
          items: ['Don’t stretch or squash it', 'Don’t recolour the logo', 'Don’t add shadows, glows or outlines', 'Don’t rotate it', 'Don’t place it on a busy photograph', 'Don’t rebuild it in another typeface'],
        },
      ],
    },
  ],
};

export default page;
