# Yummm Donut — Gastonia, NC

Static website for Yummm Donut, 2516 E Franklin Blvd, Ste 9, Gastonia, NC 28056 · (980) 981-8989.
Published with GitHub Pages: https://hammouabdelbasset20-debug.github.io/yummm-donut/

## Pages
- `index.html` — home: full-bleed photo hero, stats band, editorial category cards, photo quote band, 3D info tiles, hours, reviews, find us.
- `menu.html` — 50 menu items in 8 sections, section thumbnails and counts, filter chips, search with `#section` URL state, boxes table, back to top, FAQ, menu JSON-LD.
- `gallery.html` — light CSS-column masonry gallery of the donut photos in white round frames, a scroll-turned 3D donut scene and a second marquee, ImageGallery JSON-LD.
- `donuts.html` — what reviewers order, with prices and sources.
- `about.html` — shop facts, listing details, Facebook/ordering ratings, reviews.
- `contact.html` — phone, address, hours, accessibility.

## Build notes (18 December 2026 redesign)
- Base stylesheet `assets/site.css` plus the 3D motion layer `assets/3d.css` and the warm cream theme `assets/theme.css`, all linked as static stylesheets in every page `<head>`, and one small script (`assets/site.js`). No external fonts, libraries, CDNs or trackers; system font stack only.
- Theme (18 December 2026): warm cream `#FFF9F0` page, `#FFF2E4` alt blocks, white `#FFFFFF` cards and footer, ink `#2A1710` (16.3:1), muted `#5E4030` (8.9:1), berry `#A61D44` (7.0:1, fill with `#FFF8EE` text 6.9:1), gold ink `#7A5410` (6.5:1), strong borders `#9C8471` (3.4:1). Accents: berry, strawberry pink, gold and chocolate.
- Black accent layer (18 December 2026, end of `assets/theme.css`): deep warm black `#0B0908` on the header, footer, quote photo band and closing band; black-and-gold primary buttons, filter chips, badges and the hero review stamp; a thin black `#0B0908` 1.5px hairline around the white round photo frames (white + black double frame). Text on black: cream `#FFF9F0` 19.0:1, gold `#F6D28A` 13.7:1, muted `#D8C6B2` 12.0:1, pink `#F4C2CE` 12.7:1; borders on black `#7D6B57` 3.9:1; black text on gold `#E4AE4B` 9.9:1. The cream page stays; no external fonts or libraries added.
- Frames: every photo sits in a thick white circular frame with a soft shadow (home hero, category cards, quote band, donuts page head, about figure); cards have large radii, white borders/pill buttons.
- Logo and wordmark: hand-drawn SVG donut-and-Y mark at `assets/logo.svg` with a 4-unit safe margin inside the 64-unit viewBox (header 46 px, 44 px under 420 px wide, footer 40 px), simplified `assets/logo-mark.svg` for the wordmark dot and the SVG favicon, PNG fallbacks `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`. The wordmark is CSS only (system condensed stack, gold Y, berry "Donut", small donut dot, double gold rule). The hero brand name scales with the viewport so it is never clipped on phones.
- 3D elements (hero donut stage, category cubes, section-head donuts, quote sheets, closing orbit, flipping trust bar numbers) are real HTML and animate in pure CSS; the script only handles the mobile nav, open/closed status, menu filter/search, pointer tilt and the card spotlight. All motion stops under `prefers-reduced-motion`.
- Light and polish layer (18 December 2026, appended to the end of `assets/3d.css`, with selectors that outrank the theme where the two meet): warm halos behind the hero photo and the 3D donut (slow breathing), a diagonal light pass over the hero name, sheen on primary buttons and the review stamp, SVG sparkles and a rotating gold ring with a glint inside the round photo frames, layered soft shadows, a gold chapter chip and gold figures (`#94600C` to `#7A5410`, 5.1:1 to 6.5:1 on cream), a dotted SVG rule between sections, bokeh light on the black bands, and a slow ribbon of the eight menu sections at the top of the quote band. On fine pointers only, a pointer spotlight (CSS `--mx` / `--my`, about 0.8 KB of script) follows the cursor on cards with a 2 to 3 px lift. All new motion is transform and opacity only; under `prefers-reduced-motion` the halos stay as a still glow and the moving parts stop. Sizes: the light layer adds 17.9 KB to `3d.css` (now 28.2 KB raw, 7.2 KB gzipped); all CSS 108.1 KB raw (24.5 KB gzipped); `site.js` 9.3 KB. Ideas taken from Bernice Bakery (repeating word band, crumb drift, round stamp glint, heavy title over a photo), Impasto Forno Antico (product-name ribbon on the dark band), Orchestrated and Latente (lights that glow and dim, one directed light beam), The Pudding and Yogi Suria and The Content Architecture (numbered chapter chip), AVF Dental and Calm and Keith Homemade Cakes (trust figures in gold), Aesop (cream and ink kept calm).
- Home hero image is preloaded (`fetchpriority="high"`); every other image is `loading="lazy"` with `width`/`height` and a `srcset`.
- Photos live in `assets/img/`, WebP, widths 480/960/1440, quality 70–76, each file under 120 KB.
- `og.jpg` and the favicons are built by `tools/make_og.py` and the logo script; the social preview is 1200x630 on the cream theme.

