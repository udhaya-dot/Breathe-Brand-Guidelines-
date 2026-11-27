import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'social-media',
  title: 'Social media',
  description: 'Profiles, post types, sizes and caption voice for LinkedIn, X, Instagram and YouTube.',
  hero: { bg: COLORS.ice.hex, fg: COLORS.depth.hex, mosaic: 'sky' },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'LinkedIn is where our buyers are, so it leads. Every post is one composition with one message: led by type, the mosaic, a photograph or a product moment. Mix all four across the feed; repeat the ingredients, never the same layout.',
        },
      ],
    },
    {
      id: 'post-types',
      title: 'Post types',
      text: 'Six post types cover our calendar.',
      blocks: [{ type: 'social' }],
    },
    {
      id: 'profiles',
      title: 'Profiles',
      text: 'The same avatar and bio everywhere. The avatar is the mark on Paper; the banner is a mosaic field with the positioning line.',
      blocks: [
        {
          type: 'table',
          columns: ['Network', 'Handle', 'Avatar', 'Banner'],
          rows: [
            ['LinkedIn', 'company/breathe-esg', '400 × 400, mark on Paper', '1584 × 396, mosaic and line'],
            ['X', '@breathe_esg', '400 × 400, mark on Paper', '1500 × 500, mosaic and line'],
            ['Instagram', '@breatheesg', '320 × 320, mark on Paper', 'None'],
            ['YouTube', '@Breathe_ESG', '800 × 800, mark on Paper', '2560 × 1440, safe area 1546 × 423'],
          ],
        },
      ],
      ai: 'Profile bio: Breathe ESG is sustainability infrastructure for enterprises. ESG data, reporting, carbon accounting and supply chain engagement in one governed platform, with INARA, AI that shows its evidence. Trusted by 40+ enterprises.',
    },
    {
      id: 'captions',
      title: 'Captions',
      text: 'Captions follow Language. Open with the point, not with “We are excited to announce”. Two to four short paragraphs, one link, at most three hashtags at the end.',
      blocks: [
        {
          type: 'dodont',
          groups: [
            { label: 'Opening', do: 'BRSR Core assurance is now built into Breathe ESG.', dont: 'We are thrilled and excited to announce…' },
            { label: 'Hashtags', do: '#ESG #BRSR #CarbonAccounting', dont: '#sustainability #green #planet #ai #future #innovation' },
            { label: 'Emoji', do: 'None, or one functional arrow.', dont: 'Leaves, globes and sparkles.' },
          ],
        },
      ],
    },
  ],
};

export default page;
