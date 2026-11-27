# Breathe ESG brand guidelines

The live brand guide for Breathe ESG, for two readers:

1. **People**: anyone new to the team, or anyone making something in our name.
2. **AI tools**: paste the site link (or `/brand.md`) into Claude, ChatGPT or Cursor and it gets every rule.

## How it works

- `content/*.ts` holds every page: text, rules, colours, file links. **Edit content here.**
- The same content renders the web pages and, at build time, the AI files:
  `public/brand.md` (everything), `public/<page>.md` (one per page) and `public/llms.txt`.
- `lib/brand.ts` holds brand values (palette, mosaic colours, motion curves, site URL).
- Assets go in `public/files/` and are referenced from content with a `src` or `href`.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export into /out
```

## Deploy

Vercel, framework preset **Next.js**, no settings needed. Set `NEXT_PUBLIC_SITE_URL`
to the final address so links inside `brand.md` point to the right place.
