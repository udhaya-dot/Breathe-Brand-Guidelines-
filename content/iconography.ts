import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';
import { UNTITLED_ORDER } from '@/lib/icons';

// The 44 interface icons shown on the page, in order (same for line and solid). docs/iconography-page-spec.md.
export const ICON_SET: string[] = UNTITLED_ORDER;

const page: Page = {
  slug: 'iconography',
  title: 'Iconography',
  description: 'Two icon sets: Breathe’s own isometric brand icons and Untitled UI interface icons, with construction, sizes and usage.',
  hero: { bg: COLORS.lightSky.hex, fg: COLORS.ink.hex },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Breathe ESG uses two sets of icons. Brand icons are our own: isometric drawings in one gradient line, made for the website, decks and social posts. Interface icons come from Untitled UI and do the small, practical jobs, like buttons, lists and labels. Each set has its own place; never mix them.',
        },
      ],
    },
    {
      id: 'brand-icons',
      title: 'Brand icons',
      text: 'Twenty-four icons drawn for Breathe ESG. Use them to introduce a feature, a step or an idea on the website, in decks and on social posts. Each icon has one meaning: use the same icon for the same idea every time. Hover an icon to download it as a PNG, or take the whole set below.',
      blocks: [{ type: 'brand-icons' }],
    },
    {
      id: 'construction',
      title: 'Construction',
      text: 'Every brand icon is drawn on a 64px square in true isometric, with lines at 30°. One 1px line runs from green (#5BD302) at the top to cyan (#53D0E9) at the bottom. Faces turned away from the light take a soft lilac fill (#B566FE at 20–30%); everything else stays open.',
      blocks: [{ type: 'icon-construction' }],
    },
    {
      id: 'principles',
      title: 'Principles',
      text: 'A few qualities run through the whole set. New icons should follow them so they sit comfortably next to the rest.',
      blocks: [
        {
          type: 'icon-principles',
          items: [
            { icon: 'layers', text: 'Isometric, always at 30°.' },
            { icon: 'documents', text: 'One 1px line, one gradient.' },
            { icon: 'pyramid', text: 'Lilac only on the faces in shade.' },
          ],
        },
      ],
    },
    {
      id: 'interface-icons',
      title: 'Interface icons',
      text: 'For buttons, lists, labels and other small jobs we use Untitled UI icons, the same set as the Breathe platform. These are the 44 we use most in brand work, in line and solid. Switch styles at the top left; hover an icon to download its SVG.',
      blocks: [{ type: 'ui-icons', names: ICON_SET }],
      ai: 'Use only Untitled UI icons (https://www.untitledui.com/icons) for interface jobs, line or solid, one style per piece. Never mix with Lucide, Material, Font Awesome or emoji. Untitled UI is a licensed library: download icons one at a time from this guide, never redistribute the set.',
    },
    {
      id: 'sizes',
      title: 'Sizes',
      text: 'Each set is drawn for a few sizes. Use these rather than scaling freely, so lines stay crisp: brand icons from 32 to 96px, interface icons at 16, 20 or 24px with a 1.5px stroke.',
      blocks: [{ type: 'icon-sizes', brand: [32, 48, 64, 96], ui: [16, 20, 24] }],
    },
    {
      id: 'usage',
      title: 'Usage',
      text: 'Keep each set doing its own job. These are the mistakes we see most often.',
      blocks: [{ type: 'icon-usage' }],
    },
  ],
};

export default page;
