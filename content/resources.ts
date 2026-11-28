import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'resources',
  title: 'Resources',
  description: 'Every file you need to work with the brand, always up to date.',
  hero: { bg: COLORS.fog.hex, fg: COLORS.ink.hex },
  sections: [
    {
      id: 'downloads',
      title: 'Downloads',
      text: 'Everything you need to work with the brand lives here. If something is missing, ask the brand team before improvising.',
      blocks: [
        {
          type: 'downloads',
          files: [
            { name: 'Logo: primary', kind: 'SVG', href: '/files/logo/breathe-esg-logo.svg' },
            { name: 'Logo: for dark grounds', kind: 'SVG', href: '/files/logo/breathe-esg-logo-white.svg' },
            { name: 'Logo: mark', kind: 'SVG', href: '/files/logo/breathe-esg-mark.svg' },
            { name: 'Colour palette', kind: 'CSS, JSON', href: '/files/breathe-palette.json' },
            { name: 'Geist', kind: 'Google Fonts', href: 'https://fonts.google.com/specimen/Geist' },
            { name: 'Geist Mono', kind: 'Google Fonts', href: 'https://fonts.google.com/specimen/Geist+Mono' },
            { name: 'Brand icons: SVG (zip)', kind: 'SVG, 24 icons', href: '/files/icons/breathe-brand-icons-svg.zip' },
            { name: 'Brand icons: PNG (zip)', kind: 'PNG, 24 icons', href: '/files/icons/breathe-brand-icons-png.zip' },
            { name: 'Untitled UI icons', kind: 'Licensed library', href: 'https://www.untitledui.com/icons' },
            { name: 'Deck template', kind: 'Google Slides, PowerPoint', note: 'Coming soon' },
            { name: 'Social kit', kind: 'PNG', note: 'Coming soon' },
            { name: 'Mosaic patterns', kind: 'SVG, PNG', note: 'Coming soon' },
            { name: 'Brand file for AI', kind: 'Markdown', href: '/brand.md' },
            { name: 'AI index', kind: 'llms.txt', href: '/llms.txt' },
          ],
        },
      ],
    },
  ],
};

export default page;
