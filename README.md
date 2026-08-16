# Techno Max Enterprise — Website

A pixel-faithful recreation of the Techno Max Enterprise fire & safety
advisor website, built with React, Vite and Tailwind CSS.

## Stack

- React 18 + Vite 6
- Tailwind CSS 3
- lucide-react icons
- No backend dependency — the quote form is validated client-side and
  logs the payload to the console, structured so a real endpoint (API
  route, Formspree, etc.) can be wired in later inside
  `src/components/CTAContact.jsx`.

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

To build for production:

```bash
npm run build
npm run preview
```

The `dist/` folder is ready to deploy to Netlify, Vercel, or any static
host.

## Project structure

```
src/
  components/    # Header, Hero, Stats, WhyTechnomax, Certifications,
                  # Products, ChairmanMessage, CTAContact, Footer,
                  # FloatingButtons, Logo
  data/          # siteData.js — all site copy & content, separate
                  # from markup
  hooks/         # useScrollReveal — IntersectionObserver-driven
                  # fade-up animation on scroll
  App.jsx
  main.jsx
  index.css
```

## Notes on assets

- The brand mark is a hand-built SVG recreation (`Logo.jsx`) of the two
  interlocking blue/red ellipses used by the reference site — it is not
  a traced copy of any file, since the original logo asset wasn't
  extractable from a client-rendered preview.
- Product and hero photography are sourced from Unsplash
  (free-to-use license) and chosen to match the subject matter of each
  reference section as closely as possible. Swap the URLs in
  `src/data/siteData.js` for the client's own photography whenever it's
  available.
- Fonts: Oswald (headings) + Inter (body), loaded via Google Fonts in
  `index.html`.

## Customizing content

Nearly everything on the page — copy, phone numbers, addresses, nav
links, product list, stats — lives in `src/data/siteData.js`. Update it
there rather than editing the components directly.
