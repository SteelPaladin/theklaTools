# Thekla Set Times

Makes set-times graphics from the original Word template (`set-time-1080-template.docx`) in three formats:

- **9:16 story** (1080×1920 at 72 DPI, 4500×8000 at 300 DPI)
- **A3 poster** (842×1191 / 3508×4961, optional 3 mm bleed and print PDF)
- **Facebook** (2048×1080 / 8533×4500)

## Using it

1. **Event tab**: heading (default `SET TIMES`), an optional line under it (e.g. the date), doors, any number of bands and curfew.
   - Each band has a name and stage time. You can add a logo (PNG with transparency or SVG works best), show it white or in its own colours, and set its size.
   - **Headliner** makes that act bigger. Use the arrows to reorder, and turn doors or curfew off if you don't need them.
   - Times can be shown as `7:30PM`, `7.30PM` or `19:30`, with or without `:00`.
2. **Layout tab**: text size (auto-fit or fixed), columns, running-order area margins, heading and footer position, footer handles and colours. **Show layout guides** outlines the area on the previews.
3. **Export tab**: choose formats, resolution and file type, then **Download zip**.

The current event, settings and logos are saved in your browser. **Start a new event** clears them.

## Fonts and backgrounds

The red flash-art backgrounds are in `assets/backgrounds/`:

- The 9:16 one is the template's background with the baked-in heading and logo removed, because these are now drawn by the tool at any size.
- The A3 and Facebook versions are generated from it. Replace them with designed artwork by updating `assets/brand.json`, or upload one per browser on the Brand tab.

Gotham Ultra and Gotham Medium are commercial fonts and are **not** in this public repo. Upload them once on the Brand tab. Fonts already uploaded in the listings maker in the same browser are used automatically.
