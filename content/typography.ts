import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'typography',
  title: 'Typography',
  description: 'Geist and Geist Mono: roles, weights, the type tester and the hierarchy.',
  hero: { bg: COLORS.mint.hex, fg: COLORS.forest.hex },
  sections: [
    {
      id: 'typeface',
      title: 'Typeface',
      text: 'Two typefaces from one family, each with one job. Geist Light speaks: big, quiet headlines that state one idea. Geist Mono explains: supporting copy, labels and numbers, with the precision of a system that keeps records. Never use a third typeface.',
      blocks: [
        {
          type: 'specimens',
          fonts: [
            {
              name: 'Geist',
              role: 'Primary',
              css: 'var(--font-sans)',
              weights: [
                { label: 'Light', value: 300 },
                { label: 'Regular', value: 400 },
                { label: 'Medium', value: 500 },
              ],
              use: 'Headlines at Light 300, tight tracking. Regular and Medium for UI-like labels and buttons.',
              source: 'Free from Vercel and Google Fonts',
            },
            {
              name: 'Geist Mono',
              role: 'Secondary',
              css: 'var(--font-mono)',
              weights: [
                { label: 'Light', value: 300 },
                { label: 'Regular', value: 400 },
                { label: 'Medium', value: 500 },
              ],
              use: 'Body copy at Light 300, captions, eyebrows, data and numbers.',
              source: 'Free from Vercel and Google Fonts',
            },
          ],
        },
      ],
      ai: 'Geist: https://fonts.google.com/specimen/Geist and https://vercel.com/font. Geist Mono: https://fonts.google.com/specimen/Geist+Mono. If you cannot install them, stop and ask before substituting.',
    },
    {
      id: 'try-it',
      title: 'Try it',
      text: 'Type a line to see it set in our headline voice. A good Breathe headline reads in one breath.',
      blocks: [{ type: 'type-tester', sample: 'Make better sustainability decisions, faster.' }],
    },
    {
      id: 'hierarchy',
      title: 'Hierarchy',
      text: 'A big, light headline and small, precise mono text: the contrast between the two is the hierarchy. Use these steps and nothing in between. Sizes are for the web at 1440px; scale them together for other formats.',
      blocks: [
        {
          type: 'hierarchy',
          rows: [
            { role: 'Display', font: 'sans', size: 64, lineHeight: 1.05, tracking: '-0.03em', weight: 300, sample: 'Sustainability infrastructure' },
            { role: 'Heading 1', font: 'sans', size: 46, lineHeight: 1.1, tracking: '-0.02em', weight: 300, sample: 'Make better decisions, faster' },
            { role: 'Heading 2', font: 'sans', size: 36, lineHeight: 1.15, tracking: '-0.02em', weight: 300, sample: 'Every number has a source' },
            { role: 'Body', font: 'mono', size: 16, lineHeight: 1.5, tracking: '-0.03em', weight: 300, sample: 'Spend less time chasing numbers, and more time improving them.' },
            { role: 'Small', font: 'mono', size: 14, lineHeight: 1.5, tracking: '-0.03em', weight: 300, sample: 'Every answer includes the evidence behind it.' },
            { role: 'Eyebrow', font: 'mono', size: 12, lineHeight: 1.4, tracking: '0.04em', weight: 400, sample: 'CARBON ACCOUNTING' },
          ],
        },
      ],
    },
    {
      id: 'rules',
      title: 'Rules',
      text: 'The details that keep type looking like Breathe.',
      blocks: [
        {
          type: 'dodont',
          groups: [
            { label: 'Case', do: 'Sentence case for every headline and button.', dont: 'Title Case Like “AI You Can Actually Trust”.' },
            { label: 'Weight', do: 'Light for headlines; let size do the shouting.', dont: 'Bold headlines.' },
            { label: 'Numbers', do: 'Set figures and units in Geist Mono so they align.', dont: 'Mix fonts inside one number.' },
            { label: 'Length', do: 'Headlines of eight words or fewer.', dont: 'Headlines that wrap past three lines.' },
          ],
        },
      ],
    },
  ],
};

export default page;
