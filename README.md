# Thekla Tools

Small web tools for Thekla, Bristol.

| Tool | What it does |
| --- | --- |
| [Stage times](stagetimes/) | The plain A4 timings sheet for bands and crew (load in, soundchecks, doors, sets, stage clear, curfew), with an optional band logo and clash checks. |
| [Statements](statement/) | Notices for cancelled, postponed or rescheduled shows: header and statement on flash-art or plain backgrounds, as 4:5, A3, 9:16 and Facebook 2048×1080. See [statement/README.md](statement/README.md). |
| [Just announced](announced/) | Newly announced gigs with per-show on-sale dates, pre-sales, tags and a caption (4:5, 9:16, Facebook). See [announced/README.md](announced/README.md). |
| [Brand guidelines](brand/) | Thekla's colours, fonts, logo, flash art, layout and copy rules, plus the Pressure and Pop Confessional club nights. |
| [What's on this week](week/) | The week's gigs and club nights in one post (4:5, 9:16, Facebook), pulled from the listings tools or pasted. See [week/README.md](week/README.md). |
| [Set times](settimes/) | Set-times graphics with doors, band names or logos, and curfew: 9:16 story, A3 poster and Facebook 2048×1080. See [settimes/README.md](settimes/README.md). |
| [Club listings](club/) | Club-night listings on the Thekla Club template: A3, 4:5, 9:16 and Facebook 2048×1080, with QR codes, LOW TIX / SOLD OUT stickers and background colour shifts. See [club/README.md](club/README.md). |
| [QR codes](qr/) | On-brand QR codes for links, text, Wi-Fi, email and phone: Thekla colourways, dot and corner styles, centre logos, captions, PNG and SVG, with a built-in scan check. See [qr/README.md](qr/README.md). |
| [Listings maker](listings/) | Gig-listings graphics from a list of shows: 9:16 story, 4:5 carousel, A3 poster and Facebook 2048×1080, exported at 72 and 300 DPI. See [listings/README.md](listings/README.md). |

## Flash artwork

`assets/flash/` holds Jamie Muck's flash as vectors, traced from the original artwork:
- `svg/black|red|navy|white/thekla-flash-*.svg`: every piece on its own, full detail (also in `thekla-flash-svg.zip`)
- `svg/thekla-flash-sprite.svg`: all pieces as `<symbol>`s for web pages
- `flash.json` + `flash.js`: lighter data and the seeded layout script (`TheklaFlash.draw`) used by the home page, the brand page and the **Shuffled from a seed** option in What's On This Week and Just Announced
- `strips.js`: fills any `[data-flash]` element with a shuffled band

Credit Jamie Muck wherever the flash is used outside Thekla's own artwork.
