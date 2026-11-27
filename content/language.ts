import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'language',
  title: 'Language',
  description: 'How Breathe ESG sounds: voice, writing rules, spelling and examples.',
  hero: { bg: COLORS.mint.hex, fg: COLORS.forest.hex },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Breathe ESG sounds like a senior colleague who has been through many reporting cycles: calm, precise and on your side. Name the pain plainly, show the fix, prove it with evidence.',
        },
      ],
    },
    {
      id: 'voice',
      title: 'Voice',
      text: 'Three traits, and what each one is not.',
      blocks: [
        {
          type: 'voice',
          traits: [
            { name: 'Clear', summary: 'Our readers are experts under deadline. We say the thing plainly, in short sentences, and let the facts do the work.', are: ['Plain', 'Specific', 'Short', 'Direct'], areNot: ['Jargon-heavy', 'Vague', 'Padded', 'Corporate'] },
            { name: 'Assured', summary: 'We are infrastructure. We state what the product does and back it with evidence, never with hype.', are: ['Confident', 'Evidence-led', 'Calm', 'Precise'], areNot: ['Boastful', 'Alarmist', 'Hedging', 'Salesy'] },
            { name: 'On your side', summary: 'We know the reporting grind. We write to one person doing hard work, and we make their life easier.', are: ['Empathetic', 'Practical', 'Human', 'Respectful'], areNot: ['Preachy', 'Guilt-tripping', 'Cute', 'Overfamiliar'] },
          ],
        },
      ],
    },
    {
      id: 'in-practice',
      title: 'In practice',
      text: 'The voice is easiest to see in real copy. Each line shows one rule at work.',
      blocks: [
        {
          type: 'examples',
          items: [
            { text: 'Spend less time chasing numbers, and more time improving them.', rule: 'Name the pain, then the gain', explain: 'Start where the reader is today, end where they want to be.' },
            { text: 'The hardest part isn’t calculating emissions. It’s trusting the result.', rule: 'Say the real problem', explain: 'Show we understand the job better than a feature list would.' },
            { text: 'Every answer links to the evidence behind it.', rule: 'Prove, don’t promise', explain: 'Trust comes from a checkable fact, not an adjective.' },
            { text: 'Your BRSR is ready for review. 3 disclosures still need evidence.', rule: 'Say exactly what is true now', explain: 'Status, number, next step. No celebration needed.' },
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
            { label: 'Headlines', do: 'Make better sustainability decisions, faster.', dont: 'Revolutionising the ESG landscape with cutting-edge AI.' },
            { label: 'Buttons', do: 'Book a demo', dont: 'Learn More Now!' },
            { label: 'AI', do: 'INARA drafts your answers and shows its sources.', dont: 'Our magical AI does your reporting for you.' },
            { label: 'Claims', do: 'Trusted by 40+ enterprises.', dont: 'The world’s leading ESG platform.' },
            { label: 'Climate', do: 'Measure, report and reduce emissions.', dont: 'Save the planet with one click.' },
          ],
        },
      ],
    },
    {
      id: 'writing-rules',
      title: 'Writing rules',
      text: 'The mechanics that keep every writer consistent.',
      blocks: [
        {
          type: 'numbered',
          items: [
            { title: 'British spelling', text: 'Organise, analyse, decarbonisation, colour, programme. Not organize, analyze, decarbonization.' },
            { title: 'Sentence case', text: 'Headlines, buttons and titles in sentence case. Product, module and framework names keep their own capitals.' },
            { title: 'Lead with the outcome', text: 'Put what the reader gets first and how we do it second.' },
            { title: 'Earn trust with facts', text: '“Audit-ready” means every figure links to its evidence. Say the checkable thing.' },
            { title: 'Cut what you can', text: 'Our readers are busy, which is why they bought us. Shorter is kinder.' },
          ],
        },
      ],
    },
    {
      id: 'claims',
      title: 'Claims',
      text: 'Sustainability marketing is held to a high standard, and so are we. Only use approved claims, always with their source, and never make an environmental claim about a customer without written approval.',
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '40+', label: 'Enterprises use Breathe ESG', source: 'Breathe ESG, Nov 2026' },
            { value: '2022', label: 'Founded, Bengaluru', source: 'Company record' },
            { value: '6+', label: 'Reporting frameworks supported: BRSR, BRSR Core, CSRD/ESRS, ISSB, CDP, CBAM', source: 'Product' },
          ],
        },
        {
          type: 'list',
          items: [
            'Never say: carbon neutral, net zero (about us or a customer), eco-friendly, green, sustainable product, world’s leading, best-in-class, 100% accurate.',
            'Never present illustrative demo numbers as customer results.',
            'Customer names, logos and quotes only with written permission, even if used before.',
          ],
        },
      ],
    },
  ],
};

export default page;
