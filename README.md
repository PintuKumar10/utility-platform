# UtilityHub

Free, private, browser-based utility platform built with React + Vite + TypeScript + Tailwind.

## Features

- 190 working tools across 6 categories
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

- **Image (39):** Image Resizer, Image Compressor, Image Rotator, JPG to PNG, Image Flipper, Image Border Generator, Image Color Extractor, Image Splitter, Image Pixelator, Image Stretcher, Collage Maker, Favicon Generator, Image Watermark, Image Format Converter, Image Comparison, Image Cropper, Image Stitcher, Image Metadata Viewer, Image to Base64, Gradient Generator, YouTube Thumbnail Maker, Instagram Post Resizer, Instagram Story Resizer, Instagram Grid Splitter, Image Annotation, Image to AVIF, Favicon to ICO, Image Grayscale, Image Sepia, Image Blur, Image Invert, Image Brightness / Contrast, Image Sharpen, Passport Photo Maker, OCR Text Extractor, Image to ASCII Art, Image Edge Detection, Image Median Filter, Image Posterize
- **Pdf (17):** PDF Merger, Image to PDF, PDF Splitter, PDF Page Extractor, PDF Page Rotator, PDF Metadata Viewer, PDF Watermark, PDF Page Numbering, PDF Page Reorder, PDF Page Delete, PDF Insert Blank Page, PDF Signature, PDF to Image, PDF Thumbnail Generator, PDF to Text, PDF Insert Image, PDF Insert Text
- **Developer (55):** JSON Formatter, Base64 Encoder / Decoder, Hash Generator, UUID Generator, Password Generator, URL Encoder / Decoder, HTML Entity Encoder / Decoder, JWT Decoder, Regex Tester, Unix Timestamp Converter, Color Code Converter, CSV to JSON, JSON to CSV, Random Number Generator, JSON Diff, XML Formatter, SQL Formatter, Markdown Editor, Text Diff, Cron Expression Generator, SVG Previewer, HTML Formatter, HTML Live Preview, JSON Schema Generator, URL Parser, CSS Formatter, CSS Minifier, API Request Builder, CSV Viewer, YAML Formatter, YAML to JSON, JSON to YAML, Excel to CSV, CSV to Excel, JSON to Excel, CSV Editor, CSV Merger, CSV Cleaner, HTML to Markdown, JSON Schema Validator, JSON to TypeScript, Base32 Encoder / Decoder, Text to Hex, CIDR Calculator, XML to JSON, JSON to XML, Base85 Encoder / Decoder, JSON Tree Viewer, CSV Splitter, CSV Sorter, CSS Specificity Calculator, JSON Path Evaluator, CSV to SQL INSERT, UUID v7 Generator, HTML Print Preview
- **Calculators (33):** EMI Calculator, Compound Interest Calculator, Percentage Calculator, Age Calculator, Date Difference Calculator, Temperature Converter, Loan Calculator, Simple Interest Calculator, GST Calculator (India), Discount Calculator, Profit / Loss Calculator, Unit Converter, Working Days Calculator, Salary Calculator (India), Income Tax Calculator (India), Time Zone Converter, Countdown Timer, World Clock, BMI Calculator, GPA Calculator, Percentage Change Calculator, Tip Calculator, Fuel Cost Calculator, Time Duration Calculator, Electricity Bill Calculator, Calorie / TDEE Calculator, Retirement Planner, Savings Goal Calculator, Shoe Size Converter, Aspect Ratio Calculator, Pregnancy Due Date Calculator, Blood Type Compatibility, Date Add / Subtract
- **Text (44):** Word Counter, Text Case Converter, Text Sorter, Duplicate Line Remover, Text Reverser, Lorem Ipsum Generator, Number to Words, Random Name Generator, Stopwatch, SRT to VTT Converter, Color Picker, VTT to SRT Converter, Subtitle Editor, Text to Image Quote Maker, Line Counter, Morse Code Converter, Binary Text Converter, Slug Generator, Text Encrypt / Decrypt, Word Frequency Counter, Levenshtein Distance, Text to Speech, Speech to Text, Roman Numeral Converter, Random Color Generator, Credit Card Validator, ISBN Validator, Search & Replace, Text Joiner, Unicode Lookup, Line Numberer, Dice Roller, Coin Flipper, Random Picker, ROT13 Cipher, NATO Phonetic Alphabet, Pig Latin Translator, Word Scramble, Password Strength Checker, Random Team Generator, Bingo Card Generator, Number Base Converter, Emoji Picker, Random Quote Generator
- **Qr (2):** QR Code Generator, Barcode Generator

## Adding more tools

1. Create a component in `src/tools/<category>/<ToolName>.tsx`.
2. Add metadata in `src/registry/tools.ts`.
3. Import and map it in `src/App.tsx` (`toolComponents`).
4. (Optional) Add the URL to `public/sitemap.xml`.

## Limitations / notes

- SEO meta tags are set client-side.
- Heavy AI and FFmpeg-based tools are intentionally not included in this foundation.
- JWT Decoder decodes header/payload only; it does not verify signatures.
