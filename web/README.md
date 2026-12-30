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
components/shop/, lib/shop/   the online shop (below)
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

## The online shop

The shop's pages (`/shop/`, `/products/`, `/products/item/`, `/cart/`, `/checkout/`, `/order/`) and the cart in the header get
everything from [Medusa](https://docs.medusajs.com), a separate service in the private `JSF-Platform` repository. Its
`docs/online-shop.md` explains how it is built, run and deployed.

**It is off unless the site is built with these.** Without them the menu has no shop, there is no cart, and the pages say that the
shop isn't open yet. All of them are public, and end up in the browser. Never put a secret key here.

| Setting | What it is |
|---|---|
| `NEXT_PUBLIC_MEDUSA_URL` | The shop's address, such as `https://shop.example.com` |
| `NEXT_PUBLIC_MEDUSA_KEY` | The shop's **Website** channel key, `pk_...` |
| `NEXT_PUBLIC_STRIPE_KEY` | Stripe's **publishable** key, `pk_test_...`. Without it people can fill a cart, but not pay |
| `NEXT_PUBLIC_BASE_PATH` | Only for a test copy that is served from a folder |

To open the shop on the live site, add the first three as repository **variables** and pass them to the build step in
`.github/workflows/deploy.yml`. Before that, the shop needs everything under "Before the first real order" in its own documentation,
and the privacy policy has to describe orders and payments.

- **Prices and stock are never in the built files.** The browser asks Medusa, so a change in the admin shows at once.
- **One page serves every product** (`/products/item/?name=...`), because a static export can't add pages after it is built.
  Search engines see less of a product that way. If that matters later, build a page for each product too.
- `lib/shop/api.ts` is the only code that talks to Medusa. `components/shop/CartProvider.tsx` keeps the cart: only its ID is stored
  in the browser.
- **Shop** (what Jessica sells) and **Shops** (quilt shops she visits) are different pages.

## Rolling back to Eleventy

The Eleventy site at the repository root still builds from the same content, so going back is one revert:

1. Find the commit (or merge commit) that switched `.github/workflows/deploy.yml` to `web/`.
2. Revert it on GitHub (the pull request's **Revert** button) or locally with `git revert <sha>`
   (add `-m 1` for a merge commit), and merge the revert to `main`.
3. The **Deploy site** action rebuilds Eleventy and publishes `_site/` within a couple of minutes.

The Eleventy files (`eleventy.config.js`, `src/_includes/`, the `.njk` pages, the root `package.json`)
will be removed in a separate pull request once this site has run without problems for a while.
