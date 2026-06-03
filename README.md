# shantanu-portfolio

Personal site for Shantanu Jahagirdar — an "editorial atlas": warm paper,
Fraunces display type, a quiet drifting constellation, and travel-document
detailing (coordinates, MRZ lines, a single visa-stamp accent).

Built with [Astro](https://astro.build) — static output, near-zero JS,
self-hosted fonts. No tracking, no external runtime calls.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
```

## Build

```bash
npm run build    # outputs static site to ./dist
npm run preview  # preview the production build locally
```

## Editing content

Almost everything lives in **`src/data/content.ts`** — profile, tagline,
projects, career, links. Edit there and the components update automatically.

- Photo: `src/assets/shantanu.jpg` (optimized at build via `astro:assets`)
- Résumé: `public/resume.pdf` (served at `/resume.pdf`)
- Colors / fonts / motion: `src/styles/global.css`
- The constellation: `src/components/StarMap.astro`

## Adding "Writing / books / films" later

The structure is ready for it. Create `src/content/` collections (Astro content
collections support Markdown/MDX), add a `src/pages/writing/` route, and link it
from `src/components/Colophon.astro` (currently a "Soon" placeholder).

## Deploy

Static `dist/` — works anywhere. Two easy paths:

- **Vercel:** import the repo (framework auto-detected as Astro), or `vercel`.
- **GitHub Pages:** set `site` + `base` in `astro.config.mjs` and push the
  built `dist/` via an action.

Before deploying, update `site` in `astro.config.mjs` to the real domain so
canonical/OG URLs are correct.
