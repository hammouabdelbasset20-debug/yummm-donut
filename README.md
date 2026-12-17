# Yummm Donut — static site (MapBoost Local)

Five pages, one stylesheet, one small script. No build step, no external fonts, no libraries, no images loaded by the pages (og.png is 19 KB and only for link previews).

    index.html      Home: hero, trust bar, 8 category cards, 3D info tiles, hours, reviews, find us
    menu.html       Menu: 50 entries in 8 sections, 3D category tiles, filter + search, FAQ
    donuts.html     What reviewers order, with prices; before you go
    about.html      Shop at a glance, listing facts, Facebook and app ratings, reviews
    contact.html    Phone, email, address, hours, accessibility, directions
    assets/site.css all styles and tokens
    assets/site.js  mobile menu + today's open status (America/New_York) + menu filter/search
    sitemap.xml, robots.txt, og.png

Weight (uncompressed, HTML + CSS + JS): index 73 KB, menu 96 KB, donuts 62 KB, about 64 KB, contact 60 KB.

## The business (checked 17 December 2026)

- Name: Yummm Donut; type: Donut shop
- Address: 2516 E Franklin Blvd, Ste 9, Gastonia, NC 28056
- Phone: (980) 981-8989; email: yummmdonut@gmail.com (Facebook page)
- Hours: Monday closed; Tuesday to Sunday, 6 AM to 6 PM (Google Maps listing)
- Rating: 4.9 from 468 Google reviews; DoorDash 4.8 from 1k+ ratings; Facebook 100% recommend from 52 reviews
- Accessibility: wheelchair accessible entrance, parking lot, restroom, seating
- Place id: ChIJtRVhwle_VogRrNVrJpnavlU; coordinates: 35.2611729, -81.1322334
- Facebook page: "Fresh coffee and homemade donuts", 5.4K followers, dine-in and in-store pickup, price range $
- Second location: 624 Tyvola Rd, Ste 104, Charlotte

## Menu sources (read 17 December 2026)

- DoorDash and order.online (Gastonia): Original Glazed $1.69, Classic $2.25, Special $2.99 / $3.25, Filled $2.99, donut holes $4.75 / $4.99, boxes $10.25 to $16.25, coffee $1.99 to $3.35, drinks $2.25 to $5.75.
- Grubhub (Gastonia): Original Glazed $1.98, Classic $2.50, same specials and boxes.
- Uber Eats / Postmates (Gastonia): Special $2.99 / $3.25.
- MenuToEat (updated 26 May 2026): 63 entries, lower prices, plus items not on the app menus and half-dozen / dozen box prices.
- Yelp: popular dishes (apple fritter, blueberry glazed, fruity pebble, chocolate cream, maple frosted), no prices.
- Axios Charlotte: lists the Gastonia and Tyvola Rd locations.

Nothing was invented. Where sources disagree the page shows both prices and names the source. Daily flavors, in-store prices and unlisted items are marked to confirm with the owner. All imagery is CSS-drawn.

## Menu page

50 entries: Glazed (1), Classic (8), Special (14), Filled (4), Big donuts (3), Bites (2), Boxes (7), Drinks (11). Every row names its source. Eight 3D category tiles, search box and nine filter chips work with no library; without JS the tiles are plain anchors. FAQ of 8 questions below. JSON-LD: Menu (50 items with prices), FAQPage (matches the visible questions), BreadcrumbList. Home has DonutShop JSON-LD; subpages have BreadcrumbList. Every page has canonical, Open Graph, Twitter card, theme-color. sitemap.xml and robots.txt at the root.

## Palette and contrast (OKLCH tokens in :root)

Cream ground `oklch(0.972 0.022 85)`, surface `0.993 0.010 85`, alt `0.94 0.035 80`; ink `0.245 0.04 340`; muted `0.455 0.04 340`; accent `0.49 0.17 355`; darks `0.245 0.045 45` and `0.285 0.085 330`; eight category tints. Measured contrast: text 15.2:1, muted 6.9:1, accent 6.4:1, white on accent 6.7:1, on-dark 15:1 (13.6 on plum), on-dark muted 9.4:1, accent-on-dark 9.4:1, text on tints 13.6:1+, border 3.3:1.

## Motion and access

CSS-only 3D plates: hero (three per page), eight menu category tiles, six home info tiles. Hover lifts the top layer 40 px in 150 ms; transform/opacity only; all off under prefers-reduced-motion. Skip link, one h1 per page, aria-current, aria-label on graphics and icon-only controls, focus-visible rings, 44px targets, inert main/footer while the mobile sheet is open, Escape closes it, native details FAQ, live item count, no scroll reveals, no gradient text.

## Open it

Open `index.html` or put the folder on any static host. Also zipped as `yummm-donut.zip`.
Hosted: https://hammouabdelbasset20-debug.github.io/yummm-donut/

## Checks run

Tags balanced, one h1, no heading skips, no duplicate ids, every link and anchor resolves, stylesheet loads on all five pages, JSON-LD parses, FAQPage matches visible questions, no raw hex or px in CSS, 50 menu entries present, contrast measured, no external requests, node --check passes. Viewports 1440, 390, 320 reasoned from CSS, not screenshotted (no headless browser here).
