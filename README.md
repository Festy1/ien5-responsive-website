# Apex Motors — ien5 Responsive Dealership Website

## Topic
A multi-page responsive car dealership website (**Apex Motors**) showcasing SUVs, sedans, and electric vehicles, dealership background, services, and a contact inquiry form.

## Page Structure
* `index.html` — Hero section, interactive vehicle category filter (`All`, `SUVs`, `Sedans`, `Electric`) across 9 models, and value highlights.
* `about.html` — Dealership story, core values, and showroom overview.
* `services.html` — Auto financing, trade-in appraisals, maintenance/EV care, and protection plans.
* `contact.html` — Contact form (name, email, interest, message) with HTML5 and JavaScript validation plus showroom hours and location details.
* `styles.css` — Mobile-first stylesheet using CSS custom properties, Flexbox, CSS Grid, and `768px` / `1024px` media query breakpoints.
* `js/main.js` — Mobile hamburger menu toggle, vehicle category filter, and contact form validation.

## Responsive Techniques
* Built mobile-first with `<meta name="viewport" content="width=device-width, initial-scale=1.0">` and `overflow-x: hidden` on `body` to prevent horizontal scroll on `360px` screens.
* Responsive images using `max-width: 100%` and `height: auto`, plus `aspect-ratio` and `object-fit: cover` on vehicle cards.
* Flexbox for the navigation bar and category filter controls; CSS Grid scaling from 1 column on mobile to 2 columns at `768px` and 3 columns at `1024px`.

## Media Sources
* Replace this list with the exact free image/icon sources you used:
  * Hero, vehicle, showroom, and service images: images are generated using Gemini