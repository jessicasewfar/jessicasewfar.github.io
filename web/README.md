# jessicasewfar.com: Next.js + Tailwind CSS

This folder is the next version of [jessicasewfar.com](https://jessicasewfar.com), built with
[Next.js](https://nextjs.org/) (App Router, TypeScript) and [Tailwind CSS](https://tailwindcss.com/) v4.
`.github/workflows/deploy.yml` builds this folder and publishes `out/` to GitHub Pages on every push to `main`.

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

## Rolling back to Eleventy

The Eleventy site at the repository root still builds from the same content, so going back is one revert:

1. Find the commit (or merge commit) that switched `.github/workflows/deploy.yml` to `web/`.
2. Revert it on GitHub (the pull request's **Revert** button) or locally with `git revert <sha>`
   (add `-m 1` for a merge commit), and merge the revert to `main`.
3. The **Deploy site** action rebuilds Eleventy and publishes `_site/` within a couple of minutes.

The Eleventy files (`eleventy.config.js`, `src/_includes/`, the `.njk` pages, the root `package.json`)
will be removed in a separate pull request once this site has run without problems for a while.
