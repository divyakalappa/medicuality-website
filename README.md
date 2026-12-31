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


## V3 visual refinements
- Increased desktop navigation typography and adjusted header spacing.
- Reworked the three-part ACCREDITATION / TRAINING / QUALITY signature into three separate editorial tiles.
- Rebalanced the contact section into a responsive two-column composition with aligned, inset form fields.
- Increased footer typography for improved legibility.
- Reworked Insight cards with inset captions and safer text wrapping to prevent edge clipping.

## V4 programme scope update
- Removed the NQAS programme from the landing-page tiles, accreditation section, enquiry form and FAQ.
- Removed NQAS keyword and structured-data references.
- Rebalanced the remaining three programmes: two plus one centred on the landing hero, and three evenly spaced accreditation cards on wide screens.


## V5 — local brand and media assets
- Copied the supplied Medicuality brand assets into `public/assets/images/`, including logo, founder portrait, book covers, resource illustrations, reels and social graphics.
- Copied the supplied homepage video into `public/assets/videos/homepage-video.mp4`.
- Updated logo, founder, book-cover and video references to local `/assets/...` paths.
- Set the supplied `homepage-video-poster.jpeg` as the video poster and the local `og-home.png` as the social preview image.
- NQAS remains removed from the portal.


## V6 — Apple-inspired visual refinement
- Removed the top ACCREDITATION / TRAINING / QUALITY banner and placed the three service labels directly beneath the hero headline in Apple blue.
- Reworked NABH, JCI and NABL landing cards into translucent liquid-glass-inspired panels.
- Increased the Medicuality partner signature, wordmark and logo while retaining the logo float/glow and wordmark shine animations.
- Stabilised book-card typography and layout to prevent overlapping or scrambled text.
- Added an explicit Back to Top handler and a valid `#top` target.


## V8 — typography and alignment corrections
- Updated the accreditation section to three pathways / three programmes.
- Removed numeric labels from all four service tiles and increased service heading typography.
- Set the practical journey heading on one line at desktop sizes.
- Removed numeric indices from insight artwork and centred the statements.
- Enlarged landing accreditation tiles and expanded the partner signature banner.
- Restored a visible Medicuality wordmark with a non-clipping animated blue highlight.
- Rebuilt the books heading typography as static, spacious editorial text to eliminate the overlapping/scribbled appearance.
