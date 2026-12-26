# jessicasewfar.com: Next.js + Tailwind CSS (in development)

This folder is the next version of [jessicasewfar.com](https://jessicasewfar.com), built with
[Next.js](https://nextjs.org/) (App Router, TypeScript) and [Tailwind CSS](https://tailwindcss.com/) v4.
The live site is still the Eleventy build at the repository root, deployed from `main`.
Nothing in this folder is deployed yet.

## How it fits with the live site

- **One copy of the content.** Posts, shops, galleries, pages and site data stay in `../src/`
  (`posts/`, `shops/`, `galleries/`, `pages/`, `_data/`). Both builds read the same files, so
  Pages CMS keeps working unchanged and `.pages.yml` needs no new paths.
- **Same URLs.** `trailingSlash: true` and the same routes (`/tips/<slug>/`, `/tips/tag/<topic>/`,
  `/shops/<slug>/`, `/gallery/<slug>/`, `/feed.xml`, `/sitemap.xml`, `/robots.txt`, `/404.html`).
  A static export can't redirect, so no live path may change.
- **Static export.** `output: "export"` writes plain files to `out/`, which GitHub Pages serves.
  No server: no Server Actions, proxy/middleware, redirects, rewrites or default image optimization.
  Cache Components and Partial Prefetching are off because static exports don't support them.
- **Shared assets.** `scripts/sync-assets.mjs` copies `../src/img/`, the favicons and `CNAME` into
  `public/` before `dev` and `build`. Those copies are git-ignored; change the originals in `../src/`.
- **Drafts** (`draft: true`) show with `npm run dev` and are left out of `npm run build`, as before.

## Commands

Node.js 20.9 or newer (22 recommended, see `../.nvmrc`). Run from this folder:

```bash
npm ci
npm run dev        # http://localhost:3000, shows drafts
npm run build      # static site in out/, drafts excluded
npm run preview    # serve out/ at http://localhost:3000
npm run lint
npm run typecheck
```

Content edits in `../src/` need a page refresh (or a dev-server restart for new files): they're
read from disk, not imported.

## Layout

```
app/                 one folder per route; layout.tsx is the header/footer shell
  feed.xml/route.ts  Atom feed (prerendered)
  sitemap.ts, robots.ts
components/          Header (mobile menu), Footer, Socials, Video, Disclosure, Markdown, PostList
lib/
  site.ts            reads ../src/_data/*.json (site, navigation, series, socials, brand)
  content.ts         reads the Markdown collections; slugs and dates follow Eleventy's rules
  markdown.ts        markdown-it, same engine and options as Eleventy
  youtube.ts         YouTube id parser for privacy-enhanced embeds
app/globals.css      Tailwind import and the brand tokens
scripts/             asset sync before builds, placeholder clean-up after
```

## Brand

Brand tokens are in `app/globals.css` under `@theme` and become Tailwind classes
(`bg-cream`, `text-spool`, `text-sage`, `border-thread`, `bg-forest`...). They mirror
`../src/_data/brand.json`, the source of truth shown on `/brand/`; change the brand there first.

- Headings: Georgia. Body: the system sans-serif. No web fonts are loaded.
- Logos are the files in `../src/img/brand/kit/`, never the name retyped in a font.
- Thread Sage (`thread`) is for lines and decoration only: it's too light for text.
- The running-stitch divider (`.stitch`, dashed Thread Sage) is the recurring motif.

## Going live (not done yet)

1. Jessica reviews the preview; open items are closed (see the pull request).
2. Change `.github/workflows/deploy.yml` to run `npm ci && npm run build` in `web/`
   and upload `web/out` instead of `_site`.
3. Merge to `main`, then check every URL in the old sitemap still answers.
4. Remove the Eleventy files (`eleventy.config.js`, `src/_includes/`, the `.njk` pages,
   root `package.json`) in a separate pull request once the new site has run for a while.
