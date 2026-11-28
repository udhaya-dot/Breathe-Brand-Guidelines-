import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'products',
  title: 'Products & naming',
  description: 'How we name and write the company, the platform, INARA, Breathe Zero and Breathe Academy.',
  hero: { bg: COLORS.ice.hex, fg: COLORS.ink.hex },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'One company, one platform, one AI. Names are written the same way everywhere: on the website, in decks, in the product and in every prompt you give an AI.',
        },
      ],
    },
    {
      id: 'brand-architecture',
      title: 'Brand architecture',
      text: 'Breathe ESG is the master brand. Everything else sits under it and is introduced with it the first time it appears.',
      blocks: [
        {
          type: 'naming',
          items: [
            { name: 'Breathe ESG', what: 'The company and the platform.', write: 'Breathe ESG. “Breathe” alone is fine after the first mention.', never: 'BreatheESG, Breathe Esg, Breathe ESG platform app' },
            { name: 'INARA', what: 'Our AI. It reasons across a customer’s data and drafts, checks and answers.', write: 'INARA, always in capitals. “INARA, the AI in Breathe ESG” on first mention.', never: 'Inara, inara, Inara AI, the chatbot' },
            { name: 'Breathe Zero', what: 'Our network for CSOs, supply chain leads and climate operators: events, introductions and conversations.', write: 'Breathe Zero', never: 'Breathe 0, BreatheZero' },
            { name: 'Breathe Academy', what: 'Guides and courses on sustainability metrics.', write: 'Breathe Academy', never: 'Breathe ESG Academy' },
          ],
        },
      ],
      ai: 'Product version labels (for example “2.1”) are not part of the INARA name in marketing. Never write “Inara 2.1”.',
    },
  ],
};

export default page;
