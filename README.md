# UniThread Website

Website for **UniThread – Institutional Apparel Co.** (a brand of Gaharwar Manufacturers Pvt. Ltd., Varanasi).
Live domain: https://unithread.in

## What's here
Static site (HTML, CSS, vanilla JS). No build step.

Pages: `/` (home), `/schools`, `/colleges`, `/corporate` — each category page lists product categories with photos, item lists and quote buttons. Brochure PDF: `/brochure/UniThread-Brochure.pdf`.

- `index.html` – homepage (hero slider, about, collections, product filter, customisation, ordering process, testimonials, enquiry form)
- `styles.css` – all styles (responsive: desktop, tablet, mobile)
- `main.js` – slider, product filter, mobile menu, floating WhatsApp/call buttons, enquiry form → WhatsApp
- `schools.html`, `colleges.html`, `corporate.html` – category pages
- `images/` – product photos (WebP), logo, social preview image; `images/cat/` – category photos from the brochure
- `robots.txt`, `sitemap.xml` – SEO
- `vercel.json` – caching and security headers

## Run locally
Open `index.html` in a browser, or run `npx serve .`

## Deploy
Import this repository in Vercel (Framework preset: **Other**, no build command, output directory: root). Every push to `main` redeploys automatically.

## Still placeholder
- Social media links (href="#" in index.html — search for SOCIAL LINKS)
- Testimonials and Google rating (marked in [brackets])
- Parents' school-store search (shop comes in a later phase)
- Product photos are taken from the 2026 catalogues; replace with a dedicated photoshoot before launch.
