# Portfolio — Martin Azihaiwe-Justin

Details a bird's eye view of my capabilites and growth over a decade of non-stop learning and adapting

A static, dependency-free portfolio site (plain HTML/CSS/JS — no build step, no framework).
Self-contained at page load: no external font, API, or CDN dependencies until someone clicks "Book a call," which lazy-loads Calendly's widget on demand.

## Files
- `index.html` — the page (includes SEO meta, Open Graph/Twitter cards, and JSON-LD structured data)
- `style.css` — all styling, including self-hosted `@font-face`
- `script.js` — scroll reveals, hero parallax, mobile nav, lazy-loaded Calendly popup
- `assets/` — images, résumé PDF, self-hosted font files
- `vercel.json` — cache-control headers for Vercel deploys
- `robots.txt`, `sitemap.xml`, `llms.txt` — crawler/search/LLM discovery files

