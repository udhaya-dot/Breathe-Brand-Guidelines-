import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'applications',
  title: 'Applications',
  description: 'The brand in use: website, one-pagers, events, product in marketing and the email signature.',
  hero: { bg: COLORS.mist.hex, fg: COLORS.ink.hex },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'A selection of the brand in use, showing how the mosaic, the type and the grid come together in the places people meet Breathe ESG.',
        },
      ],
    },
    {
      id: 'in-use',
      title: 'In use',
      blocks: [
        {
          type: 'slots',
          layout: 'bento',
          items: [
            { label: 'Website homepage hero', ratio: '16/9', span: 2, tone: 'mint' },
            { label: 'One-pager, A4', ratio: '3/4', tone: 'paper' },
            { label: 'Breathe Zero event backdrop', ratio: '4/5', tone: 'night' },
            { label: 'Case study cover', ratio: '4/5', tone: 'ice' },
            { label: 'Conference booth', ratio: '4/5', tone: 'mist' },
          ],
          note: 'Application images are placeholders until the brand team adds approved mockups.',
        },
      ],
    },
    {
      id: 'product-in-marketing',
      title: 'Product in marketing',
      text: 'Product screens prove what we say, so we show them often and carefully. Crop to the part that makes the point, place it on a mosaic or Fog ground with a soft shadow, and never show a real customer’s data.',
      blocks: [
        {
          type: 'dodont',
          groups: [
            { label: 'Crop', do: 'Crop to one panel or workflow step.', dont: 'Shrink a full dashboard until nothing is readable.' },
            { label: 'Data', do: 'Use demo accounts with illustrative data.', dont: 'Screenshot a customer’s live account.' },
            { label: 'Frame', do: 'Rounded 12px frame, soft shadow, on mosaic or Fog.', dont: 'Fake laptops, tilted 3D devices or glossy reflections.' },
            { label: 'AI', do: 'Show INARA with its steps and sources visible.', dont: 'Show AI answers without the evidence trail.' },
          ],
        },
      ],
    },
    {
      id: 'email-signature',
      title: 'Email signature',
      text: 'One signature for everyone. Type your details, copy it, and paste it into Gmail or Outlook.',
      blocks: [{ type: 'signature' }],
    },
  ],
};

export default page;
