// Content model for the brand guide. One file per page in /content.
// Every page renders twice from the same data: as the HTML page and as markdown for AI.

export type Swatch = {
  name: string;
  hex: string;
  role?: string;
  note?: string;
  /** Ink to put on the swatch. Defaults to auto. */
  on?: string;
};

export type Block =
  | { type: 'lead'; label: string; text: string }
  | { type: 'numbered'; items: { title: string; text: string }[] }
  | { type: 'list'; items: string[] }
  | { type: 'swatches'; groups: { name: string; colors: Swatch[] }[] }
  | { type: 'proportion'; parts: { name: string; hex: string; pct: number }[] }
  | { type: 'pairs'; pairs: { bg: string; fg: string; bgName: string; fgName: string }[] }
  | { type: 'gradients' }
  | { type: 'misuse-pairs'; pairs: { bg: string; fg: string; bgName: string; fgName: string }[] }
  | {
      type: 'specimens';
      fonts: { name: string; role: string; css: string; weights: { label: string; value: number }[]; use: string; source: string }[];
    }
  | { type: 'type-tester'; sample: string }
  | {
      type: 'hierarchy';
      rows: { role: string; font: 'sans' | 'mono'; size: number; lineHeight: number; tracking: string; weight: number; sample: string }[];
    }
  | { type: 'dodont'; groups: { label: string; do: string; dont: string }[] }
  | { type: 'table'; columns: string[]; rows: string[][] }
  | {
      type: 'slots';
      layout?: 'bento' | 'grid' | 'wide';
      items: { label: string; ratio?: string; span?: 1 | 2 | 3; tone?: 'mint' | 'sky' | 'night' | 'mist' | 'paper' | 'fog' | 'ice'; src?: string }[];
      note?: string;
    }
  | { type: 'logo-tiles' }
  | { type: 'logo-construction' }
  | { type: 'logo-misuse'; items: string[] }
  | { type: 'clearspace' }
  | { type: 'mosaic'; tone: 'mint' | 'sky' | 'mixed' | 'night'; label?: string; height?: number }
  | { type: 'patterns' }
  | { type: 'curve'; curves: { name: string; value: string; use: string }[]; durations: { name: string; ms: number; use: string }[] }
  | { type: 'motion-demos' }
  | { type: 'voice'; traits: { name: string; summary: string; are: string[]; areNot: string[] }[] }
  | { type: 'examples'; items: { text: string; rule: string; explain: string }[] }
  | { type: 'downloads'; files: { name: string; kind: string; href?: string; note?: string }[] }
  | { type: 'prompts'; items: { title: string; when: string; prompt: string }[] }
  | { type: 'brand-icons' }
  | { type: 'icon-construction' }
  | { type: 'icon-principles'; items: { icon: string; text: string }[] }
  | { type: 'ui-icons'; names: string[] }
  | { type: 'icon-sizes'; brand: number[]; ui: number[] }
  | { type: 'icon-usage' }
  | { type: 'dv-principles'; captions: string[] }
  | { type: 'dv-colour-jobs' }
  | { type: 'dv-categories'; cards: { title: string; text: string }[] }
  | { type: 'dv-structures' }
  | { type: 'dv-examples' }
  | { type: 'dv-where' }
  | { type: 'dv-interaction' }
  | { type: 'dv-files' }
  | { type: 'stats'; items: { value: string; label: string; source: string }[] }
  | { type: 'naming'; items: { name: string; what: string; write: string; never: string }[] }
  | { type: 'slides' }
  | { type: 'social' }
  | { type: 'signature' }
  | { type: 'ai-file' }
  | { type: 'grid-demo' };

export type Section = {
  id: string;
  title: string;
  /** Right-column copy. Plain text, blank line for paragraphs. */
  text?: string;
  blocks?: Block[];
  /** Hide from the sidebar sub-navigation. */
  nav?: false;
  /** Extra rules that only the AI file needs (precise values, edge cases). */
  ai?: string;
};

export type Hero = {
  bg: string;
  fg: string;
  mosaic?: 'mint' | 'sky' | 'mixed' | 'night';
  /** Optional CSS gradient painted over `bg` (bg still sets the light/dark tone of the controls). */
  gradient?: string;
  /** Each word of the title on its own line. */
  stack?: boolean;
};

export type Page = {
  slug: string;
  title: string;
  description: string;
  hero: Hero;
  sections: Section[];
  /** Light | Dark switch at the top of the page (Data visualisation only). */
  themeSwitch?: boolean;
};
