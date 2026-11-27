import type { Page } from '@/lib/types';
import { COLORS as C, PALETTE_STATUS } from '@/lib/brand';

const p = (bg: keyof typeof C, fg: keyof typeof C) => ({ bg: C[bg].hex, fg: C[fg].hex, bgName: C[bg].name, fgName: C[fg].name });

const page: Page = {
  slug: 'color',
  title: 'Colour',
  description: 'The Breathe ESG palette, how much of each colour to use, approved pairs and misuse.',
  hero: { bg: C.mist.hex, fg: C.ink.hex, mosaic: 'mixed' },
  sections: [
    {
      id: 'palette',
      title: 'Palette',
      text: 'Ink and Paper do most of the work. Two families carry the brand: Leaf runs from Mint to Forest, Sky runs from Ice to Depth. Night is the ground for our dark, AI-led moments. Click any swatch to copy its value.\n\nThis palette is a draft sampled from the website. Names and roles are stable; values may still change.',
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
                { ...C.fog, note: 'Quiet panels and slide backgrounds' },
                { ...C.graphite, note: 'Secondary text' },
                { ...C.stone, note: 'Body copy on the website, captions' },
                { ...C.night, role: 'Accent ground', note: 'Dark sections, AI and data moments' },
              ],
            },
            {
              name: 'Leaf',
              colors: [
                { ...C.mint, note: 'Tint: grounds, highlight panels' },
                { ...C.leaf, note: 'The colour: the mark, positive change, mosaic' },
                { ...C.forest, note: 'Deep: text on Mint, dark grounds' },
              ],
            },
            {
              name: 'Sky',
              colors: [
                { ...C.ice, note: 'Tint: grounds, on-dark accent text' },
                { ...C.sky, note: 'The colour: data, mosaic' },
                { ...C.depth, note: 'Deep: text on Ice, dark grounds' },
              ],
            },
            { name: 'Support', colors: [{ ...C.mist, note: 'Cool grey between the families in the mosaic' }] },
          ],
        },
      ],
    },
    {
      id: 'proportion',
      title: 'Proportion',
      text: 'Breathe ESG is mostly white space and ink, with colour arriving through the mosaic and a few confident fields. Lead each piece with one family. Night is for moments, not for everything.',
      blocks: [
        {
          type: 'proportion',
          parts: [
            { name: 'Paper', hex: C.paper.hex, pct: 50 },
            { name: 'Ink', hex: C.ink.hex, pct: 20 },
            { name: 'Leaf family', hex: C.leaf.hex, pct: 12 },
            { name: 'Sky family', hex: C.sky.hex, pct: 10 },
            { name: 'Night', hex: C.night.hex, pct: 8 },
          ],
        },
      ],
    },
    {
      id: 'combinations',
      title: 'Combinations',
      text: 'Pairs live inside one family, and the gap in lightness does the work: a tint ground with its deep on it, or a deep ground with its tint. Ink on Paper stays the reading pair. The ratio shows what text a pair can carry.',
      blocks: [
        {
          type: 'pairs',
          pairs: [p('paper', 'ink'), p('fog', 'ink'), p('mint', 'forest'), p('forest', 'mint'), p('ice', 'depth'), p('depth', 'ice'), p('night', 'paper'), p('night', 'leaf'), p('night', 'ice')],
        },
      ],
    },
    {
      id: 'misuse',
      title: 'Misuse',
      text: 'If the hues differ or the lightness nearly matches, it is not a Breathe pair. Never set text in Leaf or Sky on a light ground; they are for marks, fields and the mosaic.',
      blocks: [
        { type: 'misuse-pairs', pairs: [p('paper', 'leaf'), p('paper', 'sky'), p('mint', 'sky'), p('ice', 'leaf'), p('forest', 'depth'), p('sky', 'paper')] },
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
