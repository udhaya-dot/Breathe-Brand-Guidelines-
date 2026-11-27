import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'layout',
  title: 'Layout',
  description: 'One grid for slides, social and the web: margins, columns, logo and headline placement.',
  hero: { bg: COLORS.fog.hex, fg: COLORS.ink.hex },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Our layouts are calm and structured, like a well-kept dataset: a generous margin, a twelve-column grid, one idea per surface and a lot of white space.',
        },
      ],
    },
    {
      id: 'grid',
      title: 'Grid',
      text: 'One grid for every format. The margin is 5% of the shortest side; inside it sit twelve columns with gutters half the margin. Headlines start top-left on the margin; the logo sits bottom-left or bottom-right on the margin.',
      blocks: [{ type: 'grid-demo' }],
      ai: 'Margins: 16:9 slide 1920×1080 → 54px; 1:1 post 1080×1080 → 54px; 4:5 post 1080×1350 → 54px; A4 → 10mm. 12 columns, gutter = margin / 2. Headline top-left on margin; logo on bottom margin; one idea per surface.',
    },
    {
      id: 'formats',
      title: 'Formats',
      blocks: [
        {
          type: 'table',
          columns: ['Format', 'Size', 'Margin'],
          rows: [
            ['Slide', '1920 × 1080', '54px'],
            ['LinkedIn post, square', '1080 × 1080', '54px'],
            ['LinkedIn post, portrait', '1080 × 1350', '54px'],
            ['LinkedIn banner', '1584 × 396', '20px'],
            ['A4 one-pager', '210 × 297mm', '10mm'],
          ],
        },
      ],
    },
    {
      id: 'do-and-dont',
      title: 'Do and don’t',
      blocks: [
        {
          type: 'dodont',
          groups: [
            { label: 'Space', do: 'Leave white space; let one element lead.', dont: 'Fill every corner with logos, icons and stats.' },
            { label: 'Alignment', do: 'Align everything to the margin and the columns.', dont: 'Centre a headline over left-aligned text.' },
            { label: 'Hierarchy', do: 'One big headline, one supporting line.', dont: 'Three competing sizes of headline.' },
          ],
        },
      ],
    },
  ],
};

export default page;
