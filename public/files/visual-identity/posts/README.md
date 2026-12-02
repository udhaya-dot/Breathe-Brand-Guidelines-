# LinkedIn posts for the Visual identity page

Drop the post images in this folder. They appear in the "In use" gallery on /visual-identity the next time the site builds (or when you restart `npm run dev`). No code change needed.

- **Formats:** jpg, png or webp. Square, ideally 1080 × 1080.
- **Order:** file-name order. Start names with a number: `01-…`, `02-…`, `03-…`.
- **Alt text:** comes from the file name, so name files after what the post says. `03-inara-launch.jpg` becomes "INARA launch".
- **Remove a post:** delete its file and rebuild.

While this folder has no images, the page shows six grey squares with "Posts coming soon".

The list is written by `scripts/generate-posts.ts` to `content/visual-identity-posts.json` (generated, not edited by hand).
