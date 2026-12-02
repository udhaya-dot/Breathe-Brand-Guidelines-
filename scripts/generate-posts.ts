// Lists the LinkedIn posts for the Visual identity gallery (runs in predev and prebuild).
// Reads public/files/visual-identity/posts/, keeps jpg / png / webp, sorts by file name,
// and writes content/visual-identity-posts.json: [{ src, alt }]. Alt text comes from the file name.
// To add a post: drop the image in the folder (name it 01-…, 02-… to set the order) and rebuild.
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'public', 'files', 'visual-identity', 'posts');
mkdirSync(dir, { recursive: true });

const KEEP_CAPS: Record<string, string> = { inara: 'INARA', esg: 'ESG', ai: 'AI', ghg: 'GHG', brsr: 'BRSR', csrd: 'CSRD', cso: 'CSO', linkedin: 'LinkedIn' };

/** "breathe-post-03-inara-launch.jpg" → "INARA launch"; "01-scope-3-basics.png" → "Scope 3 basics". */
export function altFromFile(file: string): string {
  let base = file.replace(/\.[^.]+$/, '');
  base = base.replace(/^breathe[-_ ]post[-_ ]/i, '').replace(/^\d+[-_ .]+/, '');
  const words = base.split(/[-_ ]+/).filter(Boolean).map((w) => KEEP_CAPS[w.toLowerCase()] ?? w.toLowerCase());
  if (!words.length) return 'LinkedIn post';
  const first = words[0] === words[0].toLowerCase() ? words[0][0].toUpperCase() + words[0].slice(1) : words[0];
  return [first, ...words.slice(1)].join(' ');
}

const files = readdirSync(dir)
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && !f.startsWith('.'))
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

const posts = files.map((f) => ({ src: `/files/visual-identity/posts/${encodeURIComponent(f)}`, alt: altFromFile(f) }));
writeFileSync(join(process.cwd(), 'content', 'visual-identity-posts.json'), JSON.stringify(posts, null, 2) + '\n');
console.log(`Visual identity posts listed: ${posts.length}`);
