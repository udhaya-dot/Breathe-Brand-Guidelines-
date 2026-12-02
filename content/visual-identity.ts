import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';
import POSTS from './visual-identity-posts.json';

// Visual identity (replaces Graphics): docs/visual-identity-page-spec.md, Figma 2122:790.
// The gallery list is generated at build time from public/files/visual-identity/posts/
// by scripts/generate-posts.ts (runs in predev and prebuild).

const page: Page = {
  slug: 'visual-identity',
  title: 'Visual identity',
  description: 'How Breathe ESG graphics work: the mosaic, the art direction from fragments to one system, and posts made with it.',
  hero: { bg: COLORS.mint.hex, fg: COLORS.ink.hex },
  sections: [
    {
      id: 'the-mosaic',
      title: 'The mosaic',
      text: 'The mosaic is our signature. Every square stands for one piece of an organisation: a reading, a bill, a person, an answer. On their own they are noise; together, soft greens and blues settle into one calm picture. It moves slowly, like breathing, because a system that works should feel calm, not busy. Use it big, as a field for covers, headers and backgrounds, never as a small decoration.',
      blocks: [{ type: 'vi-video', src: '/files/visual-identity/mosaic.mp4', poster: '/files/visual-identity/mosaic-poster.jpg' }],
    },
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Breathe brings the many pieces of an organisation together: people, teams, data and responsibility. Our graphics show the same thing. Small pieces gather, connect and build something larger, so every shape you see is part of one system.',
        },
      ],
      ai: 'The idea: fragments → connect → structure → act. The many pieces of an organisation (people, teams, data, responsibility) becoming one system.',
    },
    {
      id: 'art-direction',
      title: 'Art direction',
      text: 'Complexity is the problem we solve, so it is where our graphics start. Scattered fragments find each other, connect, settle into structure, and one part lights up green when the system is working. Abstract, never literal: no org charts, no buildings.',
      blocks: [
        {
          type: 'vi-art',
          steps: [
            { name: 'Fragment', text: 'Many separate pieces: people, metrics, evidence.' },
            { name: 'Connect', text: 'Lines show who owns what and how data flows.' },
            { name: 'Structure', text: 'Pieces settle into a grid, like an organisation.' },
            { name: 'Act', text: 'The system works: one part lights up green.' },
          ],
        },
      ],
      ai: 'Art direction, four steps: Fragment (many separate pieces: people, metrics, evidence), Connect (lines show who owns what and how data flows), Structure (pieces settle into a grid, like an organisation), Act (the system works: one part lights up green). Primitives: blocks, squares and nodes, thin lines (1px ink at 35%), grids, stepped forms, data marks, cropped forms. Squares are always square, never rounded. Colours: the soft greens and blues of the mosaic (#CDE9BC, #BEE2A4, #BDE3F2, #9BCFEF, #8FC1E3, #A7D7F0, #EEF4F1, a touch of lilac #EECDEB), with stronger green (#7EC043, #8FCB55) meaning "active". Avoid: literal org charts, buildings, and clichés (leaves, globes, hands holding plants, wind turbines).',
    },
    {
      id: 'in-use',
      title: 'In use',
      text: 'LinkedIn posts made by our design team with this system, all at the same square post size (1080 × 1080). Each one is built from the same pieces, so they look like they belong together.',
      blocks: [{ type: 'vi-gallery', posts: POSTS, empty: 'Posts coming soon' }],
    },
  ],
};

export default page;
