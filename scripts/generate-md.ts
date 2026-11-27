// Writes the AI files into /public before every build: brand.md, llms.txt,
// one <slug>.md per page, and the palette JSON. Same content as the pages.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES } from '@/content';
import { brandMarkdown, llmsTxt, pageMarkdownFile } from '@/lib/markdown';
import { COLORS, PALETTE_STATUS } from '@/lib/brand';
import { hexToRgb } from '@/lib/contrast';

const pub = join(process.cwd(), 'public');
mkdirSync(join(pub, 'files'), { recursive: true });
writeFileSync(join(pub, 'brand.md'), brandMarkdown());
writeFileSync(join(pub, 'llms.txt'), llmsTxt());
for (const p of PAGES) writeFileSync(join(pub, `${p.slug}.md`), pageMarkdownFile(p));
writeFileSync(
  join(pub, 'files', 'breathe-palette.json'),
  JSON.stringify({ status: PALETTE_STATUS, colors: Object.values(COLORS).map((c) => ({ ...c, rgb: hexToRgb(c.hex) })) }, null, 2),
);
console.log(`AI files written: brand.md, llms.txt, ${PAGES.length} page files`);
