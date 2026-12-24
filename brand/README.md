# Jessica Sew Far brand kit

Status: **FINAL logo chosen 2026-12-23**. It is version 4 of Jessica's own design: the spool, her name, the thread with a loop, the needle, and the tagline "One Stitch, One Mile, One Adventure at a Time".

- **Brand guide (start here):** [jessicasewfar.com/brand/](https://jessicasewfar.com/brand/). It's `noindex`, not in the menu, and has every logo with downloads, colors, fonts, rules and voice.
- **Source of truth for tools and AI:** [`src/_data/brand.json`](../src/_data/brand.json). The brand page is built from it, so change the brand there.
- **Files:** [`src/img/brand/kit/`](../src/img/brand/kit/).
  - `svg/` and `png/`: `logo`, `logo_no-tagline`, `logo_square`, `logo_no-tagline_square`, `badge` and `icon`, each in green, `_light` and `_cream`.
  - `social/`: profile picture, YouTube banner, end card, link preview and watermarks.
- **On the site:**
  - The header uses `logo`, with the tagline, and the home page uses `badge`, the round JSF spool (Eric, 2026-12-23, "for now"). All three JSF spool ideas stay on [/logo-review/](https://jessicasewfar.com/logo-review/) for Jessica.
  - The favicon, `apple-touch-icon.png` and the link preview `og-default.png` come from the kit.
  - The site palette is now **D: Thread & Spool**, which matches the logo.
- **Masters:** the OneDrive folder `Logo/Jessica Sew Far logo final 2026-12-23`. The scripts that draw the kit are in [`tools/`](tools/README.md).

Everything below is the **history** of how the brand was chosen: the earlier directions, palettes and rounds. It's kept for reference and isn't current.

## The brand in one place

| | |
|---|---|
| Name | Jessica Sew Far |
| Tagline | One stitch, one mile, one adventure at a time. |
| Signature phrase | Let's see how far we sew! |
| Who | A beginner quilter and runner sharing the journey |
| Recurring series | What I've Learned Sew Far · Mistakes I've Made Sew Far · The Journey Sew Far Quilt · Miles Sew Far |
| Journey Quilt line | One shop. One block. One memory at a time. |

## Logo directions

All three share the same idea: quilting (a quilt block or patch), the journey (a running-stitch line that doubles as a route or a race course) and her own voice (a handwritten "Sew Far"). Files are in [`concepts/`](concepts/).

| Direction | Files | Feel | Best for |
|---|---|---|---|
| **1. Stitch Route** | `d1-wordmark*.svg`, `d1-avatar.svg` | A sawtooth-star block with a dashed stitch path that runs to a heart, like a route on a map | Website header, video end cards |
| **2. Journey Badge** (recommended) | `d2-badge.svg`, `d2-wordmark*.svg` | A round "patch" badge with the tagline stitched around the edge and the star block in the centre | Social profile pictures (they are cropped to circles), stickers, Ko-fi, merch |
| **3. Quilt Patch monogram** | `d3-patch.svg`, `d3-wordmark.svg` | A terracotta "J sf" patch with stitched edges | App icon, watermark on photos |

**Why Direction 2:** Instagram, YouTube, Facebook, TikTok and Ko-fi all crop the profile picture to a circle, and the badge is designed for that crop. It carries the tagline, works as a sticker or iron-on patch later, and the star block on its own makes a clean favicon and video watermark. Direction 1's route idea can still be used as a design element (dashed "stitch" dividers) without being the logo.

The website on this branch uses Direction 2 so it can be seen in place. Switching direction means swapping the files in `src/img/brand/`.

## Direction 4: Thread Name (Jessica's idea, round 1, 2026-12-21)

Jessica's own logo drafts (Canva and Microsoft Designer, kept in the OneDrive `Logo` folder) all show a spool and a needle joined by thread. Her wish: **her name written in one unbroken thread, from the spool to the needle**. Every letter joins the next: J runs into e, the F crossbar runs into the a, the capital S is drawn by the thread as a cursive S that runs into "ew", and the i has no dot (a loose dot would be a second piece of thread). Status: **for Jessica's review**, nothing final.

Review page: [jessicasewfar.com/logo-review/](https://jessicasewfar.com/logo-review/) (not in the menu, `noindex`, left out of the sitemap). Anyone with the link can see it.

| Concept | File stem | Idea | Best for |
|---|---|---|---|
| A1 | `A1_thread-name_flat-spool` | One line, solid spool, loop between "Jessica" and "Sew", tagline "Let's see how far we sew" | Header, YouTube banner, end cards |
| A2 | `A2_thread-name_line-spool` | A1 with outline spool and needle | Same as A1, lighter feel |
| A3 | `A3_thread-name_no-tagline` | A1 without tagline | Watermark, phone header |
| B | `B_stacked` | "Jessica" over "Sew Far", thread sweeps between the lines; tagline "Quilting • Running • Life's Adventures" | Square posts, cards |
| C / C2 | `C_icon_J-thread` / `_no-text` | Spool, thread drawn as a J, needle | Profile pictures, favicon |

Files: [`../src/img/brand/thread-name/`](../src/img/brand/thread-name/). Each concept has `_transparent` (green, for light backgrounds) and `_transparent-light` (cream and light sage, for dark backgrounds), as SVG (master) and PNG. Cream-background previews are in the OneDrive folder `Logo/Thread name concepts 2026-12-21`.

Colours (sampled from Jessica's Canva logo, slightly different from the site's Sage Studio palette): cream `#F3F0EB`, dark green `#2C4434`, sage `#5A7A60`, thread/name `#4D6E52`, light sage `#A3BBA0`; light version uses cream and `#C9D8C3`.

Type: **Sacramento** (monoline script, so the name reads as one thread) for the name, **Lato** for taglines. Both SIL Open Font License, free for commercial use. Letters are converted to shapes in the files.

**Round 2 (2026-12-21):** Jessica picked **A2** ("def not B or C") and asked for the needle to point down and for the tagline "One stitch, one mile, one adventure at a time". The files are `A2-r2_thread-name_needle-down` (with tagline) and `A2-r2_thread-name_needle-down_no-tagline`, and they're shown first on the review page. It's still a draft until she confirms.

**Spool and needle line art (2026-12-21):** a separate, text-free concept from Eric's brief. It's a forest-green outline spool, one sage thread in a single curve through the eye of a slender needle that points down, on warm ivory `#F8F4EA`, with no fills and no lettering. The files are `spool-needle_line-art` (`_transparent`, `_transparent-light`). A square 1080 px version is in the OneDrive folder `Logo/Spool and needle line art 2026-12-21`. It's shown on the review page between round 2 and round 1.

**Spool and needle, continuous line v2 (2026-12-21):** redrawn after Eric's feedback that the spool should be more artistic, organic and flowing, like continuous-line art. The spool is one hand-drawn line with soft flanges and a gently waisted barrel; three thin wrap lines suggest the thread; the sage thread starts as the top wrap and curves through the needle's eye. Same colours. Files: `spool-needle_continuous-line` (`_transparent`, `_transparent-light`); square and ivory versions are in OneDrive `Logo/Spool and needle line art v2 2026-12-21`. Shown first in the line-art section, with v1 below it for comparison.

If Jessica confirms, the next step is to swap it into `src/img/brand/` (header, favicon, link preview) and decide whether the site palette moves to her Canva greens.

## Colours

Sage Studio (already the site palette) plus two quilt-block colours.

| Name | Hex | Use |
|---|---|---|
| Sage | `#4d6b42` | Primary: buttons, links, badge ring |
| Terracotta | `#a9533a` | "Sew Far" script, accents |
| Thimble gold | `#d4a24c` | Star-block centre. Decorative only: too light for text |
| Linen | `#efe6d8` | Star-block background |
| Cream | `#f7f8f3` | Page background |
| Ink | `#263028` | Text, "Jessica" |

## Type

- **Fraunces** (serif) for "Jessica" and small caps lines
- **Caveat** (handwritten) for "Sew Far"

Both are free under the SIL Open Font License ([licence](FONT-LICENSE-OFL.txt)). The logo files have the letters converted to shapes, so they display correctly without the fonts installed. Install the fonts from Google Fonts for Canva, CapCut or video titles.

## Ready-to-upload files

| File | Use |
|---|---|
| `exports/profile-badge-1080.png` | Profile picture on Instagram, YouTube, Facebook, TikTok, Ko-fi |
| `exports/star-block-512.png` | Watermark, small icon |
| `exports/wordmark-tagline-2000.png` | YouTube banner and video end cards (place on a cream background) |
| `../src/img/brand/og-default.png` | Link preview image used by the website |

## Rules of thumb

- Leave space around the logo at least the height of the "J".
- Don't recolour, stretch or add effects to the logo. On dark photos use the badge, which carries its own background.
- Keep gold off text.

## Jessica's pick: her Designer draft with the new tagline (2026-12-21)

Jessica chose her own draft `Logo/Designer (1).png` (script name, line spool, sage thread with one loop, needle). It was traced to vector (potrace) from a copy; the original file is unchanged. The tagline "Let's see how far we sew!" was replaced with "One Stitch, One Mile, One Adventure at a Time" in Lato Italic. Colours sampled from her image: dark green `#1E2A18`, sage `#818D6D`, tagline `#515449`, cream `#F7F3EE`. Files: `jessica-sew-far_spool-needle` and `_no-tagline` (`_transparent`, `_transparent-light`); square and cream versions are in OneDrive `Logo/Jessica pick new tagline 2026-12-21`. Shown first on `/logo-review/`. It started as an AI image, so redraw it by a designer before any trademark filing.

**Version 2 (2026-12-23):** tagline centred between the spool and the needle; the free thread is redrawn as one smooth stroke along her drawing's centreline; the needle is redrawn cleanly with an open eye (thread in front up to the eye, behind after); the name and spool are retraced without grey fringes. Same file names on the site; OneDrive `Logo/Jessica pick v2 2026-12-23` (v1 kept in `Jessica pick new tagline 2026-12-21`).

**Version 3 (2026-12-23):** the wound thread on the spool is redrawn as eight smooth, evenly spaced arcs clipped to the barrel. Everything else is unchanged from v2. OneDrive `Logo/Jessica pick v3 2026-12-23`.

**Version 4 (2026-12-23):** the loose thread now starts as one of the wraps on the front of the spool and flows straight off it, so it's connected to the spool. OneDrive `Logo/Jessica pick v4 2026-12-23`.
