import type { Page } from '@/lib/types';
import { COLORS } from '@/lib/brand';

const page: Page = {
  slug: 'data-visualisation',
  title: 'Data visualisation',
  description: 'Charts for decks, social and reports: fixed scope colours, number style and chart rules.',
  hero: { bg: COLORS.ice.hex, fg: COLORS.depth.hex, mosaic: 'sky' },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'lead',
          label: 'Overview',
          text: 'Numbers are our product. A Breathe chart is calm, honest and sourced: one point per chart, the key figure called out, and the source always on the slide.',
        },
      ],
    },
    {
      id: 'chart-colours',
      title: 'Chart colours',
      text: 'Scope colours never change, so a reader learns them once. Ink carries the series that matters; everything else steps back to grey.',
      blocks: [
        {
          type: 'swatches',
          groups: [
            {
              name: 'Emission scopes',
              colors: [
                { name: 'Scope 1', hex: '#1E4A2A', note: 'Direct emissions' },
                { name: 'Scope 2', hex: '#6CC24A', note: 'Purchased energy' },
                { name: 'Scope 3', hex: '#5AAFD6', note: 'Value chain' },
              ],
            },
            {
              name: 'Series and states',
              colors: [
                { name: 'Focus', hex: '#1B1B1B', note: 'The series the story is about' },
                { name: 'Context', hex: '#C9CDD1', note: 'Every other series' },
                { name: 'Target', hex: '#0E3A52', note: 'Targets and baselines, dashed' },
                { name: 'Reduction', hex: '#A6E890', note: 'Positive change' },
              ],
            },
          ],
        },
      ],
      ai: 'Scope colours are fixed: Scope 1 #1E4A2A, Scope 2 #6CC24A, Scope 3 #5AAFD6. Never use red and green to mean bad and good; use labels.',
    },
    {
      id: 'example',
      title: 'Example',
      text: 'A slide-ready chart: one message in the title, labels beside the bars instead of a separate legend box, the source underneath.',
      blocks: [{ type: 'chart-demo' }],
    },
    {
      id: 'numbers',
      title: 'Writing numbers',
      blocks: [
        {
          type: 'table',
          columns: ['Write', 'Not', 'Why'],
          rows: [
            ['12,480 tCO₂e', '12480 tonnes CO2', 'Unit after the figure, subscript ₂'],
            ['–18% vs FY24', '18% reduction (approx.)', 'Signed change with a named baseline'],
            ['FY25 (Apr 2024 to Mar 2025)', '2025', 'Our customers report on financial years'],
            ['₹4.2 crore, $510k', 'Rs 42000000', 'Local format, rounded for slides'],
            ['Source: Breathe ESG customer data, FY25', '(no source)', 'Every figure carries its source'],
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
            { label: 'Focus', do: 'Highlight one series in Ink, grey the rest.', dont: 'Give every series its own bright colour.' },
            { label: 'Truth', do: 'Start bar charts at zero.', dont: 'Crop an axis to exaggerate a change.' },
            { label: 'Labels', do: 'Label lines and bars directly.', dont: 'Make readers decode a legend.' },
            { label: 'Data', do: 'Use illustrative data, clearly marked, for marketing.', dont: 'Show a real customer’s numbers without written approval.' },
          ],
        },
      ],
    },
  ],
};

export default page;
