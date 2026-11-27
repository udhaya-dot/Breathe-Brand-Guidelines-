import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'graphics',
  title: 'Graphics',
  description: 'The pixel mosaic, data bars, the glow and the patterns that make Breathe recognisable.',
  hero: { bg: COLORS.night.hex, fg: '#FFFFFF', mosaic: 'night' },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Our signature is the pixel mosaic: a field of soft green, blue and grey squares. Each square is a data point; together they become a clear picture. It is the brand idea, connected data, made visible.',
        },
      ],
    },
    {
      id: 'mosaic',
      title: 'The mosaic',
      text: 'Squares on a strict grid, never rotated, never rounded. Colours come only from the five pixel colours (Sky, Light sky, Leaf, Mint, Lilac) and Mist. Lighter squares dominate; deeper squares cluster, like a hotspot in a dataset.\n\nUse the mosaic large: a hero band, a full slide, a whole post. It can carry a single message panel or a product screenshot on top.',
      blocks: [
        { type: 'mosaic', tone: 'mixed', label: 'Mixed mosaic', height: 360 },
        { type: 'mosaic', tone: 'mint', label: 'Leaf mosaic', height: 220 },
      ],
      ai: 'Mosaic squares: a uniform grid, square cells, no gaps or 1px gaps, cell size about 1/30 of the format width. Colours only from the mosaic list in Colour. Never use gradients, rounded corners or rotated squares.',
    },
    {
      id: 'night',
      title: 'Night and glow',
      text: 'For AI and data moments, the mosaic goes dark: deep greens and blues on Night, with a soft green glow behind the focal point. Use it for INARA, launches and anything about intelligence. Keep it to one dark moment per piece.',
      blocks: [{ type: 'mosaic', tone: 'night', label: 'Night mosaic', height: 300 }],
    },
    {
      id: 'patterns',
      title: 'Patterns',
      text: 'Patterns are built from the same squares: stripes of pixels, steps, and bars that read like a data feed. They frame a message or fill a field; they never sit behind body text.',
      blocks: [{ type: 'patterns' }],
    },
    {
      id: 'do-and-dont',
      title: 'Do and don’t',
      blocks: [
        {
          type: 'dodont',
          groups: [
            { label: 'Scale', do: 'Use the mosaic big, as a field or a frame.', dont: 'Shrink it into a small decorative strip.' },
            { label: 'Shape', do: 'Hard square pixels on a strict grid.', dont: 'Rounded, rotated or blurred squares.' },
            { label: 'Colour', do: 'One or two pixel colours lead; Mist balances.', dont: 'Rainbow squares from outside the palette.' },
            { label: 'Clichés', do: 'Let data and squares tell the climate story.', dont: 'Leaves, globes, hands holding plants or wind turbines as decoration.' },
          ],
        },
      ],
    },
  ],
};

export default page;
