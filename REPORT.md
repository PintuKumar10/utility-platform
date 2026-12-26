# Implementation Report

_Last updated: 2026-12-26_

## Summary

- **Total tools implemented:** 190 (all routes/components/registry entries wired)
- **Fully automated-tested:** 88 tests (logic: calc, CSV parser, encoders, validators, PDF, FY 2025-26 tax, ZIP writer, image limits, local dates, CSS specificity, SQL/VTT/markup/regex/text correctness, tiled full-res export; components/hooks: image preview workbench, compare slider, results grid, registry, persisted settings, clipboard toast, guidance, calculator/text/markup UI regressions, browser-fallback/persistence tools)
- **Implemented with known limitations:** see below
- **Not implemented:** see below

This report reflects the current codebase state. "Implemented" means the tool exists in the registry/UI and has a working component; it does not mean every browser/file-size edge case has been manually verified.

## Fully implemented (code complete)

### Image (39)
Image Resizer, Image Compressor, Image Cropper, Rotate Image, Flip / Mirror Image, Image Format Converter, JPG to PNG, Image to PDF, Image to Base64, Image Metadata Viewer, Image Color Extractor, Image Watermark, Image to Text (OCR), Favicon Generator, Collage Maker, Add Border to Image, Image Comparison Slider, YouTube Thumbnail Resizer, Instagram Post Resizer, Instagram Story Resizer, Image Splitter, Instagram Grid Splitter, Image Annotation, Image to AVIF, Favicon to ICO, Image Grayscale, Image Sepia, Image Blur, Image Invert, Image Brightness / Contrast, Image Sharpen, Passport Photo Maker, OCR Text Extractor, Image to ASCII Art, Image Edge Detection, Image Median Filter, Image Posterize, Image Pixelator, Color Picker from Image (plus related color/gradient tools listed under Developer where registered).

### PDF (17)
Merge PDF, Split PDF, PDF Page Extractor, PDF Page Reorder, Delete PDF Pages, Rotate PDF Pages, PDF to Image, PDF Thumbnail Generator, PDF to Text, PDF Insert Image, PDF Metadata Viewer, PDF Page Numbering, PDF Watermark, PDF Insert Blank Page, PDF Sign / Signature, PDF Insert Text, Image to PDF.

### Developer / data / utility (55)
JSON Formatter, JSON Validator, JSON Minifier, Base64 Encode / Decode, URL Encode / Decode, Hash Generator (SHA), UUID Generator, JWT Decoder, Unix Timestamp Converter, Regex Tester, JSON to CSV, CSV to JSON, JSON Diff, Lorem Ipsum Generator, XML to JSON, JSON to XML, Base32 Encoder / Decoder, Text to Hex, HTML Entity Encoder / Decoder, JSON to TypeScript, HTML Formatter, CSS Minifier, HTML to Markdown, Cron Expression Generator, Color Code Converter, Base85 Encoder / Decoder, JSON Tree Viewer, CSV Splitter, CSV Sorter, JSON to Excel, Excel to CSV, CSV to Excel, CSV Viewer, CSV Cleaner, CSV Editor, CSV Merger, Password Generator, Random Number Generator, URL Parser, Color Picker, YAML to JSON, JSON to YAML, Text Diff, XML Formatter, YAML Formatter, SQL Formatter, CSS Formatter, SVG Previewer, HTML Live Preview, Markdown Editor, JSON Schema Validator, CSS Specificity Calculator, JSON Path Evaluator, CSV to SQL, UUID v7 Generator, HTML Print Preview, CIDR Calculator.

### Calculators (33)
EMI Calculator, Loan Calculator, Simple Interest Calculator, Compound Interest Calculator, Percentage Calculator, Age Calculator, BMI Calculator, GPA Calculator, Percentage Change Calculator, Tip Calculator, Fuel Cost Calculator, Time Duration Calculator, Electricity Bill Calculator, GST Calculator, Discount Calculator, Salary Calculator, Income Tax Estimator, Date Difference, Profit / Loss Calculator, Working Days Calculator, Retirement Savings Planner, Countdown Timer, World Clock, Timezone Converter, Savings Goal Calculator, Aspect Ratio Calculator, Pregnancy Due Date Calculator, Blood Type Compatibility, Date Add / Subtract, Unit Converter, Temperature Converter, Shoe Size Converter, Number to Words.

### Text / everyday (44)
Word Counter, Case Converter, Text to Slug, Remove Duplicate Lines, Random Name Generator, Morse Code Translator, Line Counter, Binary ↔ Text, Text Encrypt / Decrypt, Word Frequency Counter, Levenshtein Distance, Text to Speech, Speech to Text, Roman Numeral Converter, Random Color Generator, Credit Card Validator, ISBN Validator, Search & Replace, Text Joiner, Unicode Lookup, Text Reverser, Text Sorter, SRT to VTT, VTT to SRT, Subtitle Editor, Text to Image Quote, Random Picker / Wheel, Dice Roller, Coin Flipper, ROT13 Cipher, NATO Phonetic Alphabet, Pig Latin Translator, Word Scramble, Password Strength Checker, Team Generator, Bingo Card Generator, Number Base Converter, Emoji Picker, Random Quote Generator, HTML to Markdown-related text flows supported via developer tools.

