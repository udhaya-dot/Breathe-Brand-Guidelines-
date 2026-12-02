import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'presentations',
  title: 'Presentations',
  description: 'The Breathe deck system: slide types, structure and rules, for people and for AI.',
  hero: { bg: COLORS.night.hex, fg: '#FFFFFF' },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'A Breathe deck is a conversation, not a brochure: one idea per slide, a big light headline, and proof on every claim. Most of our decks are built with AI from this page.',
        },
      ],
    },
    {
      id: 'slide-types',
      title: 'Slide types',
      text: 'Eight slide types cover almost every deck. Use them in this order of preference; don’t invent new ones.',
      blocks: [{ type: 'slides' }],
      ai: 'Slide types: 1 Cover (Night or mosaic ground, title Geist Light 96px Paper, logo bottom-left). 2 Section divider (Mint or Ice ground, section number in Geist Mono, title 72px). 3 Statement (Paper, one sentence 64px Ink, nothing else). 4 Content (Paper, headline 48px top-left, 2 to 4 short points in Geist Mono 24px). 5 Data (Paper, headline states the insight, one chart, source line in Geist Mono 16px). 6 Quote (Fog, quote 48px Geist Light, name and role in Geist Mono). 7 Logo wall (Paper, customer logos in grey, equal optical size, max 15). 8 Closing (mosaic ground, one call to action, contact). Every slide: 1920×1080, 54px margin, logo or mark on the bottom margin, slide number in Geist Mono 14px bottom-right.',
    },
    {
      id: 'structure',
      title: 'Structure',
      text: 'The story arc from Strategy, in slides.',
      blocks: [
        {
          type: 'numbered',
          items: [
            { title: 'Cover and the problem', text: 'One slide naming the pain in the customer’s words: spreadsheets, scattered data, deadline panic.' },
            { title: 'The shift', text: 'Sustainability should run on connected data. One statement slide.' },
            { title: 'How it works', text: 'Two to four content or product slides, each with one workflow and one outcome.' },
            { title: 'Proof', text: 'A data slide, a quote and the logo wall. Every number sourced.' },
            { title: 'Next step', text: 'One clear ask: book a demo, start a pilot, try INARA free.' },
          ],
        },
      ],
    },
    {
      id: 'do-and-dont',
      title: 'Do and don’t',
      blocks: [
        {
          type: 'dodont',
          groups: [
            { label: 'Text', do: 'One idea and fewer than 30 words per slide.', dont: 'Paragraphs the presenter reads aloud.' },
            { label: 'Product', do: 'Real product screens, cropped to the point, on a mosaic or Fog ground.', dont: 'Full-screen dashboards nobody can read from the back.' },
            { label: 'Data', do: 'Headline states the insight; chart proves it.', dont: 'A chart with a title like “Emissions data”.' },
            { label: 'Template', do: 'Start from the Breathe template.', dont: 'Restyle an old deck or a stock theme.' },
          ],
        },
      ],
    },
    {
      id: 'template',
      title: 'Template',
      text: 'The Breathe deck template will live here, for Google Slides, PowerPoint and Figma. Until it is published, give an AI the brand file (/brand.md) and ask it to build the deck; it follows the rules on this page.',
      blocks: [{ type: 'downloads', files: [{ name: 'Breathe deck template', kind: 'Google Slides, PowerPoint', note: 'Coming soon' }] }],
    },
  ],
};

export default page;
