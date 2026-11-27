import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'introduction',
  title: 'Introduction',
  description: 'Who Breathe ESG is, what we stand for, and how to use this guide.',
  hero: { bg: COLORS.mist.hex, fg: COLORS.ink.hex, mosaic: 'mixed' },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Breathe ESG is sustainability infrastructure for enterprises. We bring every metric, supplier and calculation into one governed platform, so sustainability teams spend less time chasing numbers and more time improving them.',
        },
      ],
    },
    {
      id: 'who-we-are',
      title: 'Who we are',
      text: 'Breathe ESG was founded in 2022 in Bengaluru. Sustainability had become important for every business, yet the work still lived across spreadsheets, email threads and disconnected systems.\n\nWe started with a simple idea: sustainability teams should have technology that works the way they do. Today more than 40 enterprises use Breathe ESG for ESG data, reporting, carbon accounting, Scope 3, value chain engagement, product carbon footprints and decarbonisation, with INARA, our AI, working across all of it.',
    },
    {
      id: 'what-we-stand-for',
      title: 'What we stand for',
      text: 'Three beliefs sit behind the product and every decision in this guide.',
      blocks: [
        {
          type: 'numbered',
          items: [
            {
              title: 'Connected, not scattered',
              text: 'Sustainability should run on one governed dataset, not on spreadsheets and last-minute panic. When everything lives in one place, people and AI see the whole picture, not fragments.',
            },
            {
              title: 'Every number has a source',
              text: 'Every answer comes with the evidence, calculation and record behind it. If we cannot show where a figure came from, we do not show the figure.',
            },
            {
              title: 'Infrastructure, not another tool',
              text: 'Most tools digitise spreadsheets. We build the layer that connects everything, and we behave like infrastructure: calm, dependable and still there five years from now.',
            },
          ],
        },
      ],
    },
    {
      id: 'about-this-guide',
      title: 'About this guide',
      text: 'This guide shows how Breathe ESG looks, sounds and behaves. Use it whenever you make something in our name: a deck, a LinkedIn post, a one-pager, an event banner or a page on the website.\n\nNew to the team? Read Strategy, Language and Graphics first. They are the quickest way to feel the brand.',
    },
    {
      id: 'for-ai',
      title: 'For AI',
      text: 'Working with Claude, ChatGPT, Cursor or another AI tool? Paste this guide’s link, or give it the brand file at /brand.md. It holds every rule, every value and a link to every file. Made with AI has ready prompts for decks, posts and one-pagers.',
      blocks: [{ type: 'ai-file' }],
    },
    {
      id: 'contact',
      title: 'Contact',
      text: 'Questions about the brand, or need a file that is not here? Write to the brand team and we will help. If something is missing from this guide, ask before improvising.',
    },
  ],
};

export default page;
