import type { Block, Page } from './types';
import { PAGES } from '@/content';
import { COLORS, GRADIENTS, MOSAIC, PALETTE_STATUS, SITE, EASE, gradientCss } from './brand';
import { contrast, grade, hexToRgb } from './contrast';
import { BRAND_ICONS } from './icons';

const abs = (href: string) => (href.startsWith('http') ? href : `${SITE.url}${href}`);
const esc = (s: string) => s.replace(/\|/g, '\\|');
const table = (cols: string[], rows: string[][]) =>
  [`| ${cols.join(' | ')} |`, `| ${cols.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map(esc).join(' | ')} |`)].join('\n');

function block(b: Block): string {
  switch (b.type) {
    case 'lead':
      return b.text;
    case 'numbered':
      return b.items.map((i, n) => `${n + 1}. **${i.title}.** ${i.text}`).join('\n');
    case 'list':
      return b.items.map((i) => `- ${i}`).join('\n');
    case 'swatches':
      return b.groups
        .map((g) => `**${g.name}**\n\n` + table(['Name', 'Hex', 'RGB', 'Use'], g.colors.map((c) => [c.name, c.hex, hexToRgb(c.hex).join(', '), [c.role, c.note].filter(Boolean).join(': ')])))
        .join('\n\n');
    case 'proportion':
      return 'How much of each colour to use across a piece: ' + b.parts.map((p) => `${p.name} ${p.pct}%`).join(', ') + '.';
    case 'pairs':
      return (
        'Approved pairs (background, then what sits on it, with contrast):\n' +
        b.pairs.map((p) => {
          const r = contrast(p.bg, p.fg);
          return `- On ${p.bgName} (${p.bg}): ${p.fgName} (${p.fg}), ${r.toFixed(1)}:1, ${grade(r)}`;
        }).join('\n')
      );
    case 'gradients': {
      const row = (g: typeof GRADIENTS.logo) => [g.name, `${g.angle}°`, g.stops.map(([c, p]) => `${c} ${p}%`).join(', '), g.use, `\`${gradientCss(g)}\``];
      return [
        table(['Gradient', 'Angle', 'Stops', 'Use', 'CSS'], [row(GRADIENTS.logo), ...GRADIENTS.pixel.map(row), ...GRADIENTS.field.map(row)]),
        'Pixel gradients run along the long side (90°); field gradients run top to bottom (180°). Every gradient except the logo gradient uses only the five pixel colours, light on dark or light on light.',
        'Rules:\n' + GRADIENTS.rules.map((r) => `- ${r}`).join('\n'),
      ].join('\n\n');
    }
    case 'misuse-pairs':
      return 'Pairs to avoid:\n' + b.pairs.map((p) => `- ${p.fgName} on ${p.bgName}`).join('\n');
    case 'specimens':
      return b.fonts.map((f) => `- **${f.name}** (${f.role}). Weights: ${f.weights.map((w) => `${w.label} ${w.value}`).join(', ')}. ${f.use} Source: ${f.source}.`).join('\n');
    case 'type-tester':
      return '';
    case 'hierarchy':
      return table(['Role', 'Typeface', 'Size', 'Line height', 'Tracking', 'Weight'], b.rows.map((r) => [r.role, r.font === 'sans' ? 'Geist' : 'Geist Mono', `${r.size}px`, String(r.lineHeight), r.tracking, String(r.weight)]));
    case 'dodont':
      return b.groups.map((g) => `- ${g.label}\n  - Do: ${g.do}\n  - Don't: ${g.dont}`).join('\n');
    case 'table':
      return table(b.columns, b.rows);
    case 'slots':
      return 'Reference images: ' + b.items.map((i) => (i.src ? `[${i.label}](${abs(i.src)})` : `${i.label} (not yet published)`)).join('; ') + '.';
    case 'logo-tiles':
      return `Versions: primary logo (mark and wordmark), mark only, wordmark only, each in colour, black and white, as SVG (${SITE.url}/files/logo/<name>.svg) and transparent PNG (${SITE.url}/files/logo/png/<name>.png). Names: breathe-esg-logo, breathe-esg-logo-black, breathe-esg-logo-mono-white, breathe-esg-logo-white (colour mark, white wordmark, for dark grounds), breathe-esg-mark, breathe-esg-mark-black, breathe-esg-mark-white, breathe-esg-wordmark-black, breathe-esg-wordmark-white.`;
    case 'logo-construction':
      return '';
    case 'logo-misuse':
      return b.items.map((i) => `- ${i}`).join('\n');
    case 'clearspace':
      return 'Clearspace: half the height of the mark on every side. Minimum width of the primary logo on screen: 96px.';
    case 'mosaic':
      return `${b.label ?? 'Mosaic'} squares: ${MOSAIC[b.tone].join(', ')}.`;
    case 'patterns':
      return 'Patterns: pixel stripes, steps and data bars built from mosaic squares, in one family per pattern.';
    case 'curve':
      return [
        ...b.curves.map((c) => `- ${c.name}: \`${c.value}\`. ${c.use}.`),
        ...b.durations.map((d) => `- ${d.name}: ${d.ms}ms. ${d.use}.`),
      ].join('\n');
    case 'motion-demos':
      return 'Moves: section reveal (rise 32px and fade), tile build (rise 28px, scale from 0.94, 70ms stagger), curtain wipe (left to right, 0.8s), headline line reveal (lines slide up from a mask, 90ms apart), mosaic build (squares fade in at random over 1s), INARA steps (checklist items appear one by one, 300ms apart).';
    case 'voice':
      return b.traits.map((t) => `- **${t.name}.** ${t.summary}\n  - We are: ${t.are.join(', ')}\n  - We are not: ${t.areNot.join(', ')}`).join('\n');
    case 'examples':
      return b.items.map((e) => `- "${e.text}" (${e.rule}: ${e.explain})`).join('\n');
    case 'downloads':
      return b.files.map((f) => `- **${f.name}** (${f.kind}): ${f.href ? abs(f.href) : f.note ?? 'not yet available'}`).join('\n');
    case 'prompts':
      return b.items.map((p) => `**${p.title}** (${p.when})\n\n\`\`\`\n${p.prompt}\n\`\`\``).join('\n\n');
    case 'brand-icons':
      return (
        `Brand icons (Breathe's own, isometric, 64 × 64, one 1px line gradient #5BD302 → #53D0E9, lilac #B566FE at 20–30% on shaded faces). One meaning per icon. All icons: ${abs('/files/icons/breathe-brand-icons-svg.zip')} (SVG zip), ${abs('/files/icons/breathe-brand-icons-png.zip')} (PNG zip).\n\n` +
        table(['Icon', 'Meaning', 'SVG', 'PNG'], BRAND_ICONS.map((i) => [i.name, i.meaning, abs(`/files/icons/brand/svg/${i.name}.svg`), abs(`/files/icons/brand/png/${i.name}.png`)]))
      );
    case 'ui-icons':
      return (
        'Interface icons (Untitled UI, from the Breathe UI kit, 16 × 16, 1.5px stroke, line and solid). Use one style per piece; never mix with brand icons or other libraries. Downloadable one SVG at a time only.\n\n' +
        table(['Icon', 'Line SVG', 'Solid SVG'], b.names.map((n) => [n, abs(`/files/icons/untitled/line/${n}.svg`), abs(`/files/icons/untitled/solid/${n}.svg`)]))
      );
    case 'icon-sizes':
      return `Sizes: brand icons at ${b.brand.map((s) => `${s}px`).join(', ')}; interface icons at ${b.ui.map((s) => `${s}px`).join(', ')} with a 1.5px stroke.`;
    case 'icon-principles':
      return b.items.map((i) => `- ${i.text}`).join('\n');
    case 'icon-construction':
      return 'Construction: 64px square, true isometric (30°), one 1px line from #5BD302 (top) to #53D0E9 (bottom), lilac #B566FE at 20–30% on faces turned away from the light.';
    case 'icon-usage':
      return "Don't mix brand and interface icons. Don't recolour brand icons. Don't mix line and solid interface icons.";
    case 'dv-principles':
    case 'dv-colour-jobs':
    case 'dv-structures':
    case 'dv-examples':
    case 'dv-where':
    case 'dv-interaction':
    case 'dv-files':
      return ''; // the section's ai text carries the rules
    case 'dv-categories':
      return b.cards.map((c) => `- **${c.title}.** ${c.text}`).join('\n');
    case 'stats':
      return b.items.map((s) => `- ${s.value}: ${s.label} (source: ${s.source})`).join('\n');
    case 'naming':
      return b.items.map((n) => `- **${n.name}**: ${n.what} Write: ${n.write} Never: ${n.never}.`).join('\n');
    case 'slides':
      return 'Slide types: Cover, Section divider, Statement, Content, Data, Quote, Logo wall, Closing.';
    case 'social':
      return 'Post types: Statement (type on Paper or Mint), Stat (one big number with source), Mosaic (message panel on a mosaic field), Product (cropped screen on Fog), Quote (customer or speaker, portrait on gradient shape), Event (Breathe Zero, Night ground). Sizes: 1080×1080 or 1080×1350.';
    case 'signature':
      return 'Email signature: name (Geist Medium 14px Ink), role (Geist Mono 12px Stone), Breathe ESG, website link. No images, quotes or banners.';
    case 'ai-file':
      return `Brand file: ${SITE.url}/brand.md. Per page: add .md to any page address. Index: ${SITE.url}/llms.txt.`;
    case 'grid-demo':
      return '';
  }
}

