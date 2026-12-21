# Jessica Sew Far brand kit

Status: **proposal**. Built from Jessica's Brand HQ notebook (December 2026). Nothing here is final until Jessica picks a direction.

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
