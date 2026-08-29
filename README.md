# Portfolio — Martin Azihaiwe-Justin

A static, dependency-free portfolio site (plain HTML/CSS/JS — no build step, no framework). Self-contained at page load: no external font, API, or CDN dependencies until someone clicks "Book a call," which lazy-loads Calendly's widget on demand.

## Files
- `index.html` — the page (includes SEO meta, Open Graph/Twitter cards, and JSON-LD structured data)
- `style.css` — all styling, including self-hosted `@font-face`
- `script.js` — scroll reveals, hero parallax, mobile nav, lazy-loaded Calendly popup
- `assets/` — images, résumé PDF, self-hosted font files
- `vercel.json` — cache-control headers for Vercel deploys
- `robots.txt`, `sitemap.xml`, `llms.txt` — crawler/search/LLM discovery files

## Deploy to Vercel (canonical — recommended)

1. Push this folder to a GitHub repo (see git commands below).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset: **Other** (it's static — no build command, no output directory needed).
4. Deploy. Vercel serves from the project root, e.g. `https://martjustin.vercel.app/`.

**Important:** every absolute URL in this project (canonical tag, Open Graph, Twitter Card, JSON-LD, `robots.txt`, `sitemap.xml`, `llms.txt`) is currently set to `https://martjustin.vercel.app/` as a placeholder. Once Vercel assigns your real URL (or you attach a custom domain), find-and-replace that placeholder everywhere it appears — it will not match automatically.

```bash
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/martjustin/portfolio.git
git push -u origin main
```

## Alternative: GitHub Pages

1. Same repo push as above.
2. In the repo: **Settings → Pages** → Source: `Deploy from a branch`, branch `main`, folder `/ (root)`.
3. GitHub Pages nests under a subpath (`https://martjustin.github.io/portfolio/`), unlike Vercel which serves from the domain root — if you use this instead of Vercel, the SEO URLs need updating to match this structure, not just the domain.

## Before you go live — checklist
- [ ] **Confirm your real Vercel URL** and find-and-replace the `martjustin.vercel.app` placeholder across `index.html`, `robots.txt`, `sitemap.xml`, and `llms.txt`.
- [ ] Double-check `justin_m01@outlook.com` and the phone number are what you want public (both are scrapeable in the page source).
- [ ] Swap "Open to engagements" copy in the header if your availability changes.
- [ ] If you update your résumé, replace `assets/Martin_Azihaiwe-Justin_Resume.pdf` and keep the filename (or update the link in the Contact section).

## Calendly integration
The "Book a call" button (Contact section) opens a Calendly popup pointed at `https://calendly.com/justin_m01/30min`. Calendly's script/CSS are **not loaded on page visit** — they're fetched only on click, via `script.js`. If that fetch fails for any reason (ad-blocker, privacy extension, network issue), it falls back to opening the booking page directly in a new tab instead of silently failing. If you ever change your Calendly event link, update both the `href` and `data-calendly-popup` attributes on that button in `index.html` — they need to match.

## Local preview
Just open `index.html` in a browser — no server required. The page itself needs no internet connection to render correctly; only clicking "Book a call" reaches out to Calendly.
