<div align="center">

# Evan Exanes Portfolio: WEBPROG Activity 4 (Bootstrap 5)

**A ten-page Bootstrap 5.3.3 rebuild of my USERDES portfolio prototype, bundled offline with no build step.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![Bootstrap 5](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?logo=bootstrap&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Course](https://img.shields.io/badge/Course-WEBPROG-555555)
[![License: MIT](https://img.shields.io/badge/License-MIT-2d4a7c.svg)](LICENSE)

<img src="docs/screenshot.webp" alt="The Bootstrap 5 portfolio home page: floating pill navbar, headline, structured-data excerpt and the four-fact strip" width="860">

</div>

## What this shows
- A ten-page portfolio converted from my USERDES Figma prototype into Bootstrap 5.3.3 using 15 Bootstrap components, utility classes, and `--bs-*` CSS variable overrides.
- Bootstrap CSS/JS, Bootstrap Icons, and both fonts (Outfit and Inter) are vendored locally in `vendor/`, so every page works offline with no CDN requests.
- Includes light and dark themes (`data-bs-theme`), a focus-managed phone navbar, manual testimonial carousel with live counter, tooltips, FAQ accordion, consent-gated Google Map, and form validation.

## Contents
- [What this shows](#what-this-shows)
- [About](#about)
- [Pages](#pages)
- [What the activity asked for](#what-the-activity-asked-for)
- [Design](#design)
- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [License](#license)
- [Author](#author)

## About
Built for Web Programming (WEBPROG) Activity 4 at Asia Pacific College using the portfolio wireframes and prototype designed in USERDES. It showcases four WordPress practice builds, two first-year programming projects (MotoPulse and NCTN Bank), an SEO case study, an About page with 33 certificates, and a Contact page.

Every page keeps `noindex, nofollow` so this coursework build never competes in search with the [live portfolio](https://evanexanes.github.io/).

## Pages

| Page | File |
|---|---|
| Home | `01-home.html` |
| Case study: company site in Elementor | `02-case-study-corporate.html` |
| Case study: travel blog | `03-case-study-blog.html` |
| Case study: WooCommerce store | `04-case-study-ecommerce.html` |
| Case study: one-page personal site | `05-case-study-personal.html` |
| Case study: MotoPulse (Python) | `06-case-study-motopulse.html` |
| Case study: NCTN Bank (Java) | `07-case-study-nctn.html` |
| Case study: SEO on this site | `08-case-study-seo.html` |
| About | `09-about.html` |
| Contact | `10-contact.html` |

## What the activity asked for
- **Bootstrap components and utilities** built from the USERDES wireframe. Source comments on each page list the exact Bootstrap components and utility classes used across the ten pages:
  - Navbar and Collapse (`sticky-top` floating pill header and responsive menu)
  - Buttons (`btn-primary`, `btn-outline-primary`, `btn-light`, `btn-outline-light` styled through `--bs-btn-*` variables)
  - Cards and Grid (hero excerpt, stat strip, project cards, diagrams, portrait card)
  - Badges, Breadcrumb, Alerts, List group, Carousel (manual with counter), Tooltips, Toast (cookie consent), Accordion (FAQ), Forms with validation, Ratio (4:3 map frame), and Colour modes (`data-bs-theme`).
- **Lean custom CSS (`custom.css`):** holds design tokens, `@font-face` rules, `--bs-*` overrides, and custom layout shapes rather than fighting Bootstrap with duplicate `.btn` or `.container` rules.

## Design
Follows my [portfolio](https://evanexanes.github.io/) design system: warm cream canvas, Outfit headings, Inter body copy, hairline rules, and the denim blue gradient reserved for primary actions, the closing band, and the footer. Both light and dark modes switch through Bootstrap's `data-bs-theme` attribute.

## Project structure

| Path | What it holds |
|---|---|
| `01-home.html` to `10-contact.html` | Ten static HTML pages using Bootstrap 5.3.3 markup and utilities |
| `custom.css` | Design tokens, `@font-face` declarations, `--bs-*` overrides, and custom shapes |
| `script.js` | Theme switch, cookie toast, consent-gated Google Map, carousel counter, tooltips, certificate toggle, and form validation |
| `vendor/` | Local Bootstrap 5.3.3 (`bootstrap.min.css`, `bootstrap.bundle.min.js`), Bootstrap Icons, and Outfit/Inter WOFF2 fonts |
| `assets/` | Portrait sizes, school logos, testimonial portraits, CV PDF, and 33 certificate PDFs |
| `docs/` | The screenshot shown above |

## Run it locally
There is no build step. Open `01-home.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/01-home.html>. Because `vendor/` bundles Bootstrap, Bootstrap Icons, and both fonts locally, all pages render offline; only external links, the Cal.com booking link, and the consent-gated Google Map require an internet connection.

## License
The code is released under the [MIT License](LICENSE). Bootstrap 5 and Bootstrap Icons in `vendor/` are under the MIT License, Outfit and Inter fonts are under the SIL Open Font License, and the CV PDF, certificate PDFs, and personal/classmate portraits in `assets/` are personal documents not covered by it.

## Author
**Evan Prens P. Exanes** · [GitHub](https://github.com/evanexanes) · [Portfolio](https://evanexanes.github.io/) · [Contact](https://evanexanes.github.io/07-contact.html)
