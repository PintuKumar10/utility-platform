import { ToolCategory } from './categories';

export interface ToolMeta {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  keywords: string[];
  popular?: boolean;
  recent?: boolean;
  privacyNote?: string;
  howTo?: string[];
}

export const TOOLS: ToolMeta[] = [
  { id: 'image-resizer', name: 'Image Resizer', description: 'Resize any image to custom dimensions.', category: 'image', keywords: ['resize', 'scale', 'dimensions'], popular: true , howTo: ["Upload an image by dropping it in or clicking the file picker.", "Enter the target width/height (keep aspect ratio if you want proportional scaling).", "Click Resize to generate the new image locally.", "Download the resized image."]},
  { id: 'image-compressor', name: 'Image Compressor', description: 'Compress JPG/PNG/WebP images locally.', category: 'image', keywords: ['compress', 'optimize', 'quality'], popular: true , howTo: ["Upload a JPG, PNG, or WebP image.", "Adjust quality/target size settings.", "Run compression and compare before/after file size.", "Download the compressed image."]},
  { id: 'image-rotator', name: 'Image Rotator', description: 'Rotate and flip images 90° at a time.', category: 'image', keywords: ['rotate', 'flip', 'mirror'] },
  { id: 'jpg-to-png', name: 'JPG to PNG', description: 'Convert JPG images to PNG format.', category: 'image', keywords: ['convert', 'jpg', 'png'] },
  { id: 'pdf-merger', name: 'PDF Merger', description: 'Combine multiple PDFs into one file.', category: 'pdf', keywords: ['pdf', 'merge', 'combine'], popular: true , howTo: ["Add two or more PDF files.", "Arrange them in the desired order.", "Click Merge to combine them locally.", "Download the merged PDF."]},
  { id: 'image-to-pdf', name: 'Image to PDF', description: 'Turn images into a single PDF document.', category: 'pdf', keywords: ['pdf', 'image', 'convert'] , howTo: ["Select one or more images.", "Arrange order if needed.", "Click Convert to build a PDF locally.", "Download the PDF."]},
  { id: 'json-formatter', name: 'JSON Formatter', description: 'Format, validate and minify JSON.', category: 'developer', keywords: ['json', 'format', 'validate', 'minify'], popular: true , howTo: ["Paste or type JSON into the input box.", "Click Format, Minify, or Validate.", "Review the output or error message.", "Copy the result or clear the draft."]},
  { id: 'base64-tool', name: 'Base64 Encoder / Decoder', description: 'Encode or decode Base64 strings.', category: 'developer', keywords: ['base64', 'encode', 'decode'] , howTo: ["Paste text or Base64 input.", "Choose Encode or Decode.", "Copy the result.", "For files/binary data, verify the expected encoding."]},
  { id: 'hash-generator', name: 'Hash Generator', description: 'SHA-1, SHA-256, SHA-384, SHA-512 hashes.', category: 'developer', keywords: ['hash', 'sha', 'crypto'] },
  { id: 'uuid-generator', name: 'UUID Generator', description: 'Generate random UUID v4 identifiers.', category: 'developer', keywords: ['uuid', 'guid', 'random'] },
  { id: 'password-generator', name: 'Password Generator', description: 'Create strong, random passwords.', category: 'developer', keywords: ['password', 'random', 'secure'] , howTo: ["Choose length and character options.", "Generate a password.", "Copy it to a secure password manager."]},
  { id: 'emi-calculator', name: 'EMI Calculator', description: 'Calculate loan EMI, interest and totals.', category: 'calculators', keywords: ['emi', 'loan', 'interest'], popular: true , howTo: ["Enter loan amount, annual interest rate, and tenure.", "Click Calculate.", "Review EMI, total interest, and total payment.", "Treat results as estimates; lender terms may differ."]},
  { id: 'word-counter', name: 'Word Counter', description: 'Count words, characters and lines.', category: 'text', keywords: ['word', 'count', 'character'], popular: true , howTo: ["Paste or type your text.", "Review word/character/sentence/paragraph counts.", "Edit text and counts update automatically."]},
  { id: 'case-converter', name: 'Text Case Converter', description: 'Convert text between upper, lower, title and more.', category: 'text', keywords: ['case', 'upper', 'lower', 'title'] , howTo: ["Paste text into the input.", "Click the case style you want.", "Copy the converted result."]},
  { id: 'qr-generator', name: 'QR Code Generator', description: 'Generate and download QR codes.', category: 'qr', keywords: ['qr', 'code', 'barcode'], popular: true , howTo: ["Enter the text or URL to encode.", "Adjust size/options if available.", "Generate the QR code.", "Download the QR image and test it with a scanner."]},

  // --- NEW TOOLS ---
  { id: 'image-flipper', name: 'Image Flipper', description: 'Flip images horizontally or vertically.', category: 'image', keywords: ['flip', 'mirror', 'horizontal', 'vertical'] },
  { id: 'image-border', name: 'Image Border Generator', description: 'Add a colored border around an image.', category: 'image', keywords: ['border', 'frame', 'outline'] },
  { id: 'image-color-extractor', name: 'Image Color Extractor', description: 'Extract dominant colors from an image.', category: 'image', keywords: ['color', 'palette', 'dominant', 'extract'] },
  { id: 'image-splitter', name: 'Image Splitter', description: 'Split an image into a grid of smaller images.', category: 'image', keywords: ['split', 'grid', 'tile', 'cut'] },
  { id: 'image-pixelator', name: 'Image Pixelator', description: 'Apply a mosaic / pixelation effect to an image.', category: 'image', keywords: ['pixelate', 'mosaic', 'blur'] },

  { id: 'pdf-splitter', name: 'PDF Splitter', description: 'Extract a page range from a PDF into a new file.', category: 'pdf', keywords: ['split', 'pdf', 'range'] , howTo: ["Upload a PDF.", "Enter the page range to extract (e.g. 1-3).", "Click Split/Extract.", "Download the new PDF."]},
  { id: 'pdf-page-extractor', name: 'PDF Page Extractor', description: 'Extract specific pages from a PDF.', category: 'pdf', keywords: ['extract', 'pdf', 'pages'] },
  { id: 'pdf-page-rotator', name: 'PDF Page Rotator', description: 'Rotate all pages of a PDF by 90°, 180° or 270°.', category: 'pdf', keywords: ['rotate', 'pdf', 'pages'] },
  { id: 'pdf-metadata', name: 'PDF Metadata Viewer', description: 'View title, author and other metadata in a PDF.', category: 'pdf', keywords: ['metadata', 'pdf', 'info', 'properties'] },

  { id: 'url-encoder', name: 'URL Encoder / Decoder', description: 'Encode or decode URL components.', category: 'developer', keywords: ['url', 'encode', 'decode', 'percent'] },
  { id: 'html-entity', name: 'HTML Entity Encoder / Decoder', description: 'Escape or unescape HTML entities.', category: 'developer', keywords: ['html', 'entity', 'escape', 'encode'] },
  { id: 'jwt-decoder', name: 'JWT Decoder', description: 'Decode JWT header and payload (no signature verification).', category: 'developer', keywords: ['jwt', 'token', 'decode', 'auth'] , howTo: ["Paste a JWT token.", "Decode to view header and payload.", "Do not paste secrets you cannot share; signature is not verified."]},
  { id: 'regex-tester', name: 'Regex Tester', description: 'Test regular expressions against text.', category: 'developer', keywords: ['regex', 'regexp', 'test', 'match'] , howTo: ["Enter a regex pattern and flags.", "Enter sample text.", "Review matches/capture groups and adjust the pattern."]},
  { id: 'unix-timestamp', name: 'Unix Timestamp Converter', description: 'Convert between Unix timestamps and dates.', category: 'developer', keywords: ['timestamp', 'unix', 'epoch', 'date'] },
  { id: 'color-converter', name: 'Color Code Converter', description: 'Convert colors between HEX, RGB and HSL.', category: 'developer', keywords: ['color', 'hex', 'rgb', 'hsl'] },
  { id: 'csv-to-json', name: 'CSV to JSON', description: 'Convert CSV data to JSON.', category: 'developer', keywords: ['csv', 'json', 'convert'] , howTo: ["Paste CSV or upload a CSV file.", "Convert to JSON.", "Review/copy the JSON output."]},
  { id: 'json-to-csv', name: 'JSON to CSV', description: 'Convert a JSON array of objects to CSV.', category: 'developer', keywords: ['json', 'csv', 'convert'] },
  { id: 'random-number', name: 'Random Number Generator', description: 'Generate cryptographically random numbers.', category: 'developer', keywords: ['random', 'number', 'rng'] },

  { id: 'compound-interest', name: 'Compound Interest Calculator', description: 'Calculate compound interest over time.', category: 'calculators', keywords: ['compound', 'interest', 'investment'], popular: true },
  { id: 'percentage-calculator', name: 'Percentage Calculator', description: 'Solve common percentage problems.', category: 'calculators', keywords: ['percent', 'percentage'] },
  { id: 'age-calculator', name: 'Age Calculator', description: 'Calculate exact age from a date of birth.', category: 'calculators', keywords: ['age', 'birthday', 'dob'], popular: true },
  { id: 'date-difference', name: 'Date Difference Calculator', description: 'Find the number of days, weeks and months between two dates.', category: 'calculators', keywords: ['date', 'difference', 'days', 'between'] },
  { id: 'temperature-converter', name: 'Temperature Converter', description: 'Convert between Celsius, Fahrenheit and Kelvin.', category: 'calculators', keywords: ['temperature', 'celsius', 'fahrenheit', 'kelvin'] },

  { id: 'text-sorter', name: 'Text Sorter', description: 'Sort lines alphabetically or by length.', category: 'text', keywords: ['sort', 'lines', 'alphabetical'] },
  { id: 'duplicate-line-remover', name: 'Duplicate Line Remover', description: 'Remove duplicate lines from text.', category: 'text', keywords: ['duplicate', 'unique', 'lines', 'remove'] },
  { id: 'text-reverser', name: 'Text Reverser', description: 'Reverse characters, words or lines.', category: 'text', keywords: ['reverse', 'backwards', 'text'] },
  { id: 'lorem-ipsum', name: 'Lorem Ipsum Generator', description: 'Generate placeholder Lorem Ipsum text.', category: 'text', keywords: ['lorem', 'ipsum', 'placeholder', 'dummy'] },

  // --- BATCH 3 ---
  { id: 'image-stretcher', name: 'Image Stretcher', description: 'Resize an image to exact dimensions (ignoring aspect ratio).', category: 'image', keywords: ['stretch', 'resize', 'distort'] },
  { id: 'collage-maker', name: 'Collage Maker', description: 'Combine multiple images into a grid collage.', category: 'image', keywords: ['collage', 'grid', 'combine', 'montage'] },
  { id: 'favicon-generator', name: 'Favicon Generator', description: 'Generate favicons in all standard sizes from one image.', category: 'image', keywords: ['favicon', 'icon', 'site'] },
  { id: 'image-watermark', name: 'Image Watermark', description: 'Add text watermarks to images with position/opacity control.', category: 'image', keywords: ['watermark', 'brand', 'copyright'] },
  { id: 'image-format-converter', name: 'Image Format Converter', description: 'Convert between JPEG, PNG and WebP.', category: 'image', keywords: ['convert', 'format', 'jpeg', 'png', 'webp'] },
  { id: 'image-comparison', name: 'Image Comparison', description: 'Compare two images side by side.', category: 'image', keywords: ['compare', 'diff', 'side'] },

  { id: 'pdf-watermark', name: 'PDF Watermark', description: 'Add diagonal text watermarks to every page of a PDF.', category: 'pdf', keywords: ['watermark', 'pdf', 'stamp'] },
  { id: 'pdf-page-numbering', name: 'PDF Page Numbering', description: 'Add page numbers to a PDF.', category: 'pdf', keywords: ['numbering', 'pages', 'pdf'] },

  { id: 'json-diff', name: 'JSON Diff', description: 'Compare two JSON objects and show differences.', category: 'developer', keywords: ['json', 'diff', 'compare'] },
  { id: 'xml-formatter', name: 'XML Formatter', description: 'Pretty-print and validate XML.', category: 'developer', keywords: ['xml', 'format', 'validate'] },
  { id: 'sql-formatter', name: 'SQL Formatter', description: 'Format SQL queries with keyword casing and line breaks.', category: 'developer', keywords: ['sql', 'format', 'query'] },
  { id: 'markdown-editor', name: 'Markdown Editor', description: 'Live Markdown editor with sanitized HTML preview.', category: 'developer', keywords: ['markdown', 'md', 'editor', 'preview'], popular: true },
  { id: 'text-diff', name: 'Text Diff', description: 'Show line-by-line differences between two texts.', category: 'developer', keywords: ['diff', 'compare', 'text'] },
  { id: 'cron-generator', name: 'Cron Expression Generator', description: 'Build cron expressions with common presets.', category: 'developer', keywords: ['cron', 'schedule', 'expression'] },
  { id: 'svg-previewer', name: 'SVG Previewer', description: 'Edit and preview SVG markup live.', category: 'developer', keywords: ['svg', 'vector', 'preview'] },
  { id: 'html-formatter', name: 'HTML Formatter', description: 'Pretty-print HTML markup.', category: 'developer', keywords: ['html', 'format', 'indent'] },
  { id: 'html-live-preview', name: 'HTML Live Preview', description: 'Edit HTML and see it rendered live in a sandboxed frame.', category: 'developer', keywords: ['html', 'live', 'preview', 'sandbox'] },

  { id: 'loan-calculator', name: 'Loan Calculator', description: 'Calculate monthly payment, interest and total cost.', category: 'calculators', keywords: ['loan', 'emi', 'mortgage'] },
  { id: 'simple-interest', name: 'Simple Interest Calculator', description: 'Calculate simple interest on principal.', category: 'calculators', keywords: ['simple', 'interest', 'loan'] },
  { id: 'gst-calculator', name: 'GST Calculator (India)', description: 'Add or remove GST from an amount.', category: 'calculators', keywords: ['gst', 'tax', 'india'], popular: true , howTo: ["Enter the amount and GST rate.", "Choose Add GST or Remove GST.", "Review base amount, GST, and total.", "Confirm the applicable rate for your case."]},
  { id: 'discount-calculator', name: 'Discount Calculator', description: 'Calculate discounts and final prices with tax.', category: 'calculators', keywords: ['discount', 'sale', 'price'] },
  { id: 'profit-loss', name: 'Profit / Loss Calculator', description: 'Calculate profit, loss and margin on trades.', category: 'calculators', keywords: ['profit', 'loss', 'margin', 'trade'] },
  { id: 'unit-converter', name: 'Unit Converter', description: 'Convert length, weight, area, volume, speed, data and time units.', category: 'calculators', keywords: ['unit', 'convert', 'length', 'weight', 'metric'], popular: true , howTo: ["Select a unit category.", "Enter a value and source/target units.", "Read the converted result instantly."]},
  { id: 'working-days', name: 'Working Days Calculator', description: 'Count working days between two dates.', category: 'calculators', keywords: ['working', 'days', 'business', 'weekday'] },

  { id: 'number-to-words', name: 'Number to Words', description: 'Convert numbers into English words.', category: 'text', keywords: ['number', 'words', 'spell'] },
  { id: 'random-name', name: 'Random Name Generator', description: 'Generate random first + last names.', category: 'text', keywords: ['name', 'random', 'generator'] },
  { id: 'stopwatch', name: 'Stopwatch', description: 'Precise stopwatch with lap times.', category: 'text', keywords: ['stopwatch', 'timer', 'lap'] },

  // --- BATCH 4 ---
  { id: 'image-cropper', name: 'Image Cropper', description: 'Crop an image to a chosen region with a live preview.', category: 'image', keywords: ['crop', 'trim', 'cut'], popular: true , howTo: ["Upload an image.", "Drag/select the crop area you want to keep.", "Apply the crop.", "Download the cropped result."]},
  { id: 'image-stitcher', name: 'Image Stitcher', description: 'Combine multiple images horizontally or vertically.', category: 'image', keywords: ['stitch', 'combine', 'merge', 'join'] },
  { id: 'image-metadata', name: 'Image Metadata Viewer', description: 'Inspect file size, dimensions and other properties.', category: 'image', keywords: ['metadata', 'info', 'properties', 'dimensions'] },
  { id: 'image-to-base64', name: 'Image to Base64', description: 'Convert an image to a Base64 data URL.', category: 'image', keywords: ['base64', 'data url', 'embed'] },
  { id: 'gradient-generator', name: 'Gradient Generator', description: 'Build CSS linear and radial gradients.', category: 'image', keywords: ['gradient', 'css', 'background'] },

  { id: 'pdf-page-reorder', name: 'PDF Page Reorder', description: 'Change page order in a PDF.', category: 'pdf', keywords: ['reorder', 'organize', 'pdf'] },
  { id: 'pdf-page-delete', name: 'PDF Page Delete', description: 'Remove selected pages from a PDF.', category: 'pdf', keywords: ['delete', 'remove', 'pdf'] },
  { id: 'pdf-insert-blank', name: 'PDF Insert Blank Page', description: 'Insert a blank page at any position in a PDF.', category: 'pdf', keywords: ['insert', 'blank', 'pdf'] },

  { id: 'json-schema', name: 'JSON Schema Generator', description: 'Infer a JSON Schema from a JSON sample.', category: 'developer', keywords: ['json', 'schema', 'generate'] },
  { id: 'url-parser', name: 'URL Parser', description: 'Parse a URL into its components.', category: 'developer', keywords: ['url', 'parse', 'query', 'host'] },
  { id: 'css-formatter', name: 'CSS Formatter', description: 'Pretty-print CSS.', category: 'developer', keywords: ['css', 'format', 'indent'] },
  { id: 'css-minifier', name: 'CSS Minifier', description: 'Minify CSS by removing comments and whitespace.', category: 'developer', keywords: ['css', 'minify', 'compress'] },
  { id: 'api-request-builder', name: 'API Request Builder', description: 'Send HTTP requests directly from your browser.', category: 'developer', keywords: ['api', 'http', 'fetch', 'request'] },
  { id: 'csv-viewer', name: 'CSV Viewer', description: 'Paste CSV and view it as a table.', category: 'developer', keywords: ['csv', 'viewer', 'table'] },

  { id: 'salary-calculator', name: 'Salary Calculator (India)', description: 'Estimate monthly in-hand salary from annual CTC.', category: 'calculators', keywords: ['salary', 'ctc', 'in-hand', 'india'] },
  { id: 'income-tax', name: 'Income Tax Calculator (India)', description: 'Calculate income tax under the new regime (FY 2024-25).', category: 'calculators', keywords: ['tax', 'income', 'india', 'regime'] , howTo: ["Enter annual income.", "Click Calculate.", "Review taxable income, tax, cess, and total.", "Use as a rough estimate only; verify against current rules."]},
  { id: 'timezone-converter', name: 'Time Zone Converter', description: 'Convert a date and time between time zones.', category: 'calculators', keywords: ['timezone', 'time', 'convert', 'utc'] },
  { id: 'countdown-timer', name: 'Countdown Timer', description: 'Count down to a target date and time.', category: 'calculators', keywords: ['countdown', 'timer', 'date'] },
  { id: 'world-clock', name: 'World Clock', description: 'See current time in major cities.', category: 'calculators', keywords: ['world clock', 'time', 'cities'] },

  { id: 'youtube-thumbnail', name: 'YouTube Thumbnail Maker', description: 'Create 1280×720 YouTube thumbnails with title text.', category: 'image', keywords: ['youtube', 'thumbnail', 'creator'] },
  { id: 'instagram-post-resizer', name: 'Instagram Post Resizer', description: 'Resize an image to 1080×1080 for Instagram posts.', category: 'image', keywords: ['instagram', 'post', 'square', 'resize'] },
  { id: 'instagram-story-resizer', name: 'Instagram Story Resizer', description: 'Resize an image to 1080×1920 for Instagram stories.', category: 'image', keywords: ['instagram', 'story', 'vertical', 'resize'] },
  { id: 'instagram-grid-splitter', name: 'Instagram Grid Splitter', description: 'Split an image into a 3×3 grid for Instagram feed posts.', category: 'image', keywords: ['instagram', 'grid', 'split', '3x3'] },
  { id: 'srt-to-vtt', name: 'SRT to VTT Converter', description: 'Convert SRT subtitle files to WebVTT format.', category: 'text', keywords: ['srt', 'vtt', 'subtitle', 'caption'] },

  { id: 'color-picker', name: 'Color Picker', description: 'Pick a color and copy its HEX, RGB or integer value.', category: 'text', keywords: ['color', 'picker', 'hex', 'rgb'] },

  // --- BATCH 5 ---
  { id: 'yaml-formatter', name: 'YAML Formatter', description: 'Pretty-print and validate YAML.', category: 'developer', keywords: ['yaml', 'format', 'validate'] },
  { id: 'yaml-to-json', name: 'YAML to JSON', description: 'Convert YAML to JSON.', category: 'developer', keywords: ['yaml', 'json', 'convert'] },
  { id: 'json-to-yaml', name: 'JSON to YAML', description: 'Convert JSON to YAML.', category: 'developer', keywords: ['json', 'yaml', 'convert'] },
  { id: 'excel-to-csv', name: 'Excel to CSV', description: 'Convert the first sheet of an Excel file to CSV.', category: 'developer', keywords: ['excel', 'xlsx', 'csv', 'convert'] },
  { id: 'csv-to-excel', name: 'CSV to Excel', description: 'Convert CSV data to an Excel (.xlsx) workbook.', category: 'developer', keywords: ['csv', 'excel', 'xlsx', 'convert'] },
  { id: 'json-to-excel', name: 'JSON to Excel', description: 'Convert a JSON array of objects to an Excel file.', category: 'developer', keywords: ['json', 'excel', 'xlsx'] },
  { id: 'csv-editor', name: 'CSV Editor', description: 'Edit CSV rows and columns inline, then download.', category: 'developer', keywords: ['csv', 'edit', 'table'], popular: true },
  { id: 'csv-merger', name: 'CSV Merger', description: 'Combine multiple CSV files with matching headers.', category: 'developer', keywords: ['csv', 'merge', 'combine'] },
  { id: 'csv-cleaner', name: 'CSV Cleaner', description: 'Trim whitespace, remove empty and duplicate rows.', category: 'developer', keywords: ['csv', 'clean', 'dedupe'] },
  { id: 'html-to-markdown', name: 'HTML to Markdown', description: 'Convert HTML to clean Markdown.', category: 'developer', keywords: ['html', 'markdown', 'convert'] },
  { id: 'json-schema-validator', name: 'JSON Schema Validator', description: 'Validate JSON against a JSON Schema (basic subset).', category: 'developer', keywords: ['json', 'schema', 'validate'] },
  { id: 'pdf-signature', name: 'PDF Signature', description: 'Add an image signature to a PDF.', category: 'pdf', keywords: ['signature', 'sign', 'pdf'] },
  { id: 'barcode-generator', name: 'Barcode Generator', description: 'Generate CODE128, EAN13, UPC and other barcodes.', category: 'qr', keywords: ['barcode', 'code', 'ean', 'upc'], popular: true },
  { id: 'vtt-to-srt', name: 'VTT to SRT Converter', description: 'Convert WebVTT subtitles to SRT.', category: 'text', keywords: ['vtt', 'srt', 'subtitle'] },
  { id: 'subtitle-editor', name: 'Subtitle Editor', description: 'Edit SRT/VTT entries and export as SRT or VTT.', category: 'text', keywords: ['subtitle', 'srt', 'vtt', 'edit'] },
  { id: 'text-to-image-quote', name: 'Text to Image Quote Maker', description: 'Render text quotes as a downloadable image.', category: 'text', keywords: ['quote', 'image', 'text'] },
  { id: 'line-counter', name: 'Line Counter', description: 'Count total, empty and non-empty lines in text.', category: 'text', keywords: ['line', 'count', 'text'] },
  { id: 'morse-code', name: 'Morse Code Converter', description: 'Convert text to Morse code and vice versa.', category: 'text', keywords: ['morse', 'code', 'convert'] },
  { id: 'binary-text', name: 'Binary Text Converter', description: 'Convert between text and its binary representation.', category: 'text', keywords: ['binary', 'text', 'convert'] },
  { id: 'slug-generator', name: 'Slug Generator', description: 'Turn a title into a URL-safe slug.', category: 'text', keywords: ['slug', 'url', 'seo'] },
  { id: 'image-annotation', name: 'Image Annotation', description: 'Place text labels on an image and download the result.', category: 'image', keywords: ['annotate', 'label', 'image'] },
  { id: 'bmi-calculator', name: 'BMI Calculator', description: 'Calculate body mass index (metric and imperial).', category: 'calculators', keywords: ['bmi', 'body', 'weight', 'health'], popular: true },
  { id: 'gpa-calculator', name: 'GPA Calculator', description: 'Calculate weighted GPA on a 4.0 scale.', category: 'calculators', keywords: ['gpa', 'grades', 'school'] },
  { id: 'percentage-change', name: 'Percentage Change Calculator', description: 'Find the percentage increase or decrease between two numbers.', category: 'calculators', keywords: ['percentage', 'change', 'increase', 'decrease'] },

  // --- BATCH 6 ---
  { id: 'image-to-avif', name: 'Image to AVIF', description: 'Convert images to AVIF (if your browser supports encoding).', category: 'image', keywords: ['avif', 'convert', 'compress'] },
  { id: 'favicon-to-ico', name: 'Favicon to ICO', description: 'Generate a multi-size .ico from one image.', category: 'image', keywords: ['favicon', 'ico', 'favicon.ico'] },
  { id: 'image-grayscale', name: 'Image Grayscale', description: 'Convert an image to grayscale.', category: 'image', keywords: ['grayscale', 'black and white', 'monochrome'] },
  { id: 'image-sepia', name: 'Image Sepia', description: 'Apply a vintage sepia tone to an image.', category: 'image', keywords: ['sepia', 'vintage', 'filter'] },
  { id: 'image-blur', name: 'Image Blur', description: 'Apply a Gaussian-style blur to an image.', category: 'image', keywords: ['blur', 'filter', 'soften'] },

  { id: 'pdf-to-image', name: 'PDF to Image', description: 'Render any page of a PDF as a PNG or JPG.', category: 'pdf', keywords: ['pdf', 'image', 'render', 'convert'], popular: true , howTo: ["Upload a PDF.", "Render pages to images.", "Download the generated PNG image(s)."]},
  { id: 'pdf-thumbnail', name: 'PDF Thumbnail Generator', description: 'Generate thumbnails of every page in a PDF.', category: 'pdf', keywords: ['thumbnail', 'preview', 'pdf'] },

  { id: 'json-to-typescript', name: 'JSON to TypeScript', description: 'Generate TypeScript interfaces from JSON.', category: 'developer', keywords: ['json', 'typescript', 'interface', 'types'], popular: true },
  { id: 'base32', name: 'Base32 Encoder / Decoder', description: 'Encode or decode Base32 strings.', category: 'developer', keywords: ['base32', 'encode', 'decode'] },
  { id: 'hex-text', name: 'Text to Hex', description: 'Convert between text and hexadecimal bytes.', category: 'developer', keywords: ['hex', 'text', 'bytes', 'encode'] },
  { id: 'cidr-calculator', name: 'CIDR Calculator', description: 'Calculate network, broadcast and host ranges from a CIDR block.', category: 'developer', keywords: ['cidr', 'subnet', 'ip', 'network'] },

  { id: 'text-encrypt', name: 'Text Encrypt / Decrypt', description: 'Encrypt text with a password using AES-256-GCM.', category: 'text', keywords: ['encrypt', 'decrypt', 'aes', 'cipher'] },
  { id: 'word-frequency', name: 'Word Frequency Counter', description: 'Count how often each word appears in text.', category: 'text', keywords: ['frequency', 'word', 'count'] },
  { id: 'levenshtein', name: 'Levenshtein Distance', description: 'Measure edit distance between two strings.', category: 'text', keywords: ['levenshtein', 'edit', 'distance', 'similarity'] },
  { id: 'text-to-speech', name: 'Text to Speech', description: 'Have your browser read text aloud.', category: 'text', keywords: ['tts', 'speech', 'voice'] },
  { id: 'speech-to-text', name: 'Speech to Text', description: 'Transcribe speech using your browser\'s recognizer.', category: 'text', keywords: ['stt', 'speech', 'transcribe', 'dictation'], privacyNote: 'Uses your browser\'s built-in speech recognizer. In Chrome, audio may be sent to Google\'s speech service for transcription. This is a browser feature, not our backend — transcription is not fully local.' },
  { id: 'roman-numerals', name: 'Roman Numeral Converter', description: 'Convert between numbers and Roman numerals.', category: 'text', keywords: ['roman', 'numerals', 'convert'] },

  { id: 'tip-calculator', name: 'Tip Calculator', description: 'Calculate tip, total and per-person split.', category: 'calculators', keywords: ['tip', 'restaurant', 'bill', 'split'] },
  { id: 'fuel-cost', name: 'Fuel Cost Calculator', description: 'Estimate fuel needed and cost for a trip.', category: 'calculators', keywords: ['fuel', 'gas', 'trip', 'mileage'] },
  { id: 'time-duration', name: 'Time Duration Calculator', description: 'Find the duration between two times of day.', category: 'calculators', keywords: ['time', 'duration', 'hours', 'minutes'] },
  { id: 'electricity-bill', name: 'Electricity Bill Calculator', description: 'Calculate electricity bill from meter readings.', category: 'calculators', keywords: ['electricity', 'bill', 'units', 'meter'] },

  { id: 'random-color', name: 'Random Color Generator', description: 'Generate random hex colors.', category: 'text', keywords: ['color', 'random', 'hex', 'palette'] },
  { id: 'credit-card-validator', name: 'Credit Card Validator', description: 'Validate card numbers using the Luhn algorithm.', category: 'text', keywords: ['credit card', 'luhn', 'validate'] },
  { id: 'isbn-validator', name: 'ISBN Validator', description: 'Validate ISBN-10 and ISBN-13 numbers.', category: 'text', keywords: ['isbn', 'book', 'validate'] },

  { id: 'image-invert', name: 'Image Invert', description: 'Invert the colors of an image to create a negative.', category: 'image', keywords: ['invert', 'negative', 'colors'] },
  { id: 'image-brightness', name: 'Image Brightness / Contrast', description: 'Adjust brightness and contrast of an image.', category: 'image', keywords: ['brightness', 'contrast', 'adjust'] },
  { id: 'image-sharpen', name: 'Image Sharpen', description: 'Sharpen an image with an adjustable amount.', category: 'image', keywords: ['sharpen', 'sharpness', 'detail'] },
  { id: 'passport-photo', name: 'Passport Photo Maker', description: 'Crop and size a portrait to passport or visa dimensions.', category: 'image', keywords: ['passport', 'visa', 'photo', 'id'] },
  { id: 'ocr-extractor', name: 'OCR Text Extractor', description: 'Extract text from images using local OCR.', category: 'image', keywords: ['ocr', 'text', 'extract', 'tesseract'], privacyNote: 'Your image is processed locally. On first use, a ~15MB Tesseract language model is downloaded and cached by your browser. The image itself is not uploaded anywhere.' },
  { id: 'pdf-to-text', name: 'PDF to Text', description: 'Extract embedded text from every page of a PDF.', category: 'pdf', keywords: ['pdf', 'text', 'extract'] },
  { id: 'pdf-insert-image', name: 'PDF Insert Image', description: 'Insert a PNG or JPG image into a PDF as a new page.', category: 'pdf', keywords: ['pdf', 'image', 'insert'] },
  { id: 'xml-to-json', name: 'XML to JSON', description: 'Convert XML documents into JSON.', category: 'developer', keywords: ['xml', 'json', 'convert'] },
  { id: 'json-to-xml', name: 'JSON to XML', description: 'Convert JSON data into XML.', category: 'developer', keywords: ['json', 'xml', 'convert'] },
  { id: 'base85', name: 'Base85 Encoder / Decoder', description: 'Encode or decode ASCII85 (Base85) strings.', category: 'developer', keywords: ['base85', 'ascii85', 'encode', 'decode'] },
  { id: 'json-tree-viewer', name: 'JSON Tree Viewer', description: 'Explore JSON as a collapsible tree.', category: 'developer', keywords: ['json', 'tree', 'viewer', 'inspect'] },
  { id: 'csv-splitter', name: 'CSV Splitter', description: 'Split a CSV into two files while keeping the header.', category: 'developer', keywords: ['csv', 'split', 'divide'] },
  { id: 'csv-sorter', name: 'CSV Sorter', description: 'Sort CSV rows by any column, ascending or descending.', category: 'developer', keywords: ['csv', 'sort', 'column'] },
  { id: 'search-replace', name: 'Search & Replace', description: 'Find and replace text with optional regex support.', category: 'text', keywords: ['find', 'replace', 'regex'] },
  { id: 'text-joiner', name: 'Text Joiner', description: 'Join lines of text with a custom separator.', category: 'text', keywords: ['join', 'lines', 'separator'] },
  { id: 'unicode-lookup', name: 'Unicode Lookup', description: 'Look up Unicode code points, characters and UTF-8 bytes.', category: 'text', keywords: ['unicode', 'codepoint', 'utf-8', 'emoji'] },
  { id: 'line-numberer', name: 'Line Numberer', description: 'Add line numbers to text with a custom format.', category: 'text', keywords: ['line', 'number', 'numbering'] },
  { id: 'dice-roller', name: 'Dice Roller', description: 'Roll dice using notation like 2d6+3 with roll history.', category: 'text', keywords: ['dice', 'roll', 'rpg', 'random'] },
  { id: 'coin-flipper', name: 'Coin Flipper', description: 'Flip a coin multiple times with heads and tails stats.', category: 'text', keywords: ['coin', 'flip', 'heads', 'tails'] },
  { id: 'random-picker', name: 'Random Picker', description: 'Pick random items from a list, with or without repeats.', category: 'text', keywords: ['random', 'picker', 'choose', 'raffle'] },
  { id: 'calorie-tdee', name: 'Calorie / TDEE Calculator', description: 'Estimate daily calorie needs with Mifflin-St Jeor.', category: 'calculators', keywords: ['calorie', 'tdee', 'bmr', 'diet'] },
  { id: 'retirement-planner', name: 'Retirement Planner', description: 'Project retirement corpus, expenses and shortfall.', category: 'calculators', keywords: ['retirement', 'corpus', 'planning', 'finance'] },
  { id: 'savings-goal', name: 'Savings Goal Calculator', description: 'Find time or monthly savings needed to reach a goal.', category: 'calculators', keywords: ['savings', 'goal', 'target', 'finance'] },
  { id: 'shoe-size', name: 'Shoe Size Converter', description: 'Convert between EU, UK, US and CM shoe sizes.', category: 'calculators', keywords: ['shoe', 'size', 'convert'] },

// --- BATCH 8 ---
  { id: 'image-to-ascii', name: 'Image to ASCII Art', description: 'Convert any image to ASCII art.', category: 'image', keywords: ['ascii', 'art', 'convert', 'text'] },
  { id: 'image-edge-detect', name: 'Image Edge Detection', description: 'Detect edges using the Sobel operator.', category: 'image', keywords: ['edge', 'sobel', 'detect', 'outline'] },
  { id: 'image-median-filter', name: 'Image Median Filter', description: 'Denoise an image with a 3×3 median filter.', category: 'image', keywords: ['median', 'denoise', 'filter', 'noise'] },
  { id: 'image-posterize', name: 'Image Posterize', description: 'Reduce the number of colors per channel.', category: 'image', keywords: ['posterize', 'quantize', 'color', 'reduce'] },
  { id: 'pdf-insert-text', name: 'PDF Insert Text', description: 'Add text (like "DRAFT") to every page of a PDF.', category: 'pdf', keywords: ['pdf', 'text', 'stamp', 'label'] },
  { id: 'css-specificity', name: 'CSS Specificity Calculator', description: 'Calculate the specificity of a CSS selector.', category: 'developer', keywords: ['css', 'specificity', 'selector'] },
  { id: 'json-path', name: 'JSON Path Evaluator', description: 'Query JSON with a simple path syntax.', category: 'developer', keywords: ['json', 'path', 'query', 'jsonpath'] },
  { id: 'csv-to-sql', name: 'CSV to SQL INSERT', description: 'Convert CSV rows into INSERT statements.', category: 'developer', keywords: ['csv', 'sql', 'insert', 'database'] },
  { id: 'uuid-v7', name: 'UUID v7 Generator', description: 'Generate time-sortable UUID v7 identifiers.', category: 'developer', keywords: ['uuid', 'v7', 'guid', 'sortable'] },
  { id: 'html-print-preview', name: 'HTML Print Preview', description: 'Edit HTML and print it or save as PDF via your browser.', category: 'developer', keywords: ['html', 'print', 'pdf', 'preview'] },
  { id: 'rot13', name: 'ROT13 Cipher', description: 'Apply ROT13 letter substitution.', category: 'text', keywords: ['rot13', 'cipher', 'encode', 'caesar'] },
  { id: 'nato-phonetic', name: 'NATO Phonetic Alphabet', description: 'Spell any text using the NATO phonetic alphabet.', category: 'text', keywords: ['nato', 'phonetic', 'spelling', 'military'] },
  { id: 'pig-latin', name: 'Pig Latin Translator', description: 'Convert text to Pig Latin.', category: 'text', keywords: ['pig latin', 'translate', 'fun'] },
  { id: 'word-scramble', name: 'Word Scramble', description: 'Randomly scramble the letters of each word.', category: 'text', keywords: ['scramble', 'shuffle', 'word', 'game'] },
  { id: 'password-strength', name: 'Password Strength Checker', description: 'Score a password and get suggestions.', category: 'text', keywords: ['password', 'strength', 'security', 'score'], popular: true },
  { id: 'aspect-ratio', name: 'Aspect Ratio Calculator', description: 'Find the reduced aspect ratio of any dimensions.', category: 'calculators', keywords: ['aspect', 'ratio', 'dimensions', 'screen'] },
  { id: 'pregnancy-due-date', name: 'Pregnancy Due Date Calculator', description: 'Estimate due date from last menstrual period.', category: 'calculators', keywords: ['pregnancy', 'due date', 'naegele', 'baby'] },
  { id: 'blood-type', name: 'Blood Type Compatibility', description: 'Check blood donation compatibility between types.', category: 'calculators', keywords: ['blood', 'type', 'compatibility', 'donation'] },
  { id: 'date-add-subtract', name: 'Date Add / Subtract', description: 'Add or subtract years, months, weeks or days from a date.', category: 'calculators', keywords: ['date', 'add', 'subtract', 'days'] },
  { id: 'team-generator', name: 'Random Team Generator', description: 'Split a list of names into random teams.', category: 'text', keywords: ['team', 'random', 'split', 'group'] },
  { id: 'bingo-card', name: 'Bingo Card Generator', description: 'Generate a printable 5×5 bingo card.', category: 'text', keywords: ['bingo', 'card', 'game', 'random'] },
  { id: 'number-base', name: 'Number Base Converter', description: 'Convert numbers between binary, octal, decimal, hex and other bases.', category: 'text', keywords: ['base', 'binary', 'hex', 'decimal'], popular: true },
  { id: 'emoji-picker', name: 'Emoji Picker', description: 'Browse and copy emojis by category.', category: 'text', keywords: ['emoji', 'copy', 'picker'] },
  { id: 'random-quote', name: 'Random Quote Generator', description: 'Display a random inspirational quote.', category: 'text', keywords: ['quote', 'random', 'inspire', 'motivation'] },
];

export const getTool = (id: string) => TOOLS.find(t => t.id === id);
