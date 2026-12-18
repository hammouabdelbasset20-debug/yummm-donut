# Yummm Donut — Gastonia, NC

Static website for Yummm Donut, 2516 E Franklin Blvd, Ste 9, Gastonia, NC 28056 · (980) 981-8989.
Published with GitHub Pages: https://hammouabdelbasset20-debug.github.io/yummm-donut/

## Pages
- `index.html` — home: full-bleed photo hero, stats band, editorial category cards, photo quote band, 3D info tiles, hours, reviews, find us.
- `menu.html` — 50 menu items in 8 sections, filter chips, search, boxes table, FAQ, menu JSON-LD.
- `donuts.html` — what reviewers order, with prices and sources.
- `about.html` — shop facts, listing details, Facebook/ordering ratings, reviews.
- `contact.html` — phone, address, hours, accessibility.

## Build notes (18 December 2026 redesign)
- Base stylesheet `assets/site.css` plus the 3D motion layer `assets/3d.css` and the warm cream theme `assets/theme.css`, all linked as static stylesheets in every page `<head>`, and one small script (`assets/site.js`). No external fonts, libraries, CDNs or trackers; system font stack only.
- Theme (18 December 2026): warm cream `#FFF9F0` page, `#FFF2E4` alt blocks, white `#FFFFFF` cards and footer, ink `#2A1710` (16.3:1), muted `#5E4030` (8.9:1), berry `#A61D44` (7.0:1, fill with `#FFF8EE` text 6.9:1), gold ink `#7A5410` (6.5:1), strong borders `#9C8471` (3.4:1). Accents: berry, strawberry pink, gold and chocolate.
- Frames: every photo sits in a thick white circular frame with a soft shadow (home hero, category cards, quote band, donuts page head, about figure); cards have large radii, white borders/pill buttons.
- Logo and wordmark: hand-drawn SVG donut-and-Y mark at `assets/logo.svg` with a 4-unit safe margin inside the 64-unit viewBox (header 46 px, 44 px under 420 px wide, footer 40 px), simplified `assets/logo-mark.svg` for the wordmark dot and the SVG favicon, PNG fallbacks `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`. The wordmark is CSS only (system condensed stack, gold Y, berry "Donut", small donut dot, double gold rule). The hero brand name scales with the viewport so it is never clipped on phones.
- 3D elements (hero donut stage, category cubes, section-head donuts, quote sheets, closing orbit, flipping trust bar numbers) are real HTML and animate in pure CSS; the script only handles the mobile nav, open/closed status, menu filter/search and pointer tilt. All motion stops under `prefers-reduced-motion`.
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
