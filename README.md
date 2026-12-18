# Arin Kumar — Portfolio

A three-page personal portfolio for Arin Kumar, Robotics Software Engineer: **Home** (`/`), **Projects** (`/projects`), and **Tools** (`/tools`). Every page shares a shell with a profile card, top navigation pill, and contact form.

## Stack

- Vite + React 19 + TypeScript
- React Router for client-side routing
- Astryx components with a local dark-only theme (`src/themes/portfolio`)
- MapLibre GL JS with OpenFreeMap's dark vector style (no API key)
- Fontsource Inter Variable (self-hosted)
- lucide-react for UI icons, plus custom brand SVGs

See `docs/adr/0001-vite-react-astryx-stack.md` for the stack decisions and `GLOSSARY.md` for the domain vocabulary.

## Getting started

```bash
npm install
npm run dev
```

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the Vite dev server                     |
| `npm run build`     | Type-check and build to `dist/`               |
| `npm run preview`   | Serve the production build locally            |
| `npm run typecheck` | Run TypeScript checks without emitting files  |

## Editing content

- **Projects:** `src/data/projects.json`
- **Tools:** `src/data/tools.json`
- **Profile, links, contact details, map location:** `src/data/site.ts`
- **Home preview counts:** `homeProjectCount` and `homeToolCount` in `src/data/site.ts`

Images live under `public/assets/`; the site references the optimized copies in `public/assets/optimized/`. `public/resume.pdf` is a placeholder until the real resume is supplied, and `arin@example.com` is a placeholder email.

### Social link previews

`public/og-image.jpg` is the 1200×630 card shown when the site is shared on WhatsApp, LinkedIn, etc., with its meta tags in `index.html` (absolute URLs on `https://arinkumar.me`). After changing the name, role, or headshot, regenerate it with:

```bash
python3 scripts/generate-og-image.py  # needs pillow, fonttools, brotli
```

LinkedIn and WhatsApp cache previews; use LinkedIn's Post Inspector or re-share to refresh after deploying.

### Theme

Visual tokens live in `src/themes/portfolio/portfolioTheme.ts`. After changing them, rebuild the theme artifacts:

```bash
npx astryx theme build src/themes/portfolio/portfolioTheme.ts
```

Layout-specific rules (display headings, profile card arcs, sticky shell, map styling, scroll reveal) live in `src/styles/app.css` and use the theme tokens.

## Contact form

The form validates name, email, and message on the client. There is no backend: a valid submission opens the visitor's email app via a `mailto:` link with the message pre-filled, and the page confirms the fallback address.

## Map

`MapPanel` loads MapLibre GL JS with OpenFreeMap's dark style centered on Lucknow. If WebGL is unavailable, a styled fallback with an "Open in Maps" link is shown.

## Deployment

`npm run build` outputs a static site to `dist/`. The app uses browser history routing, so the host must rewrite unknown paths to `/index.html`. `public/_redirects` provides that rule for Netlify-style hosts.

## Project structure

```
public/                  static assets (images, resume, favicon, _redirects)
src/
  components/            shell, nav, profile card, lists, map, contact form
  data/                  projects.json, tools.json, site.ts
  pages/                 HomePage, ProjectsPage, ToolsPage
  styles/app.css         layout and reference-specific styles
  themes/portfolio/      Astryx theme source and built artifacts
docs/adr/                architecture decision records
```
