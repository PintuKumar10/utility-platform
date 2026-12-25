# UtilityHub

Free, private, browser-based utility platform built with React + Vite + TypeScript + Tailwind.

## Features

- 42 working tools across 6 categories
- All processing happens locally in the browser (no uploads)
- No accounts, no tracking
- Dark/light theme
- Responsive layout
- Ready to deploy to Cloudflare Pages

Live: https://utility-platform-7ng.pages.dev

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

- **Image (9):** Image Resizer, Image Compressor, Image Rotator, JPG to PNG, Image Flipper, Image Border Generator, Image Color Extractor, Image Splitter, Image Pixelator
- **PDF (6):** PDF Merger, Image to PDF, PDF Splitter, PDF Page Extractor, PDF Page Rotator, PDF Metadata Viewer
- **Developer (14):** JSON Formatter, Base64 Encoder/Decoder, Hash Generator, UUID Generator, Password Generator, URL Encoder/Decoder, HTML Entity Encoder/Decoder, JWT Decoder, Regex Tester, Unix Timestamp Converter, Color Code Converter, CSV to JSON, JSON to CSV, Random Number Generator
- **Calculators (6):** EMI Calculator, Compound Interest Calculator, Percentage Calculator, Age Calculator, Date Difference Calculator, Temperature Converter
- **Text (6):** Word Counter, Text Case Converter, Text Sorter, Duplicate Line Remover, Text Reverser, Lorem Ipsum Generator
- **QR (1):** QR Code Generator

## Adding more tools

1. Create a component in `src/tools/<category>/<ToolName>.tsx`.
2. Add metadata in `src/registry/tools.ts`.
3. Import and map it in `src/App.tsx` (`toolComponents`).
4. (Optional) Add the URL to `public/sitemap.xml`.

## Limitations / notes

- SEO meta tags are set client-side.
- Heavy AI and FFmpeg-based tools are intentionally not included in this foundation.
- JWT Decoder decodes header/payload only; it does not verify signatures.
