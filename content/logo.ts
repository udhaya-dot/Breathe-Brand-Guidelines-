import type { Page } from '@/lib/types';
import { SITE } from '@/lib/brand';
import { MARK_GRADIENT } from '@/lib/logo';

const F = (f: string) => `${SITE.url}/files/logo/${f}`;

const page: Page = {
  slug: 'logo',
  title: 'Logo',
  description: 'The Breathe ESG logo: construction, versions, clearspace and misuse.',
  // Mark gradient, as in Figma 1831:57: blue bottom-left to green top-right.
  hero: { bg: '#1CB19F', fg: '#FFFFFF', gradient: `linear-gradient(to top right, ${MARK_GRADIENT.from}, ${MARK_GRADIENT.to})` },
  sections: [
    {
      id: 'construction',
      title: 'Construction',
      text: 'The logo is the mark and the BREATHE ESG wordmark, side by side. The mark is a stylised B, filled with our gradient from blue (#00AEEF) to green (#39B54A); the wordmark is set in capitals and drawn to sit on the same baseline. Always use the files from this guide; never redraw or rebuild either part.',
      blocks: [{ type: 'logo-construction' }],
      ai: `Logo files, SVG and transparent PNG (same name under /png/). Primary, colour: ${F('breathe-esg-logo.svg')} / ${F('png/breathe-esg-logo.png')}. Colour mark with white wordmark, for dark grounds: ${F('breathe-esg-logo-white.svg')}. All black: ${F('breathe-esg-logo-black.svg')}. All white: ${F('breathe-esg-logo-mono-white.svg')}. Mark: ${F('breathe-esg-mark.svg')}. Wordmark: ${F('breathe-esg-wordmark-black.svg')}. Mark gradient: #00AEEF to #39B54A. Never redraw the logo; place the file.`,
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
      id: 'misuse',
      title: 'Misuse',
      text: 'Keep the logo as it was drawn. Don’t stretch, rotate, recolour or outline it, add shadows or other effects, or let it fade into the background.',
      blocks: [
        {
          type: 'logo-misuse',
          items: ['Don’t stretch it', 'Don’t rotate it', 'Don’t recolour it', 'Don’t add effects', 'Don’t outline it', 'Don’t let it fade out'],
        },
      ],
    },
  ],
};

export default page;
