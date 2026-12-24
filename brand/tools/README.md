# Logo drawing scripts

These scripts draw the final logo kit in [`src/img/brand/kit/`](../../src/img/brand/kit/), so a color, size or tagline can be changed without redrawing anything by hand. The website build doesn't use them.

| File | What it does |
|---|---|
| `kit.py` | Makes every logo version, the round JSF badge, favicons and social sizes |
| `build.py` | Draws the logo: traced name and spool, redrawn thread and needle, tagline |
| `icons.py` | Draws the JSF spool ideas: A label, B wound words, C round badge (the one in use) |
| `textpath.py` | Turns text into outlines, so the files don't need the fonts installed |
| `paths.json` | The traced name and spool |
| `trace.py` | Makes `paths.json` from Jessica's draft. Only needed if the drawing itself changes |

## Run it

You need Python 3.13 or newer, the Cairo library and two free fonts (SIL Open Font License). Put the fonts in `brand/tools/fonts/`, which Git ignores, or set `BRAND_FONTS` to their folder:

- `Lato-Italic.ttf` **version 2.015**, from the Debian, Ubuntu or Fedora Lato package. The Google Fonts copy is an older version with slightly different letters.
- `Gelasio-Bold.ttf`, from Google Fonts. It draws the letters JSF.

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r brand/tools/requirements.txt
python brand/tools/kit.py /tmp/brand-kit
```

Compare the result with the current kit, then copy over the files you meant to change. On 2026-12-24 the drawing in all 18 SVG files matched the kit exactly.

`kit.py` puts the profile pictures, banner and other social sizes in `social/`, and the favicons in `web/`. It doesn't make `social/profile-picture_badge_1080.png`.

To trace a new draft, install `potrace` and run `python brand/tools/trace.py <1024x1024 PNG> brand/tools/paths.json`. The positions in the scripts fit Jessica's draft, `Logo/Designer (1).png` in OneDrive, so a different drawing needs new ones.
