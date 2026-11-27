import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'products',
  title: 'Products & naming',
  description: 'How we name and write the company, the platform, INARA, modules and frameworks.',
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
    {
      id: 'modules',
      title: 'Modules',
      text: 'Module names are written in title case, exactly as below, with the one-line description when you need to explain them.',
      blocks: [
        {
          type: 'table',
          columns: ['Module', 'One line', 'Short form'],
          rows: [
            ['ESG Data Management', 'Organise sustainability data.', 'ESG data'],
            ['Reporting', 'Prepare disclosures with confidence.', 'Reporting'],
            ['Carbon Accounting', 'Measure Scope 1 and 2 emissions.', 'Carbon accounting'],
            ['Scope 3 Emissions', 'Measure indirect emissions.', 'Scope 3'],
            ['Product Carbon Footprint', 'Calculate product emissions.', 'PCF (after first use)'],
            ['Materiality Assessment', 'Identify what matters most.', 'Materiality'],
            ['Decarbonisation', 'Plan carbon reductions.', 'Decarbonisation'],
            ['Value Chain', 'Collaborate with suppliers.', 'Value chain'],
          ],
        },
      ],
    },
    {
      id: 'plans',
      title: 'Plans',
      text: 'Start for free gives anyone INARA with 100 AI credits. Breathe ESG platform is for organisations ready to run ESG, carbon and supplier workflows in one place. Custom Enterprise adds custom implementation, dedicated support and advanced permissions. Prices are never published in marketing material; point people to a conversation instead.',
    },
    {
      id: 'frameworks',
      title: 'Frameworks and terms',
      text: 'Our readers know these terms. Write them correctly, spell out the full name once in long documents, and never invent your own abbreviation.',
      blocks: [
        {
          type: 'table',
          columns: ['Write', 'Means', 'Notes'],
          rows: [
            ['BRSR', 'Business Responsibility and Sustainability Reporting', 'India, SEBI'],
            ['BRSR Core', 'The assured subset of BRSR', 'Two words'],
            ['CSRD / ESRS', 'Corporate Sustainability Reporting Directive and its standards', 'EU'],
            ['ISSB', 'International Sustainability Standards Board', 'IFRS S1, IFRS S2'],
            ['CDP', 'Formerly the Carbon Disclosure Project', 'Never expand it'],
            ['CBAM', 'Carbon Border Adjustment Mechanism', 'EU'],
            ['NGRBC', 'National Guidelines on Responsible Business Conduct', 'Nine principles'],
            ['Scope 1, Scope 2, Scope 3', 'GHG Protocol emission scopes', 'Capital S, numeral, no hyphen'],
            ['tCO₂e', 'Tonnes of carbon dioxide equivalent', 'Subscript ₂; tCO2e only where subscript is impossible'],
          ],
        },
      ],
    },
  ],
};

export default page;
