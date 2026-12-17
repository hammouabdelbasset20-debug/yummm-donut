# Yummm Donut — Gastonia, NC

Static website for Yummm Donut, 2516 E Franklin Blvd, Ste 9, Gastonia, NC 28056 · (980) 981-8989.
Published with GitHub Pages: https://hammouabdelbasset20-debug.github.io/yummm-donut/

## Pages
- `index.html` — home: full-bleed photo hero, stats band, editorial category cards, photo quote band, 3D info tiles, hours, reviews, find us.
- `menu.html` — 50 menu items in 8 sections, filter chips, search, boxes table, FAQ, menu JSON-LD.
- `donuts.html` — what reviewers order, with prices and sources.
- `about.html` — shop facts, listing details, Facebook/ordering ratings, reviews.
- `contact.html` — phone, address, hours, accessibility.

## Build notes (December 2026 redesign)
- Base stylesheet `assets/site.css` plus the 3D motion layer `assets/3d.css` and the dark theme overrides `assets/theme.css`, all linked as static stylesheets in every page `<head>`, and one small script (`assets/site.js`). No external fonts, libraries, CDNs or trackers; system font stack only.
- Theme (17 December 2026): black luxury dark mode. Page `#050505`, cards `#0D0B0A`, alt blocks `#14100E`, plum band `#1A0811`, cream text `#F8F0E2`, gold `#E8B45C`/`#F6CE86`, berry `#F26A96` text and `#A61D44` fill, pink `#F4A9C0`, component borders `#6B5F55` (3.3:1 on black).
- Logo and wordmark: hand-drawn SVG donut-and-Y mark at `assets/logo.svg` (header 44 px, footer 56 px), simplified `assets/logo-mark.svg` for the wordmark dot and the SVG favicon, PNG fallbacks `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`. The wordmark is CSS only (system condensed stack, gold Y, pink "Donut", small donut dot, double gold rule).
- 3D elements (hero donut stage, category cubes, section-head donuts, quote sheets, closing orbit, flipping trust bar numbers) are real HTML and animate in pure CSS; the script only handles the mobile nav, open/closed status, menu filter/search and pointer tilt. All motion stops under `prefers-reduced-motion`.
- Home hero image is preloaded (`fetchpriority="high"`); every other image is `loading="lazy"` with `width`/`height` and a `srcset`.
- Photos live in `assets/img/`, WebP, widths 480/960/1440, quality 70–76, each file under 120 KB.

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
