# Thekla Listings Maker

Makes Thekla gig-listings graphics from a list of shows, in three formats:

- **9:16 story** (1080×1920 at 72 DPI, 4500×8000 at 300 DPI)
- **4:5 carousel**: cover plus listing slides (1080×1350 / 4500×5625)
- **A3 poster** (842×1191 / 3508×4961, optional 3 mm bleed and print PDF)
- **Facebook** (2048×1080 / 8533×4500): always one page, with columns and text size chosen to fit every show

Pick a month, week or custom date range, paste or import shows, and export a zip of PNG/JPG files at 72 and/or 300 DPI. The layout follows the original InDesign template (`TheklaGigListingsTemplate.idml`).

## Using it

1. **Shows tab**: paste shows one per line (`Sat 12 Dec - Slift`, `2026-12-15 | Peter Capaldi`, `17/12/26, Artist (sold out)`), import a CSV, or edit shows one by one.
2. **Layout tab**: title and subtitle, columns, text size, page limits, listing-area margins, title and footer position, footer and colours. Turn on **Show layout guides** to see the listing area on the previews.
3. **Brand tab**: fonts and background artwork. Defaults are built in; upload a file to override it in your browser.
4. **Export tab**: choose formats, resolution and file type, then **Download zip**.

Shows and uploads are saved **in your own browser**. To hand a list to someone else, use **Export → Shows as CSV** and they import it on the Shows tab.

## Team defaults (backgrounds and fonts)

The flash-design backgrounds are included and load for everyone. Anything listed in `listings/assets/brand.json` is a team default. Put files in `listings/assets/backgrounds/` or `listings/assets/fonts/` and give their paths relative to `assets/`:

```json
{
  "backgrounds": {
    "s916": "backgrounds/IGS white.png",
    "s45c": "backgrounds/Brand Pack 1.png",
    "s45i": "backgrounds/Brand Pack 2.png",
    "a3":   "backgrounds/IGS white.png",
    "fb":   "backgrounds/Facebook.png"
  },
  "fonts": {
    "display": "",
    "body": "",
    "names": ""
  }
}
```

| Key | Used for |
| --- | --- |
| `s916` | 9:16 story background |
| `s45c` | 4:5 carousel cover background |
| `s45i` | 4:5 listing slides background |
| `a3` | A3 poster background (falls back to `s916`) |
| `fb` | Facebook background (without one, the 9:16 side borders are used) |
| `display` | Titles: Garage Gothic Black |
| `body` | Dates and footer: Gotham Medium |
| `names` | Artist names: Gotham Ultra (optional, falls back to `body`) |

**Fonts:** Garage Gothic and Gotham are commercial fonts. Only add them to the repo if it is **private** and your licence covers web use. Otherwise each person uploads them once on the Brand tab, and their browser keeps them.

A file uploaded on the Brand tab overrides the team default in that browser only.

## Hosting

It is a single static page (`listings/index.html`), so GitHub Pages works as is:
**Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.

The page loads JSZip and jsPDF from cdnjs and fallback fonts from Google Fonts.
