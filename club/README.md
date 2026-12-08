# Thekla Club Listings

Club-night listings on the Thekla Club template (`theklaClubListings.psd`), in four formats:

- **A3 poster** (842×1191 at 72 DPI, 3508×4961 at 300 DPI; optional 3 mm bleed and print PDF)
- **4:5 post** (1080×1350 / 4500×5625)
- **9:16 story** (1080×1920 / 4500×8000)
- **Facebook** (2048×1080 / 8533×4500)

## Using it

1. Pick a **month, week, custom range or all upcoming** at the top.
2. **Nights tab**: paste nights or import a CSV, then edit each one:
   - date
   - a small line above the name (e.g. `DAZED MUZIC`)
   - the name (press Enter for a second line)
   - small lines below
   - a **LOW TIX** or **SOLD OUT** sticker
   - Hide, to leave a night off

   Pastes can be one line per night (`Fri 4 Sep - Reggaeton Party (low tix)`, `Wed 14 Oct | Club Classics | 90s & 00s`) or poster-style blocks: a date line, then the name, then extra lines. Starter data: the 31 nights from the PSD.
3. **Look tab**:
   - **Background colour**: hue shift, saturation and brightness, plus presets.
   - **QR codes**: left and right can each be the template QR (`qr.fm/5qaP7V`), one made from any link (with the Thekla anchor in the middle), an uploaded QR image, or none.
   - Sticker on/off, the season line (auto from the date range or typed), web address, date style, fonts and custom backgrounds.
4. **Layout tab**: per format columns, text size, page limit, listing area, title and bottom-section size and position, Fatsoma logo, QR on/off and size, plus layout guides.
5. **Export tab**: formats, resolution, PNG/JPG, A3 PDF, then **Download zip**. **Nights as CSV** exports the list to share with someone else.

Nights and settings are saved in your browser.

## Artwork and fonts

- `assets/backgrounds/`: the gradient and grid composited from the PSD for each artboard. The Facebook one is cropped from the A3 artwork.
- `assets/parts/`: the title, stickers, club logo, compass, address block, Fatsoma logo and template QR, extracted from the PSD.
- The title is artwork, because THEGLITCH isn't needed for editable text.
- Gotham Bold (dates and web address) and Gotham Ultra (everything else) are commercial fonts and are **not** in this public repo. Upload them once on the Look tab. Fonts already uploaded in the listings maker are used automatically, with Gotham Medium standing in for Bold until Bold is uploaded.
