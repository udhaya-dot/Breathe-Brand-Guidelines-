import type { Page } from '@/lib/types';
import { COLORS, EASE } from '@/lib/brand';

const page: Page = {
  slug: 'motion',
  title: 'Motion',
  description: 'One curve, three timings, and how the mosaic and INARA move.',
  hero: { bg: COLORS.mint.hex, fg: COLORS.forest.hex, mosaic: 'mint' },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Breathe moves like data settling into place: things arrive quickly and land softly. One curve and three timings cover almost everything.',
        },
      ],
    },
    {
      id: 'principles',
      title: 'Principles',
      blocks: [
        {
          type: 'numbered',
          items: [
            { title: 'Arrive, then settle', text: 'Elements come in fast and slow down at the end, like a number resolving. Nothing bounces.' },
            { title: 'Build the picture', text: 'Groups appear one after another, so the eye reads them in order: tiles, squares, steps.' },
            { title: 'Calm by default', text: 'Motion guides attention, then gets out of the way. Respect reduced motion: fade instead of move.' },
          ],
        },
      ],
    },
    {
      id: 'curve',
      title: 'Curve',
      text: 'Our signature curve for anything that moves, and a glide curve for big headline reveals. Copy them into CSS, After Effects or Figma.',
      blocks: [
        {
          type: 'curve',
          curves: [
            { name: 'Arrive', value: EASE.arrive, use: 'Everything: reveals, hovers, tiles, panels' },
            { name: 'Glide', value: EASE.glide, use: 'Large headline reveals only' },
          ],
          durations: [
            { name: 'Fast', ms: 250, use: 'Hovers, small state changes' },
            { name: 'Base', ms: 650, use: 'Sections and panels moving into place' },
            { name: 'Slow', ms: 1000, use: 'Headline line reveals, the mosaic building' },
          ],
        },
      ],
      ai: 'Stagger: 70ms between items in a group, 90ms between headline lines. Reveal: rise 32px plus fade (fade 400ms linear, move 650ms Arrive). Reduced motion: no movement, short fade only.',
    },
    {
      id: 'in-use',
      title: 'In use',
      text: 'The moves that make up most Breathe motion, each running on our curve.',
      blocks: [{ type: 'motion-demos' }],
    },
    {
      id: 'do-and-dont',
      title: 'Do and don’t',
      blocks: [
        {
          type: 'dodont',
          groups: [
            { label: 'Purpose', do: 'Move things to show order and where they came from.', dont: 'Animate just to decorate.' },
            { label: 'Feel', do: 'Fast in, soft landing.', dont: 'Bounces, springs and elastic overshoots.' },
            { label: 'Comfort', do: 'Fade instead of move when reduced motion is on.', dont: 'Spin, flash or shake large areas of the screen.' },
          ],
        },
      ],
    },
  ],
};

export default page;
