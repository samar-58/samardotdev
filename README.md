# samardev.xyz

My personal site. A single static page built with [Astro](https://astro.build): HTML and CSS, plus a few lines of inline script for the clock and the theme toggle.

```sh
bun install
bun run dev      # http://localhost:4321
bun run build    # type-check, then build to dist/
bun run preview  # serve the built site locally
```

- **Content** lives in `src/data/site.ts`: bio, projects, experience and stack.
- **Screenshots** go in `assets/` and are converted to responsive WebP at build time.
- **GitHub activity** is fetched once per build. If the API is down, the section is left out.
- **Share image** (`/og.png`) is rendered at build time from `src/pages/og.png.ts`.
- **Fonts** (Geist, Geist Mono) are subset into `public/fonts` by `scripts/fonts.py`. That script needs a Python with `fonttools` and `brotli`.
