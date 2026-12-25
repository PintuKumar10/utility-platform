# UtilityHub

Free, private, browser-based utility platform built with React + Vite + TypeScript + Tailwind.

## Features

- 15 fully working tools across 6 categories
- All processing happens locally in the browser (no uploads)
- No accounts, no tracking
- Dark/light theme
- Responsive layout
- Ready to deploy to Cloudflare Pages

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Build output is in `dist/`.

## Deploy to Cloudflare Pages

1. Push this repo to GitHub/GitLab.
2. In Cloudflare dashboard → Pages → Create a project → Connect to Git.
3. Configure:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy.

The included `public/_redirects` file handles SPA routing (`/* /index.html 200`).

## Included tools (working)

- **Image:** Image Resizer, Image Compressor, Image Rotator, JPG to PNG
- **PDF:** PDF Merger, Image to PDF
- **Developer:** JSON Formatter, Base64 Encoder/Decoder, Hash Generator, UUID Generator, Password Generator
- **Calculators:** EMI Calculator
- **Text:** Word Counter, Text Case Converter
- **QR:** QR Code Generator

## Adding more tools

1. Create a component in `src/tools/<category>/<ToolName>.tsx`.
2. Add metadata in `src/registry/tools.ts`.
3. Import and map it in `src/App.tsx` (`toolComponents`).
4. (Optional) Add the URL to `public/sitemap.xml`.

## Limitations / notes

- SEO meta tags are set client-side. For full crawler-friendly prerendering, consider adding a prerender/SSG step.
- Heavy AI and FFmpeg-based tools are intentionally not included in this foundation.
- This is a starter foundation (15 tools), not the full 200-tool catalog described in the original prompt.