### QR (2)
QR Code Generator, Barcode Generator.

## Correctness audit fixes (step 4)

- Salary calculator: employee PF deducted once (was double-deducted), with breakdown in `src/utils/calc.ts`.
- Income tax estimator: ₹75,000 standard deduction now applies only to salary income, not other income.
- EMI & Loan calculators: shared `calcEmi` rejects zero/negative tenure with an inline error instead of rendering `Infinity`/`NaN`.
- Date calculators: local calendar date parsing (`src/utils/date.ts`) fixes UTC/local weekday and age off-by-one errors in negative UTC-offset timezones and DST day counts.
- Developer/text tools: Ascii85 partial-group length, UTF-8 text↔binary, CSS `:is()`/`:where()`/`:not()` specificity, quoted-newline CSV→JSON, non-global regex matching, SQL keyword formatting that preserves string literals/comments, escaped XML/HTML attributes/text, WebVTT→SRT timestamp-only conversion, `Object.prototype`-safe word frequencies, bounded Word Scramble retries.
- Infrastructure: API Request Builder privacy note and CSP `connect-src` allowing user-specified HTTP(S) endpoints; `useRecents` tolerates blocked/full localStorage; service worker caches now versioned by build asset hash.

## Latest hardening (step 5)

- Posterize pixel loop moved into `imageFilter.worker.ts` with worker-backed preview and full-res export.
- Full-res export replaced the 8000px / 24 MP cap with reusable 1024px worker tiles (1px halo, progress indicator), covering the entire 40 MP / 50 MB image load limit.
- Image to AVIF: persisted quality, download toast, explicit WebP fallback link when unsupported.
- Speech to Text: persisted language selection, Copy button with toast, safer recognition startup, explicit browser-support guidance.
- Image Annotation: persisted label settings, download toast/error handling, cancellation guard on redraw.

## Implemented with limitations

- **Speech to Text (`speech-to-text`):** not fully local; uses browser speech recognition (Chrome may send audio to browser vendor speech service). UI shows an explicit privacy note, language selection, copy button, and an unsupported-browser fallback.
- **OCR Text Extractor (`ocr-extractor`):** image is processed locally, but a ~15MB language model may be downloaded on first use and cached.
- **Image to AVIF (`image-to-avif`):** depends on browser AVIF encoding support; unsupported browsers get an explicit message and a link to the WebP-capable Image Format Converter.
- **PDF Signature (`pdf-signature`):** visual placement/signature image only, not cryptographic digital signing.
- **Heavy operations on main thread (partially mitigated):** median/edge/sharpen/posterize, PDF merge, PDF split, and xlsx conversions run in Web Workers; very large inputs can still take noticeable time and memory (native canvas filters used by other image tools).
- **Heavy image filters downscaled for preview:** sharpen/median/edge/posterize process downscaled images (1600/1200/1400px max) for responsive live preview; "Export full resolution" reprocesses the original in 1024px worker-backed tiles with 1px halo, supporting the full 40 MP / 50 MB load limit with a live progress indicator.
- **Markdown/HTML preview sanitization:** basic DOM sanitization is used (scripts/iframes/event handlers/javascript: URLs removed), but this is not a full hardened HTML sanitizer.
- **JSON Schema Validator:** supports common subset (type/required/properties/items/minimum/maximum/minLength etc.), not full draft compliance.
- **Spreadsheet tools:** first-sheet/simple CSV assumptions in some flows; very large sheets may be slow.
- **PDF text extraction:** works for PDFs with embedded text; scanned PDFs require OCR.
- **Financial calculators:** estimates only (tax/EMI/savings assumptions are simplified and labeled in UI where applicable). Income Tax Estimator models India FY 2025-26 new regime with ₹75,000 standard deduction, ₹12L rebate, marginal relief and 4% cess; excludes surcharge and other deductions.

## Not implemented / intentionally excluded

- **True PDF redaction/content-stream removal:** not safely supported with current stack.
- **Video conversion tools (FFmpeg.wasm):** excluded due to size/complexity for this static deployment.
- **AI background removal/upscaling/generation:** excluded (large models / backend requirements).
- **Server-side uploads/accounts/analytics backend:** intentionally not implemented (local-first design).

## Platform status

