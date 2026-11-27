import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'strategy',
  title: 'Strategy',
  description: 'Mission, vision, positioning, audience and the story we tell.',
  hero: { bg: COLORS.mint.hex, fg: COLORS.ink.hex, mosaic: 'mint' },
  sections: [
    {
      id: 'overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Breathe ESG is built from one shift: sustainability is moving from a yearly report to a daily operating system. The brand exists to make that shift feel calm, connected and trustworthy.',
        },
      ],
      title: 'Overview',
    },
    {
      id: 'mission',
      title: 'Mission',
      text: 'To make the transition to a sustainable planet affordable, accessible and efficient.\n\nWe build technology that makes sustainability simpler to understand, manage and act on. By bringing data, intelligence and workflows together, we help organisations move beyond complexity and turn their sustainability ambitions into measurable progress.',
    },
    {
      id: 'vision',
      title: 'Vision',
      text: 'A global community of stakeholders working towards a sustainable future together.\n\nBusinesses, people and communities share the tools and insights they need to make better decisions for the planet, and sustainability becomes part of how organisations operate, collaborate and grow.',
    },
    {
      id: 'positioning',
      title: 'Positioning',
      text: 'You don’t need another ESG platform. You need sustainability infrastructure.\n\nMost tools digitise spreadsheets. Breathe ESG is the intelligence layer that connects everything: one connected data infrastructure where AI can monitor, reason, extract and search across an organisation’s sustainability data.',
      blocks: [
        {
          type: 'table',
          columns: ['Most ESG tools', 'Breathe ESG'],
          rows: [
            ['Digitise the spreadsheet', 'Replace it with one governed dataset'],
            ['A report once a year', 'Decisions every day'],
            ['AI that guesses', 'AI that shows its evidence'],
            ['Rebuild for every framework', 'Answer many frameworks from one source'],
          ],
        },
      ],
    },
    {
      id: 'audience',
      title: 'Who we talk to',
      text: 'We write for the people who carry sustainability inside large organisations. They are experts, they are busy, and they answer to auditors and boards.',
      blocks: [
        {
          type: 'numbered',
          items: [
            { title: 'Sustainability and ESG leads', text: 'Own the reporting cycle. Want fewer follow-ups, traceable numbers and reports that are audit-ready the first time.' },
            { title: 'CSOs and leadership', text: 'Want a clear view of performance and the next best action, backed by evidence they can defend.' },
            { title: 'Finance, operations and supply chain', text: 'Supply the data. Want simple requests, clear ownership and less rework.' },
            { title: 'Auditors and assessors', text: 'Check the work. Want every figure linked to its source evidence.' },
          ],
        },
      ],
    },
    {
      id: 'story',
      title: 'Our story',
      text: 'Every Breathe ESG story follows the same arc. Use it for a deck, a landing page or a LinkedIn post.',
      blocks: [
        {
          type: 'numbered',
          items: [
            { title: 'The problem', text: 'Sustainability runs on spreadsheets, email threads and last-minute panic. Data is disconnected, work is manual and deadlines slip.' },
            { title: 'The shift', text: 'Sustainability should run on connected data: every metric, supplier and calculation in one governed platform.' },
            { title: 'The proof', text: 'Every answer links to its evidence. Show the workflow, the source and the customer who now trusts the number.' },
            { title: 'The outcome', text: 'Better sustainability decisions, faster. Less time chasing numbers, more time improving them.' },
          ],
        },
      ],
    },
    {
      id: 'brand',
      title: 'The feeling',
      text: 'Breathe ESG should feel like taking a breath after a reporting deadline: calm, clear and in control. Precise like infrastructure, warm like a team that has done this before. The test: does this make a sustainability lead feel more confident, or does it add one more thing to worry about?',
    },
  ],
};

export default page;
