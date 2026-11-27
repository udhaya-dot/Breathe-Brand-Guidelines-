import type { Page } from '@/lib/types';
import { COLORS as C, PALETTE_STATUS } from '@/lib/brand';

const p = (bg: keyof typeof C, fg: keyof typeof C) => ({ bg: C[bg].hex, fg: C[fg].hex, bgName: C[bg].name, fgName: C[fg].name });

const page: Page = {
  slug: 'color',
  title: 'Colour',
  description: 'The Breathe ESG palette, gradients, how much of each colour to use, approved pairs and misuse.',
  hero: { bg: C.mist.hex, fg: C.ink.hex },
  sections: [
    {
      id: 'palette',
      title: 'Palette',
      text: 'Ink and Paper do most of the work. Colour comes from five pixel colours, Sky, Light sky, Leaf, Mint and Lilac, which arrive through the mosaic and gradients. Night is our dark ground, with its own colours for text and lines. Click any swatch to copy its value.\n\nThese values were checked against breatheesg.com. Names and roles are stable; values may still change.',
      ai: PALETTE_STATUS,
      blocks: [
        {
          type: 'swatches',
          groups: [
            {
              name: 'Neutrals',
              colors: [
                { ...C.ink, role: 'Primary', note: 'Headlines, body copy, the wordmark' },
                { ...C.paper, role: 'Primary', note: 'The main ground' },
                { ...C.white, note: 'Cards and raised surfaces on Paper' },
                { ...C.fog, note: 'Quiet panels and slide backgrounds' },
                { ...C.graphite, note: 'Secondary text' },
                { ...C.stone, note: 'Body copy on the website, captions' },
              ],
            },
            {
              name: 'Dark',
              colors: [
                { ...C.night, role: 'Dark ground', note: 'Dark sections, AI and data moments' },
                { ...C.nightRaised, note: 'Cards and bands on Night' },
                { ...C.lineDark, note: 'Lines and dividers on Night' },
                { ...C.onDark, note: 'Text on Night' },
                { ...C.onDarkMuted, note: 'Secondary text on Night' },
                { ...C.iceText, note: 'Accent text on Night' },
              ],
            },
            {
              name: 'Colour: the five pixel colours',
              colors: [
                { ...C.sky, note: 'Pixels, gradients, data' },
                { ...C.lightSky, note: 'Pixels, gradients' },
                { ...C.leaf, note: 'Pixels, gradients, positive change' },
                { ...C.mint, note: 'Pixels, gradients, highlight panels' },
                { ...C.lilac, note: 'Pixels, gradients' },
              ],
            },
            {
              name: 'Soft tints',
              colors: [
                { ...C.ice, note: 'Field gradients, light grounds' },
                { ...C.lavender, note: 'Field gradients' },
                { ...C.haze, note: 'Field gradients' },
              ],
            },
            {
              name: 'Logo only',
              colors: [
                { ...C.logoBlue, note: 'The mark gradient, start' },
                { ...C.logoGreen, note: 'The mark gradient, end' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'gradients',
      title: 'Gradients',
      text: 'Colour on Breathe ESG mostly arrives as gradients: small pixels that shift from one pastel to the next, and soft fields of light behind product shots. Every gradient uses the five pixel colours, light on dark or light on light. The logo gradient belongs to the mark alone.',
      blocks: [{ type: 'gradients' }],
    },
    {
      id: 'proportion',
      title: 'Proportion',
      text: 'Breathe ESG is mostly Paper and Ink, with Night for about a fifth of the space: the dark bands that carry AI and data. Colour arrives in small amounts, through pixels and gradients, never as large flat fields.',
      blocks: [
        {
          type: 'proportion',
          parts: [
            { name: 'Paper', hex: C.paper.hex, pct: 44 },
            { name: 'Night', hex: C.night.hex, pct: 22 },
            { name: 'Ink', hex: C.ink.hex, pct: 16 },
            { name: 'Sky and Light sky', hex: C.sky.hex, pct: 8 },
            { name: 'Leaf and Mint', hex: C.leaf.hex, pct: 7 },
            { name: 'Lilac', hex: C.lilac.hex, pct: 3 },
          ],
        },
      ],
    },
    {
      id: 'combinations',
      title: 'Combinations',
      text: 'Text is Ink on light grounds and Text on dark on Night. The pixel colours carry text only on Night, where their lightness does the work. Ink on Paper stays the reading pair. The ratio shows what text a pair can carry.',
      blocks: [
        {
          type: 'pairs',
          pairs: [p('paper', 'ink'), p('fog', 'ink'), p('mint', 'ink'), p('ice', 'ink'), p('lightSky', 'ink'), p('night', 'onDark'), p('nightRaised', 'onDarkMuted'), p('night', 'iceText'), p('night', 'leaf')],
        },
      ],
    },
    {
      id: 'misuse',
      title: 'Misuse',
      text: 'If the lightness nearly matches, it is not a Breathe pair. Never set text in a pixel colour on a light ground: they are for pixels, gradients and the mosaic. On Night, keep secondary text to Muted on dark, not Stone.',
      blocks: [
        { type: 'misuse-pairs', pairs: [p('paper', 'leaf'), p('paper', 'sky'), p('paper', 'lilac'), p('mint', 'sky'), p('sky', 'paper'), p('night', 'stone')] },
      ],
    },
    {
      id: 'color-modes',
      title: 'Colour modes',
      text: 'We live on screens: RGB and hex are the source. Print values will be added with the final palette; until then ask the brand team before anything goes to print.',
      blocks: [
        {
          type: 'table',
          columns: ['Medium', 'Use', 'Notes'],
          rows: [
            ['Screens, web, decks, social', 'HEX / RGB', 'Source of truth'],
            ['Print', 'CMYK', 'Coming with the final palette'],
            ['Product UI', 'Product tokens', 'The platform has its own system; see the product team'],
          ],
        },
      ],
    },
  ],
};

export default page;
