# Yummm Donut — static site (MapBoost Local)

Five pages, one stylesheet, one small script. No build step, no external fonts, no libraries, no images to download.

    index.html      Home: hero, menu overview (8 category cards), info tiles 3D, hours, review quotes, find us
    menu.html       Full menu: 50 entries in 8 sections with prices and sources
    donuts.html     What reviewers order, with prices; before you go; FAQ
    about.html      The shop at a glance, listing facts, Facebook and app ratings, reviews
    contact.html    Phone, email, address, hours, accessibility, directions
    assets/site.css all styles and tokens
    assets/site.js  mobile menu + today's open status (America/New_York) + light motion

## The business

Checked 17 December 2026:

- Name: Yummm Donut
- Type: Donut shop
- Address: 2516 E Franklin Blvd, Ste 9, Gastonia, NC 28056
- Phone: (980) 981-8989
- Email: yummmdonut@gmail.com (Facebook page)
- Hours: Monday closed; Tuesday to Sunday, 6 AM to 6 PM (Google Maps listing)
- Rating: 4.9 from 468 Google reviews
- Accessibility: wheelchair accessible entrance, parking lot, restroom, seating
- Place id: ChIJtRVhwle_VogRrNVrJpnavlU
- Map link: https://www.google.com/maps/place/?q=place_id:ChIJtRVhwle_VogRrNVrJpnavlU
- Coordinates: 35.2611729, -81.1322334

Facebook page (read 17 Dec 2026): "Fresh coffee and homemade donuts" intro, 5.4K
followers, 100% recommend from 52 reviews, dine-in and in-store pickup, price
range $, email above. A post on 17 Dec 2026 mentions the Tyvola (Charlotte)
location selling out.

## Menu sources (all read 17 December 2026)

- DoorDash and order.online (Gastonia shop): current prices — Original Glazed
  $1.69, Classic $2.25, Special $2.99 / $3.25, Filled $2.99, donut holes $4.75 /
  $4.99, boxes $10.25 to $16.25, coffee $1.99 to $3.35, drinks $2.25 to $5.75.
- Grubhub (Gastonia): Original Glazed $1.98, Classic $2.50, Special $2.99 /
  $3.25, same box prices, filled $2.99. Listing dated 12 March 2026.
- Uber Eats / Postmates (Gastonia): Special $2.99 / $3.25, matches DoorDash.
- MenuToEat (updated 26 May 2026): 63 entries — lower prices (glazed $1.39), plus
  items not on the current app menus: glazed coconut, cake, powdered, M&M
  candies, chocolate coconuts, almond chips, twists, long johns, big donuts
  (apple fritter, cinnamon roll, big twist), half-dozen and dozen prices.
- Yelp: popular dishes name apple fritter, blueberry glazed, fruity pebble,
  chocolate cream, maple frosted, specialty donuts, pastries (no prices).
- Axios Charlotte: lists Yummm Donuts at 2516 E Franklin Blvd and 624 Tyvola Rd,
  Charlotte.

Nothing was invented. Where sources disagree the page shows both prices and says
which source each comes from. Daily flavors, in-store prices and anything not
listed are marked "to confirm with the owner". No menu photos were copied from
the delivery apps; all imagery is CSS-drawn.

## Menu page

50 entries in eight sections: Glazed (1), Classic (8), Special (14), Filled (4),
Big donuts (3), Yummm Bites (2), Boxes (7), Coffee and drinks (11). Every row
names the source it was listed on. JSON-LD `Menu` schema lists the priced items.
MenuToEat's 63 entries include size variants (half dozen/dozen separately), which
are shown in the box table as two columns instead of 50+ duplicate rows.

## Palette (all tokens in :root)

- Warm cream ground `oklch(0.972 0.022 85)`, surface `0.993 0.010 85`, alt
  `0.94 0.035 80` (peach cream).
- Ink `oklch(0.245 0.04 340)` deep plum, muted `0.455 0.04 340`.
- Raspberry accent `oklch(0.49 0.17 355)`, hover `0.41 0.15 355`, plum ink
  `0.40 0.125 330`; on-accent `0.99 0.006 85`.
- Dark bands: chocolate `oklch(0.245 0.045 45)` and berry plum
  `oklch(0.285 0.085 330)`; soft `0.32 0.05 45`.
