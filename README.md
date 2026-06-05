# shantanu-portfolio

Personal site for Shantanu Jahagirdar — minimal, single-screen, content-first.
System sans-serif, a single green accent, flat surfaces, and a light/dark
toggle. Design tokens adapted from stefanzweifel.dev.

Built with [Astro](https://astro.build) — static output, near-zero JS
(just the theme toggle), JetBrains Mono for small labels. No tracking, no
external runtime calls.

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
- Colors / type / spacing tokens & dark theme: `src/styles/global.css`
- Theme toggle: `src/components/ThemeToggle.astro`

## Adding "Writing / books / films" later

The structure is ready for it. Create `src/content/` collections (Astro content
collections support Markdown/MDX), add a `src/pages/writing/` route, and add a
link in `src/pages/index.astro`.

## Deploy

Static `dist/` — works anywhere. Two easy paths:

- **Vercel:** import the repo (framework auto-detected as Astro), or `vercel`.
- **GitHub Pages:** set `site` + `base` in `astro.config.mjs` and push the
  built `dist/` via an action.

Before deploying, update `site` in `astro.config.mjs` to the real domain so
canonical/OG URLs are correct.
