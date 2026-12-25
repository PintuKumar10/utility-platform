# UtilityHub

Free, private, browser-based utility platform built with React + Vite + TypeScript + Tailwind.

## Features

- 94 working tools across 6 categories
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

- **Image (24):** Image Resizer, Image Compressor, Image Rotator, JPG to PNG, Image Flipper, Image Border Generator, Image Color Extractor, Image Splitter, Image Pixelator, Image Stretcher, Collage Maker, Favicon Generator, Image Watermark, Image Format Converter, Image Comparison, Image Cropper, Image Stitcher, Image Metadata Viewer, Image to Base64, Gradient Generator, YouTube Thumbnail Maker, Instagram Post Resizer, Instagram Story Resizer, Instagram Grid Splitter
- **PDF (11):** PDF Merger, Image to PDF, PDF Splitter, PDF Page Extractor, PDF Page Rotator, PDF Metadata Viewer, PDF Watermark, PDF Page Numbering, PDF Page Reorder, PDF Page Delete, PDF Insert Blank Page
- **Developer (29):** JSON Formatter, Base64 Encoder/Decoder, Hash Generator, UUID Generator, Password Generator, URL Encoder/Decoder, HTML Entity Encoder/Decoder, JWT Decoder, Regex Tester, Unix Timestamp Converter, Color Code Converter, CSV to JSON, JSON to CSV, Random Number Generator, JSON Diff, XML Formatter, SQL Formatter, Markdown Editor, Text Diff, Cron Expression Generator, SVG Previewer, HTML Formatter, HTML Live Preview, JSON Schema Generator, URL Parser, CSS Formatter, CSS Minifier, API Request Builder, CSV Viewer
- **Calculators (18):** EMI Calculator, Compound Interest Calculator, Percentage Calculator, Age Calculator, Date Difference Calculator, Temperature Converter, Loan Calculator, Simple Interest Calculator, GST Calculator, Discount Calculator, Profit/Loss Calculator, Unit Converter, Working Days Calculator, Salary Calculator, Income Tax Calculator, Time Zone Converter, Countdown Timer, World Clock
- **Text (11):** Word Counter, Text Case Converter, Text Sorter, Duplicate Line Remover, Text Reverser, Lorem Ipsum Generator, Number to Words, Random Name Generator, Stopwatch, SRT to VTT Converter, Color Picker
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
