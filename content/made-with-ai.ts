import type { Page } from '@/lib/types';
import { COLORS, SITE } from '@/lib/brand';

const BRAND = `${SITE.url}/brand.md`;

const page: Page = {
  slug: 'made-with-ai',
  title: 'Made with AI',
  description: 'How to use this guide with Claude, ChatGPT and Cursor: the brand file, ready prompts and a review checklist.',
  hero: { bg: COLORS.night.hex, fg: '#FFFFFF', mosaic: 'night' },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Most of what we make starts in an AI tool. This page makes sure the AI knows the brand as well as you do: give it the brand file, start from a tested prompt, and check the result before it goes out.',
        },
      ],
    },
    {
      id: 'brand-file',
      title: 'The brand file',
      text: 'Everything in this guide, written for AI: every rule, every value and a link to every file. Paste the link into any chat, or attach the file. Each page also has its own markdown version: add .md to its address.',
      blocks: [{ type: 'ai-file' }],
    },
    {
      id: 'prompts',
      title: 'Prompts',
      text: 'Copy a prompt, fill the brackets, and paste it with the brand file link.',
      blocks: [
        {
          type: 'prompts',
          items: [
            {
              title: 'Deck',
              when: 'Sales, partner or event decks',
              prompt: `Read the Breathe ESG brand file at ${BRAND} and follow it exactly, especially Presentations, Language and Data visualisation. Make a [8]-slide deck about [topic] for [audience]. Use only the slide types listed in the brand file, one idea per slide, sentence-case headlines under eight words, and a source on every number. Use placeholder boxes for the logo and any product screenshots instead of drawing them. List any claim you are unsure about at the end.`,
            },
            {
              title: 'LinkedIn post',
              when: 'Company page posts',
              prompt: `Read the Breathe ESG brand file at ${BRAND}, especially Language and Social media. Write a LinkedIn post announcing [news] for sustainability and ESG leads at large companies. Open with the point, two to four short paragraphs, British spelling, no hype words, one link, at most three hashtags. Then suggest which post type from the brand file the image should use and write its headline.`,
            },
            {
              title: 'One-pager',
              when: 'Product or solution one-pagers',
              prompt: `Read the Breathe ESG brand file at ${BRAND}. Write an A4 one-pager for [module] aimed at [role]. Structure: headline, one-line promise, the three problems, the five-step workflow, three outcomes, one customer quote I will supply, call to action. Follow the voice, naming and claims rules exactly.`,
            },
            {
              title: 'Review',
              when: 'Check anything before it goes out',
              prompt: `Read the Breathe ESG brand file at ${BRAND}. Review the attached [deck/post/page] against it. List every place it breaks a rule (naming, spelling, claims, colour, type, layout), quote the line, and give the corrected version. Flag any number without a source.`,
            },
          ],
        },
      ],
    },
    {
      id: 'checklist',
      title: 'Before you publish',
      text: 'AI drafts, people publish. Run through this list every time.',
      blocks: [
        {
          type: 'numbered',
          items: [
            { title: 'Names', text: 'Breathe ESG, INARA, module and framework names written exactly as in Products & naming.' },
            { title: 'Claims', text: 'Every number has a source, every customer mention has permission, no banned words.' },
            { title: 'Visuals', text: 'Real logo files, palette colours only, Geist and Geist Mono only, no AI-generated people.' },
            { title: 'Voice', text: 'Sentence case, British spelling, short sentences, outcome first.' },
          ],
        },
      ],
    },
  ],
};

export default page;