export function pageToMarkdown(page: Page, level = 1): string {
  const h = '#'.repeat(level);
  const out: string[] = [`${h} ${page.title}`, ''];
  for (const s of page.sections) {
    out.push(`${h}# ${s.title}`, '');
    if (s.text) out.push(s.text, '');
    for (const b of s.blocks ?? []) {
      const md = block(b);
      if (md) out.push(md, '');
    }
    if (s.ai) out.push(s.ai, '');
  }
  return out.join('\n').trim() + '\n';
}

export function pageMarkdownFile(page: Page) {
  return `> Breathe ESG brand guidelines. Full brand file: ${SITE.url}/brand.md\n\n` + pageToMarkdown(page);
}

export function brandMarkdown(): string {
  const c = Object.values(COLORS);
  const head = `# Breathe ESG brand guidelines

This file describes how Breathe ESG looks, sounds and writes. Keep the brand's ingredients; vary the composition.

- **Fixed:** the logo files, undistorted; the colours and colour pairs listed here; Geist and Geist Mono; names as written in Products & naming; every "don't", misuse rule and claims rule in this file.
- **Flexible:** layouts, placement, scale and composition are starting points unless a rule says they are required. Make varied designs that suit the format instead of repeating one template.
- **Ask first:** before substituting a typeface, introducing a new visual style, using a customer's name, logo or numbers, or when two rules disagree. Make ordinary layout decisions without asking.
- **Before you design:** read the sections that matter for the task. A specific rule wins over a general one. If something is not covered, say so and ask; do not invent a rule.

Write in the voice this file describes (see Language). British spelling. Sentence case.

The published guide: ${SITE.url}. This file lives at ${SITE.url}/brand.md and is always the latest version. Last updated ${SITE.updated}.

## Colours

${PALETTE_STATUS}

${table(['Name', 'Hex', 'RGB'], c.map((x) => [x.name, x.hex, hexToRgb(x.hex).join(', ')]))}

## Typefaces

- **Geist** (Primary). Headlines at Light 300, tracking -2% to -3%. Get it: https://fonts.google.com/specimen/Geist
- **Geist Mono** (Secondary). Body copy at Light 300, tracking -3%; labels, data and numbers. Get it: https://fonts.google.com/specimen/Geist+Mono
- If either can't be installed: stop and ask before substituting another typeface.

## Motion

- Arrive: \`${EASE.arrive}\`. Glide (headline reveals): \`${EASE.glide}\`.

## Pages

${PAGES.map((p) => `- [${p.title}](${SITE.url}/${p.slug}): ${p.description} Markdown: ${SITE.url}/${p.slug}.md`).join('\n')}
`;
  return head + '\n' + PAGES.map((p) => pageToMarkdown(p, 2)).join('\n');
}

export function llmsTxt(): string {
  return `# Breathe ESG brand guidelines

> How the Breathe ESG brand looks, sounds and writes: strategy, naming, logo, colour, typography, graphics, iconography, data visualisation, motion, language, presentations, social media and AI prompts.

The complete guide in one file, for AI tools: ${SITE.url}/brand.md

## Pages

${PAGES.map((p) => `- [${p.title}](${SITE.url}/${p.slug}.md): ${p.description}`).join('\n')}
`;
}
