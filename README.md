# Jessica Sew Far

Source for [jessicasewfar.com](https://jessicasewfar.com): sewing tips and tricks for beginners, plus the shops worth knowing about.

Built with [Eleventy](https://www.11ty.dev/) and published to GitHub Pages by GitHub Actions. Posts are Markdown files, edited either in Git or in the browser through [Pages CMS](https://pagescms.org/).

## Next.js site

The live site is built from [`web/`](web/README.md) (Next.js + Tailwind CSS) by `.github/workflows/deploy.yml`.
It reads the content in `src/`, so writing posts in Pages CMS works as before. The Eleventy files below are
kept for now as the rollback path (see `web/README.md`) and will be removed in a later change.

## Writing a post (browser, no Git needed)

1. Sign in at [app.pagescms.org](https://app.pagescms.org) and open this repository.
2. **Quilting tips → Add an entry.** Fill in the title, summary and topics, then write the post.
3. Leave **Draft** on while writing. Saving commits the file, but drafts are never published.
4. Turn **Draft** off and save to publish. The site updates in a minute or two.
5. If the post has **any** affiliate link, switch on **This post contains affiliate links**. That adds the required disclosure.

Shops and channel links (YouTube, Instagram…) are edited the same way, under **Shops** and **Channel links**. A channel with a blank link is hidden.

**Videos:** upload the video to YouTube, then paste its link into the post's **YouTube video link** field. It plays in the post using YouTube's privacy-enhanced mode. Never upload video files to the site; GitHub Pages isn't built for them.

**Photo galleries:** **Photo galleries → Add an entry**, then add photos one by one, each with a description. Resize photos to about 2000 px wide first. Galleries appear under **Gallery** in the menu.

## Working locally

Requires Node.js 20 or newer (22 recommended; see `.nvmrc`).

```bash
npm install
npm start          # dev server at http://localhost:8080, shows drafts
npm run build      # production build into _site/, drafts excluded
```

`/palettes/` is a dev-only page comparing the three colour palette options.

## Project layout

```
src/
  posts/        one Markdown file per tip: YYYY-MM-DD-slug.md → /tips/slug/
  shops/        one Markdown file per featured shop → /shops/slug/
  galleries/    one Markdown file per photo gallery → /gallery/slug/
  pages/        about, contact, find-me, privacy, disclosure, tips & shop indexes
  _data/        site.json (title, URL, Formspree id, analytics), socials.json, navigation.json
  _includes/    layouts and partials (base, page, post, shop, disclosure, socials)
  css/style.css all styles; brand colours are CSS variables at the top
  img/uploads/  images uploaded through Pages CMS
eleventy.config.js   collections, filters, draft handling, RSS feed
.pages.yml           Pages CMS editor configuration
.github/workflows/deploy.yml   build and deploy on every push to main
```

### Front matter for a post

```yaml
---
title: How to sew a straight seam
description: One or two sentences for search results and link previews.
tags: [getting-started, seams]
shops: [example-fabric-shop]   # slugs (file names) from src/shops/
affiliate: false               # true adds the affiliate disclosure box
draft: true                    # true = visible locally only
image: /img/uploads/seam.jpg
imageAlt: Close-up of a straight seam on blue cotton
---
```

## Configuration

| Setting | Where |
|---|---|
| Contact form | Create a free [Formspree](https://formspree.io) form and put its id in `src/_data/site.json` → `formspreeId`. |
| Analytics | Create a [GoatCounter](https://www.goatcounter.com) site and put its code in `site.json` → `analytics.goatcounterCode`. |
| Channel links | `src/_data/socials.json` (or Pages CMS → Channel links). |

## Deployment (one-time setup)

1. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Confirm **Custom domain** is `jessicasewfar.com` and **Enforce HTTPS** is ticked.
3. Account **Settings → Pages → Add a domain**: verify `jessicasewfar.com` to prevent domain takeover.
4. DNS: add `www` as a CNAME record pointing to `jessicasewfar.github.io`.

Every push to `main` then builds and deploys automatically (see the **Actions** tab).
