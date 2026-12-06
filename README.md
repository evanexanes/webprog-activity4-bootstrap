<div align="center">

# WEBPROG Activity 4: USERDES Portfolio in Bootstrap 5

Ten-page Bootstrap 5.3.3 rebuild of my USERDES portfolio prototype, bundled offline with vendored assets and deployed to GitHub Pages.

[![Live site](https://img.shields.io/badge/Live_site-evanexanes.github.io-4A70A9?style=for-the-badge&logo=githubpages&logoColor=white)](https://evanexanes.github.io/webprog-activity4-bootstrap/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![Bootstrap 5.3.3](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?logo=bootstrap&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript ES6](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=111318)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-222222?logo=github&logoColor=white)
![Course WEBPROG](https://img.shields.io/badge/Course-WEBPROG-2F5085)
![License MIT](https://img.shields.io/badge/License-MIT-green)

<br />

<img src="docs/screenshot.webp" alt="WEBPROG Activity 4 Bootstrap 5 portfolio home page: floating pill navbar, headline, JSON-LD excerpt, and four-fact strip" width="860" />

</div>

## What this shows

- **10 responsive HTML pages** converted from my USERDES Figma prototype into Bootstrap 5.3.3 using **16 Bootstrap components**, utility classes, and `--bs-*` CSS variable overrides.
- **100% offline vendored assets:** Bootstrap CSS/JS, Bootstrap Icons, Outfit, and Inter fonts live in [`vendor/`](vendor), so pages render offline with zero CDN requests.
- **Interactive UI & accessibility:** persistent light and dark mode (`data-bs-theme`), responsive Offcanvas mobile drawer (`<992px`), scroll-aware gradient navbar (`IntersectionObserver`), manual testimonial carousel with `1 / 3` live counter, tooltips, collapsible 33-certificate ledger, FAQ accordion, consent-gated Google Map embed, client-side form validation, and `44px+` touch targets.
- **Automated GitHub Pages deployment** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) with [`index.html`](index.html) entry point and [`01-home.html`](01-home.html) redirect stub for legacy links.

## Contents

- [About](#about)
- [Pages](#pages)
- [What the activity asked for](#what-the-activity-asked-for)
- [Design](#design)
- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [Deploy](#deploy)
- [License](#license)
- [Author](#author)

## About

Built for **Web Programming (WEBPROG)** Activity 4 at **Asia Pacific College (BSIT IT-252)** from the portfolio wireframes and prototype designed in USERDES. It presents four WordPress practice sites, two first-year programming projects (MotoPulse and NCTN Bank), a technical SEO case study, an About page linking all 33 certificates with proof PDFs, and a Contact page.

Every page carries `noindex, nofollow` so this coursework build never competes in search with the [live portfolio](https://evanexanes.github.io/).

## Pages

| Page | File |
| --- | --- |
| Home | [`index.html`](index.html) (legacy alias: [`01-home.html`](01-home.html)) |
| Case study: company site in Elementor | [`02-case-study-corporate.html`](02-case-study-corporate.html) |
| Case study: travel blog | [`03-case-study-blog.html`](03-case-study-blog.html) |
| Case study: WooCommerce store | [`04-case-study-ecommerce.html`](04-case-study-ecommerce.html) |
| Case study: one-page personal site | [`05-case-study-personal.html`](05-case-study-personal.html) |
| Case study: MotoPulse (Python) | [`06-case-study-motopulse.html`](06-case-study-motopulse.html) |
| Case study: NCTN Bank (Java) | [`07-case-study-nctn.html`](07-case-study-nctn.html) |
| Case study: SEO on this site | [`08-case-study-seo.html`](08-case-study-seo.html) |
| About | [`09-about.html`](09-about.html) |
| Contact | [`10-contact.html`](10-contact.html) |

## What the activity asked for

| Requirement | Implementation |
| --- | --- |
| Bootstrap components (`>= 7`) | **16 components** used across the site: Navbar, Offcanvas, Collapse, Buttons, Badges, Cards, Breadcrumb, Alerts, List group, Carousel, Tooltips, Toast, Accordion, Forms, Form validation, and Ratio (+ Grid) |
| Bootstrap utilities | Responsive grid columns (`col-sm-*`, `col-md-*`, `col-lg-*`), spacing (`py-5`, `g-4`, `gap-*`), flex/display utilities (`d-grid`, `d-sm-flex`), visually-hidden skip links, and alignment helpers |
| Built from USERDES wireframe | Preserves exact page architecture, copy, design tokens (`1200px` desktop container, `#EFECE3` canvas, `#4A70A9` denim, `Outfit` / `Inter`), SVG `<E` mark, and Offcanvas mobile navigation |
| Lean custom CSS & modular JS | [`custom.css`](custom.css) sets tokens and `--bs-*` overrides; [`script.js`](script.js) wires theme persistence, toast consent, Offcanvas sync, carousel counter, certificate toggle, form validation, and consent-gated map mounting |

## Design

- **Light theme:** `#EFECE3` canvas, `#F7F5F0` card surfaces, `#000000` display headings, `#13161C` body ink, `#4A70A9` brand denim (`#3B5F99` accessible text denim).
- **Dark theme:** `#13161C` slate background, `#1B2029` card surfaces, `#FFFFFF` display headings, `#E8E5DC` body ink, `#8FABD4` light denim links, toggled via Bootstrap `data-bs-theme`.
- **Typography:** Locally hosted variable `Outfit` (headings) and `Inter` (body) WOFF2 fonts in [`vendor/fonts/`](vendor/fonts).
- **Accessibility & responsiveness:** Verified across `1440px`, `1280px`, `768px`, and `375px` with zero horizontal overflow, single `aria-current="page"` landmarks, `44px+` interactive targets, and zero broken media.

## Project structure

| Path | Purpose |
| --- | --- |
| [`index.html`](index.html) | Main Home entry point (plus [`01-home.html`](01-home.html) redirect stub) |
| [`02-case-study-corporate.html`](02-case-study-corporate.html) to [`10-contact.html`](10-contact.html) | Seven case studies, About page, and Contact page built with Bootstrap 5.3.3 |
| [`custom.css`](custom.css) | USERDES tokens, `@font-face` rules, `--bs-*` overrides, Offcanvas scoping, and scroll pill styles |
| [`script.js`](script.js) | Theme persistence, cookie toast, Offcanvas sync, carousel counter, tooltips, certificate toggle, form validation, consent-gated Google Map, and scroll observer |
| [`vendor/`](vendor) | Vendored Bootstrap 5.3.3 CSS/JS, Bootstrap Icons CSS/WOFF2, and Outfit/Inter fonts |
| [`assets/`](assets) | Favicon SVG, responsive WebP portraits, school logos, testimonial photos, CV PDF, and 33 certificate PDFs |
| [`docs/screenshot.webp`](docs/screenshot.webp) | Live `1280x800` hero capture shown in this README |
| [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) | Automated GitHub Pages deployment workflow |
| [`.nojekyll`](.nojekyll) | Ensures GitHub Pages serves files directly without Jekyll processing |
| [`LICENSE`](LICENSE) | MIT license |

## Run it locally

There is no build step. Clone the repository and serve the folder locally:

```bash
git clone https://github.com/evanexanes/webprog-activity4-bootstrap.git
cd webprog-activity4-bootstrap
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. Because [`vendor/`](vendor) bundles Bootstrap 5.3.3, Bootstrap Icons, and both fonts locally, every page renders offline; only external outbound links and the consent-gated Google Map require internet access.

## Deploy

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), publishing the static site to GitHub Pages at `https://evanexanes.github.io/webprog-activity4-bootstrap/`.

## License

Code is released under the [MIT License](LICENSE). Bootstrap 5 and Bootstrap Icons in [`vendor/`](vendor) are under the MIT License, Outfit and Inter fonts are under the SIL Open Font License, and the CV PDF, certificate PDFs, and personal/classmate portraits in [`assets/`](assets) remain personal documents not covered by it.

## Author

**Evan Prens P. Exanes** - BSIT (IT-252), Asia Pacific College  
GitHub: [@evanexanes](https://github.com/evanexanes) | Portfolio: [evanexanes.github.io](https://evanexanes.github.io/)
