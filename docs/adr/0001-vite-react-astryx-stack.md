# Vite + React + Astryx for the portfolio

We are building a three-page static portfolio (**Home**, **Projects**, **Tools**) with a shared shell and a custom dark visual language. We chose:

- **Stack:** Vite + React 19 + TypeScript + React Router. The site stays static and deployable anywhere, and client-side routing gives us `/`, `/projects`, and `/tools` without a server.
- **UI:** Astryx components with a local dark-only theme extending `@astryxdesign/theme-neutral`. This gives us accessible primitives and a token model, leaving custom CSS only for the reference-specific display typography, gradient headings, sticky profile card, arcs, and asymmetric shell.
- **Map:** MapLibre GL JS with OpenFreeMap's dark vector style (open-source OpenStreetMap data, no API key). We moved off Leaflet + CARTO raster tiles after CARTO began requiring an API key and OSM's raster tile server blocked third-party apps.

## Considered Options

- **Hand-rolled React + CSS**: maximum visual control, but discards the installed Astryx conventions and re-implements accessible primitives.
- **Next.js App Router**: better SSR/SEO, but unnecessary framework weight for three static pages and a client-only contact form.
- **Astro + React islands**: excellent static performance, but adds an integration layer for Astryx without a clear benefit at this size.
- **Leaflet + OpenStreetMap/CARTO raster tiles**: simple and lightweight, but CARTO's dark basemap now returns "API KEY REQUIRED" and OSM's tile servers reject non-compliant apps.

## Consequences

- The site needs a static-host rewrite for BrowserRouter URLs (`/projects`, `/tools`).
- The custom theme needs a build step (`npx astryx theme build src/themes/portfolio/portfolioTheme.ts`) after token changes.
- Reference-specific visuals (display headings, dashed card arcs, sticky card, map styling) remain custom CSS rather than Astryx component props.
- The map depends on OpenFreeMap's public tile service at runtime, and MapLibre requires WebGL (a styled fallback shows if WebGL is unavailable).
- The contact form falls back to `mailto:` because there is no backend; missing contact details are placeholders until real ones are supplied.
