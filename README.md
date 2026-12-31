# Medicuality Next.js Portal

The Medicuality portal has been converted to a Next.js App Router project.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Routes
- `/` — Main Medicuality landing page and portal sections
- `/practical-journey` — Practical Journey page

## Project structure
- `app/` — Next.js App Router pages, layout and global styles
- `content/` — Original portal page markup, rendered server-side by Next.js
- `public/portal.js` — Existing navigation, reveal, carousel and enquiry interactions
- `public/` — Static assets can be placed here

## Notes
- Existing Medicuality-hosted images and the homepage video remain remote assets and require an internet connection.
- The enquiry form retains its existing mail-app handoff behaviour.
- Existing CSS and page content have been preserved while moving routing, metadata and script loading into Next.js.

## SEO implementation
- See `SEO-KEYWORD-MAP.md` for the keyword-to-section strategy.
- Homepage and Practical Journey have page-specific metadata and canonical URLs.
- Homepage outputs Organization, ProfessionalService, WebSite and FAQPage JSON-LD.
- Next.js generates `/sitemap.xml` and `/robots.txt`.
- Metadata keywords are relevance hints; rankings depend on crawlability, content quality, competition, technical performance and external authority.
