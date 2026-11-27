import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

export const ICON_SET = [
  'database-01', 'cloud-01', 'file-06', 'file-check-02', 'target-04', 'scales-02', 'dataflow-03', 'bar-chart-10',
  'line-chart-up-01', 'users-01', 'building-07', 'truck-01', 'lightning-01', 'droplets-01', 'trash-01', 'globe-02',
  'shield-tick', 'search-lg', 'stars-02', 'upload-cloud-01', 'link-03', 'clock', 'calendar', 'check-circle',
];

const page: Page = {
  slug: 'iconography',
  title: 'Iconography',
  description: 'Untitled UI line icons: the approved set, grid, stroke and sizes.',
  hero: { bg: COLORS.sky.hex, fg: COLORS.depth.hex },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Icons help people scan, never decorate. We use one library, Untitled UI, in its line style, so a deck, a post and the product all speak the same visual language.',
        },
      ],
    },
    {
      id: 'icons',
      title: 'Icons',
      text: 'This is the approved set for marketing and decks. Each icon has one meaning; use the same icon for the same idea every time. Need one that is not here? Ask the brand team instead of borrowing from another library.',
      blocks: [{ type: 'icons', names: ICON_SET }],
      ai: 'Use only Untitled UI icons (https://www.untitledui.com/icons), line style. Never mix with Lucide, Material, Font Awesome or emoji. Untitled UI is a licensed library: icon files are not distributed from this guide.',
    },
    {
      id: 'icon-grid',
      title: 'Icon grid',
      text: 'Every icon is drawn on a 24px grid with a 1.5px stroke, round caps and round joins. Keep the stroke at 1.5 whatever the size, so icons stay as light as our type.',
      blocks: [{ type: 'slots', layout: 'grid', items: [{ label: '24 × 24 keyline grid, light', ratio: '4/3', tone: 'fog' }, { label: '24 × 24 keyline grid, dark', ratio: '4/3', tone: 'night' }] }],
    },
    {
      id: 'principles',
      title: 'Principles',
      blocks: [
        {
          type: 'numbered',
          items: [
            { title: 'Line, never filled', text: 'Line icons everywhere in marketing. Filled icons belong to the product’s navigation only.' },
            { title: 'One colour', text: 'Ink on light grounds, Paper on dark grounds. A Leaf or Sky icon only inside a coloured chip.' },
            { title: 'With a label', text: 'An icon supports a word; it never replaces one in a headline or a button.' },
          ],
        },
      ],
    },
    {
      id: 'sizes',
      title: 'Sizes',
      text: 'Icons are drawn for a small set of sizes. Use these rather than scaling freely, so strokes stay crisp.',
      blocks: [{ type: 'icon-sizes', sizes: [16, 20, 24, 32, 48] }],
    },
  ],
};

export default page;