- Sweets: donut pink `oklch(0.70 0.155 5)`, caramel gold `0.79 0.13 78`, dough
  `0.78 0.10 70`; accent on dark `0.84 0.105 5`.
- Eight category tints for menu cards and tags (cream, blush, rose, lilac,
  caramel, peach, berry, latte).
- Soft gradient on the big h1 (`.GradientText`, 6.3:1+ at every stop, plain ink
  fallback) with a slow drift, off under reduced motion.
- Contrast measured in OKLCH -> sRGB (WCAG): text on background 15.2:1, muted
  6.9:1, accent 6.4:1, white on accent 6.7:1, on-dark 15.1:1 (13.6 on plum),
  on-dark muted 9.4:1 (8.5 on plum), accent-on-dark 9.4:1, text on every tint
  13.6:1+, border 3.3:1.

## CSS-drawn 3D icons

Three tilted plates with `preserve-3d`, `translateZ` and `perspective`, floating
on their own. Home: donut with sprinkles (turns), coffee cup with steam, map pin
(bobs). Menu page: bakery box with opening lid, braided twist (sways), iced cup
with straw. All motion is transform/opacity, transform-only, and off under
`prefers-reduced-motion`.

## Info tiles 3D

Six fact tiles on the home page under "Yummm Donut at a glance": 4.9 from 468
Google reviews; 6 AM to 6 PM, Tuesday to Sunday, closed Monday; phone
(980) 981-8989; 2516 E Franklin Blvd, Ste 9, Gastonia, NC 28056; 50 menu items
in 8 sections; and dine-in, in-store pickup and delivery through DoorDash,
Grubhub, Uber Eats and order.online, with the second location at 624 Tyvola Rd,
Ste 104, Charlotte. Every fact repeats what the rest of the site already
states. Each tile is a back slab, a face and an icon layer at different
translateZ, with its own float rhythm (6.4 s to 8.6 s), a pointer tilt on fine
pointers and the icon layer lifting 40 px on hover. Pure CSS and inline SVG,
off under reduced motion, contrast 5.7:1 or better on every tile.

## ASTryx rules, as far as this environment allows

The Astryx CLI is React 19 + StyleX and needs npm, which this sandbox does not
have. The site keeps the saved "astryx" skill mapping: tokens named like Astryx
tokens (`--color-*`, `--space-*`, `--radius-*`, `--font-*`), component classes
`Button`, `Badge`, `Card`, `Sidebar`, `Stack`, `Cluster`, `Grid`, `Table`,
`Accordion`, `Link`, `is-`/`has-` flags, `aria-label` for icon-only controls, and
template primitives rather than one-off layouts.

## Design rules from "بناء وتصميم الواجهات"

- No raw hex or px in the stylesheet; all colours are tokens in :root.
- No external fonts (system sans + system serif), no images, no libraries.
  Weight: 5 HTML pages 9-37 KB each, CSS 52 KB, JS 7 KB.
- Multi-page with shared header and footer, `aria-current="page"`, one h1 per
  page, skip link, 44px targets, `:focus-visible` rings, native `<details>`
  FAQ, labelled tables, reduced-motion respected.
- Local business JSON-LD on the home page (`DonutShop` with `hasMenu`, `email`,
  `priceRange`) and `Menu` JSON-LD on the menu page.
- Motion layer 2: scroll reveal once, count-up numbers, pointer spotlight and
  gentle tilt (fine pointers only), rating meter fill, shimmer sweep — all
  vanilla CSS/JS, hidden behind `has-reveal` so no-JS keeps everything visible.

## Open it

Open `index.html` in a browser, or put the folder on any static host. The folder
is also zipped as `yummm-donut.zip`.

Hosted:
- https://hammouabdelbasset20-debug.github.io/yummm-donut/
- Pally page pge_01ma2kxt3rckgp1rzec9ndx1nh

## Checks run before hand-off

- All five pages parse with balanced tags; one h1 each; no skipped heading
  levels; no duplicate ids.
- Every internal link and anchor resolves; header and footer identical across
  pages apart from `aria-current`.
- JSON-LD on index and menu pages parses as JSON.
- No raw hex colours and no px values in the stylesheet; colours only inside the
  `:root` tokens.
- Open/closed status logic unchanged: open, closing time, Monday, before opening
  and after closing.
- No external request is made by any page.
- Viewports 1440, 390 and 320 reasoned from the CSS grid and clamp values, not
  screenshotted: no headless browser is available in this sandbox.