## Stock photos (illustrations, not the shop's own)
The site marks every photo as a stock illustration in its alt text and in the footer; the owner's own photos are meant to replace them.

| File | Subject | Photographer | Source | License |
| --- | --- | --- | --- | --- |
| `hero-*.webp` | Stack of sprinkled donuts on black | jenca martinez | Pexels | Pexels License |
| `glazed-*.webp` | Three glazed donuts on a white plate | Italo Guimas | Pexels | Pexels License |
| `special-*.webp` | Reuses the hero photo (stack of sprinkled donuts on black) | jenca martinez | Pexels | Pexels License |
| `filled-*.webp` | Cream and jam filled sugar-dusted donuts | Sa Nguyễn | Pexels | Pexels License |
| `drinks-*.webp` | Coffee mug beside two iced donuts | Evgeniy Smersh (@igrindphoto) | Unsplash | Unsplash License |
| `boxes-*.webp` | Box of fresh glazed donuts | Mahoney Fotos | Pexels | Pexels License |
| `holes-*.webp` | Reuses the filled-donut photo (sugar-dusted filled donuts) | Sa Nguyễn | Pexels | Pexels License |
| `band-*.webp` | 16:9 crop of the hero photo | jenca martinez | Pexels | Pexels License |

Pexels License: https://www.pexels.com/license/ · Unsplash License: https://unsplash.com/license

## Sources for the facts on the site (checked 17 December 2026)
- Google Maps listing (rating 4.9 from 468 reviews, hours, address, accessibility, reviews).
- Facebook page (intro, 100% recommend from 52 reviews, dine-in and pickup).
- Online ordering menus: DoorDash, Grubhub, Uber Eats, order.online; MenuToEat listing (May 2026).
- Yelp (reviews and popular dishes), Axios Charlotte (second location in Charlotte).

- Finish pass (18 December 2026, appended to the end of `assets/theme.css`): a wavy SVG rule centred on every section seam, one clean band per tint (blush `#FBEDF2` for `Section--dark`, cream-2 for `Section--alt`), single-spacing in `SectionHead`, a 13 px floor on labels and notes, consistent trust-bar figures (4.9/5, 4.8/5) with tabular numerals, quiet cream accessibility chips instead of black pills, a working 3D icon lift on info tiles, gold hairline frames on cards and header, 44 px link targets, a soft gradient type shadow under the hero name, a gentle idle dance and staggered entrance for the hero photo and an SVG rotating seal (Fresh · Handmade · Gastonia NC) on the hero photo, big ghost chapter numbers (01–04) behind section heads, and the quote-band word ribbon rebuilt with the shop name, 13 px type and a doubled strip so wide screens show no gap. Removed the unused `assets/light.css` and dead selectors (GlyphCup, GlyphPin, Hero__shade, Brand__mark/name, PhotoBand--short, unused IconPlate and CatCard variants, unused keyframes). Sizes: all CSS 106.5 KB raw (21.1 KB gzipped; comments and dead rules stripped), `site.js` 9.5 KB (2.9 KB gzipped). Every text pair checked at 4.5:1 or more (ink 16.3:1, muted 8.9:1, berry 7.0:1, gold ink 6.5:1 on cream; ink 15.1:1 on blush; gold-on-black 13.7:1). Motion stays transform and opacity only and stops under `prefers-reduced-motion`. Ideas: Bernice Bakery (round rotating stamp), Yogi Suria (chapter counters), Fine Acts (spaced name card), Griflan Labs (thin horizontal ribbon), AVF Dental (quiet trust figures), The Pudding (numbered chapters), Impasto Forno Antico (word ribbon on the dark band).

- Development round (18 December 2026, appended to the end of `assets/theme.css`, script in `assets/site.js`): new `gallery.html` linked from the header and footer menus of all six pages; a fixed mobile-only Call and Directions bar that appears after a short scroll (44 px targets, body bottom padding so it never covers content); a live open/closed badge in the hero of every page computed in America/New_York time; per-section photo thumbnails, item counts and a Back to top button on the menu page, with the filter state mirrored in the URL hash (`#glazed`); a How to order section on the home page (Dine-in, Pickup, Delivery through DoorDash, Grubhub, Uber Eats and order.online) with 3D tiles that flip in on scroll, a pure-CSS coffee cup with rising steam, and a Visit us section with a map link and access notes on the home and contact pages; a scroll-driven spinning donut scene and a second black marquee on the gallery page. Sizes after this round: all CSS 118.1 KB raw, `site.js` 10.9 KB raw; no external fonts, libraries or images added; every photo is reused from `assets/img/`. Ideas taken from the study notes: scroll-driven `animation-timeline: view()/scroll()`, CSS-columns masonry, scroll-state URL hash, and 3D cards kept light in plain CSS. All motion stays transform and opacity only and stops under `prefers-reduced-motion`.
