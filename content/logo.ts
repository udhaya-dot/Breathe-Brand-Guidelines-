import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'logo',
  title: 'Logo',
  description: 'The Breathe ESG logo, its versions, clearspace, colours and misuse.',
  hero: { bg: COLORS.fog.hex, fg: COLORS.ink.hex },
  sections: [
    {
      id: 'construction',
      title: 'Construction',
      text: 'The logo is the green mark and the BREATHE ESG wordmark, side by side. The mark and the wordmark share one cap height so they lock together at every size. Always use the files from this guide; never redraw or rebuild either part.',
      blocks: [{ type: 'slots', layout: 'wide', items: [{ label: 'Logo construction (coming from Figma)', ratio: '16/7', tone: 'paper' }] }],
      ai: 'Until the vector logo files are published here, do not recreate the logo. Leave a clearly marked logo placeholder and ask for the file.',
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
      text: 'Give the logo room to breathe. Keep a clear area equal to the height of the mark on every side, and never let type, photographs, other logos or the edge of the format cross into it.',
      blocks: [{ type: 'clearspace' }],
    },
    {
      id: 'logo-colors',
      title: 'Logo colours',
      text: 'The wordmark is Ink on light grounds and Paper on dark grounds. The mark keeps its green. One ink at a time for the wordmark, and only on a ground it can be read against.',
      blocks: [
        {
          type: 'logo-on-colors',
          pairs: [
            { bg: COLORS.paper.hex, fg: COLORS.ink.hex, name: 'Ink on Paper' },
            { bg: COLORS.fog.hex, fg: COLORS.ink.hex, name: 'Ink on Fog' },
            { bg: COLORS.mint.hex, fg: COLORS.ink.hex, name: 'Ink on Mint' },
            { bg: COLORS.ice.hex, fg: COLORS.ink.hex, name: 'Ink on Ice' },
            { bg: COLORS.night.hex, fg: COLORS.paper.hex, name: 'Paper on Night' },
            { bg: COLORS.forest.hex, fg: COLORS.paper.hex, name: 'Paper on Forest' },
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
          items: ['Don’t stretch or squash it', 'Don’t recolour the wordmark green', 'Don’t add shadows, glows or outlines', 'Don’t rotate it', 'Don’t place it on a busy photograph', 'Don’t rebuild it in another typeface'],
        },
      ],
    },
  ],
};

export default page;
