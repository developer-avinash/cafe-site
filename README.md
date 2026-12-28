# BREW & BLOOM — Premium Specialty Café Website Demo

A warm, editorial, responsive café website built using **HTML5**, **CSS3**, and **Vanilla JavaScript** only — no frameworks or build steps required.

**Tagline:** *"A Little Pause. A Lot of Flavor."*

## Project Structure

```text
cafe-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/      # Local high-resolution editorial photography
│   ├── icons/       # SVG favicon
│   └── logo/        # SVG brand wordmark
└── README.md
```

## Key Features

- **Editorial Design & Typography**: Paired `Cormorant Garamond` headings with `DM Sans` body text over a warm cream, espresso, bronze, and olive palette.
- **Sticky & Mobile Navigation**: Transparent-to-frosted scroll transition, active section highlighting, and animated mobile drawer menu.
- **Interactive Menu**: 17 sample items across *Coffee*, *Non-Coffee*, *Food*, and *Desserts* with instant category filtering.
- **Functional Shopping Cart (`localStorage`)**: Add items or special pairings, adjust quantities, remove items, live subtotal/total, persistent state across page refreshes, and a validated **demo checkout** with generated order references.
- **Table Reservation Form (Demo)**: Full validation, past-date prevention, time/guest selection, and local confirmation state.
- **Gallery Lightbox**: Responsive editorial grid with keyboard-accessible lightbox (`Escape`, `←`, `→`).
- **Configurable Business Data**: Edit `CAFE_CONFIG`, `MENU_ITEMS`, `SPECIAL_OFFERS`, `GALLERY_ITEMS`, and `REVIEWS_DATA` at the top of `js/script.js`.
- **Accessibility & Performance**: Semantic HTML, skip link, ARIA labels, lazy-loaded images, `prefers-reduced-motion` support, and zero console errors.

## Demo Disclaimer

This is a **static frontend presentation demo**. All prices, sample guest reviews, contact placeholders, newsletter submissions, reservation requests, and checkout orders run locally in the browser and are not sent to a real café or payment provider.

## How to Run

Simply open `index.html` in any modern web browser, or serve the folder locally:

```bash
cd cafe-website
npx serve .
```