- SPA with React + Vite + TypeScript + Tailwind.
- Per-tool lazy loading (`React.lazy`) and lazy heavy libraries (`pdfjs`, `pdf-lib`, `xlsx`, `js-yaml`, `marked`, `turndown`, `tesseract.js`).
- Web Workers (reusable `createImageWorker`) for image median/edge/sharpen/posterize filters, PDF merge/split, and xlsx read/write; minimal dependency-free STORE ZIP writer for multi-output exports.
- Live image preview workbench (`useLiveImagePreview` + `ImagePreviewCard` + `BeforeAfterSlider` + `ImageWorkbench`) across 22 image tools, including multi-output results grid for Image Splitter (single `.zip` bulk download) and multi-input live previews for Stitcher/Collage Maker. Image Annotation keeps its interactive-canvas pattern but now shares persisted settings and download toasts.
- Image size/dimension limits enforced on load (50 MB / 40 MP).
- PWA manifest + service worker with build-hash-versioned cache, network-first HTML navigations, and cache-first hashed `/assets/`.
- Command palette (`Ctrl/⌘K`), recents/favorites, toast system, error boundaries.
- Draft autosave (localStorage) wired into key text/JSON/CSV tools; settings persistence (`usePersistedState`) across all 22 live-preview image tools.
- Uniform clipboard feedback via `useCopy` + toast across all 15 clipboard-based tools.
- `How to use` guidance on all 190 tools; privacy notes on tools with non-local caveats.
- Build-time sitemap generation + Puppeteer prerender script (uses system Chrome when available).
- CSP meta and JSON-LD tool metadata.

## Tests

Automated tests currently cover utility logic:

- `src/__tests__/calc.test.ts` (13 tests): EMI, GST add/remove, percentage, Levenshtein, number-to-words.
- `src/__tests__/csv.test.ts` (4 tests): CSV parsing/quoting/newlines/round-trip.
- `src/__tests__/encoders.test.ts` (6 tests): UTF-8 Base64, Base32 RFC 4648 vectors, hex.
- `src/__tests__/validators.test.ts` (4 tests): CIDR, Luhn, ISBN-10/13.
- `src/__tests__/pdf.test.ts` (1 test): pdf-lib merge output (page count/sizes/PDF header).
- `src/__tests__/tax.test.ts` (7 tests): India FY 2025-26 new regime slabs, ₹12L rebate, marginal relief, cess, edge cases.
- `src/__tests__/registry.test.tsx` (2 tests): registry/lazy-loader consistency across all 190 tools + Income Tax calculator UI.
- `src/__tests__/imagePreview.test.tsx` (8 tests): live preview/split/multi-input hooks, file list, preview card modes, compare slider keyboard control, results grid ZIP action.
- `src/__tests__/zip.test.ts` (3 tests): STORE ZIP structure/CRC32 and image size/dimension limits.
- `src/__tests__/standardization.test.tsx` (8 tests): persisted settings, clipboard success/error toasts, recents/favorites (including storage quota errors), ToolLayout guidance, clipboard tool integration.
- `src/__tests__/correctness.test.ts` (19 tests): salary in-hand, zero-tenure EMI guard, standard deduction eligibility, Ascii85/UTF-8 binary round-trips, CSS specificity (including `:is`/`:where`/`:not`), quoted-newline CSV→JSON, regex without `g`, VTT→SRT punctuation, SQL literal preservation, markup escaping, local calendar dates/age/DST.
- `src/__tests__/correctnessUi.test.tsx` (7 tests): EMI/Loan zero-tenure error UI, SalaryCalculator in-hand display, WordScramble repeated letters, WordFrequency prototype-key counts, XML/HTML attribute escaping.
- `src/__tests__/fullResExport.test.ts` (2 tests): tiled export halo geometry, 2×2 tile coverage, progress callback.
- `src/__tests__/step5Tools.test.tsx` (4 tests): AVIF unsupported fallback link, Speech-to-Text copy/language persistence and unsupported fallback, ImageAnnotation setting persistence.

Vitest uses jsdom (`vitest.config.ts` + `src/__tests__/setup.ts`) with `@testing-library/react` and blob-URL mocks; heavy libraries (`pdfjs`, `tesseract.js`, `xlsx`) and canvas pixel output are not exercised in component tests.

Run:

```bash
npm run test
npm run build
```

## Manual spot-check guidance

Recommended before release changes:
- Image: resize/compress/crop/AVIF/OCR/ascii/edge/median/posterize.
- PDF: merge/split/extract/rotate/numbering/watermark/sign/insert text/insert image/PDF-to-image/PDF-to-text.
- Developer: JSON formatter/validator/diff/schema/path, CSV<->JSON/Excel, YAML/XML conversions, JWT decode, regex.
- Calculators: EMI/GST/income tax/percentage/date/savings/pregnancy.
- Text: word counter/case/slug/speech-to-text (browser-dependent) / TTS / password strength.
- Step 5: Image Posterize preview + full-res export (including a >24 MP image if available), Image Annotation label placement/download, Image to AVIF fallback, Speech-to-Text language/copy.

Do not claim untested browser-specific behavior (speech recognition, AVIF encoding, large-file performance) as fully verified.
