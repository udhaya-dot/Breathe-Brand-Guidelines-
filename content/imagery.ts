import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'imagery',
  title: 'Imagery',
  description: 'Photography of people and places, product imagery and rules for AI-generated images.',
  hero: { bg: COLORS.fog.hex, fg: COLORS.ink.hex, mosaic: 'sky' },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Our pictures show the people who do sustainability work and the operations they look after: real teams, real sites, real conversations. Daylight, honest expressions, no stock-photo optimism.',
        },
      ],
    },
    {
      id: 'principles',
      title: 'Principles',
      text: 'Check every image against these before it is used.',
      blocks: [
        {
          type: 'numbered',
          items: [
            { title: 'Real people, real work', text: 'Our customers, our team and Breathe Zero members, at work and in conversation. Never models pretending to analyse a chart.' },
            { title: 'Places that matter', text: 'Plants, warehouses, offices and supply chains: the operations whose data we hold. Shown as they are, clean and specific.' },
            { title: 'Calm light', text: 'Natural daylight, true colour, a little air around the subject. No heavy filters, no dramatic sunsets.' },
          ],
        },
      ],
    },
    {
      id: 'style',
      title: 'Style',
      text: 'A small set that sets the tone. New photography should sit comfortably beside these.',
      blocks: [
        {
          type: 'slots',
          layout: 'bento',
          items: [
            { label: 'Team at work, Bengaluru office', ratio: '4/5', tone: 'mist' },
            { label: 'Breathe Zero speaker portrait', ratio: '4/5', tone: 'mint' },
            { label: 'Operations site, daylight', ratio: '4/5', tone: 'ice' },
            { label: 'Breathe Zero event, conversation', ratio: '16/9', span: 2, tone: 'fog' },
            { label: 'Team offsite', ratio: '4/5', tone: 'mist' },
          ],
          note: 'Photo slots are placeholders until the brand team adds approved images.',
        },
      ],
    },
    {
      id: 'portraits',
      title: 'Portraits',
      text: 'Speaker and customer portraits are cut out and set on a soft gradient shape from the palette, as on the website’s Breathe Zero section. Eyes level with the top third, shoulders in frame, faces never covered by graphics.',
      blocks: [{ type: 'slots', layout: 'grid', items: [{ label: 'Portrait on Mint shape', ratio: '3/4', tone: 'mint' }, { label: 'Portrait on Ice shape', ratio: '3/4', tone: 'ice' }, { label: 'Portrait on Mist shape', ratio: '3/4', tone: 'mist' }] }],
    },
    {
      id: 'ai-images',
      title: 'AI-generated images',
      text: 'AI images are allowed for backgrounds, textures and concepts. They are never allowed for people presented as real, customers, our team, real sites or anything that could be read as evidence. Every AI image is reviewed by a person before it is published.',
      blocks: [
        {
          type: 'prompts',
          items: [
            {
              title: 'Style prompt',
              when: 'Add to any image request',
              prompt: 'Editorial photograph, natural daylight, true-to-life colour, calm and uncluttered composition, soft depth of field, generous negative space on one side for text, cool neutral palette with hints of pale green (#D3F2CB) and pale blue (#DCF4FC), no text, no logos.',
            },
            {
              title: 'Negative prompt',
              when: 'Add as “avoid” or negative prompt',
              prompt: 'stock photo smiles, people pointing at screens, holograms, glowing globes, hands holding plants, wind turbines at sunset, leaves as decoration, lens flare, heavy filters, neon, text, watermarks, fake logos.',
            },
          ],
        },
      ],
    },
    {
      id: 'treatment',
      title: 'Treatment',
      blocks: [
        {
          type: 'table',
          columns: ['Aspect', 'Guidance'],
          rows: [
            ['Light', 'Daylight, soft and even'],
            ['Colour', 'True to life; never tinted green to look “sustainable”'],
            ['Crop', 'Full bleed; 4:5 for social, 16:9 for slides and headers'],
            ['Type on images', 'Only on a calm area or a solid panel; never over faces'],
            ['Rights', 'Use only images we own or have licensed; credit Breathe Zero speakers'],
          ],
        },
      ],
    },
  ],
};

export default page;
