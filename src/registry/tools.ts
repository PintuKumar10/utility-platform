import { ToolCategory } from './categories';

export interface ToolMeta {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  keywords: string[];
  popular?: boolean;
  recent?: boolean;
}

export const TOOLS: ToolMeta[] = [
  { id: 'image-resizer', name: 'Image Resizer', description: 'Resize any image to custom dimensions.', category: 'image', keywords: ['resize', 'scale', 'dimensions'], popular: true },
  { id: 'image-compressor', name: 'Image Compressor', description: 'Compress JPG/PNG/WebP images locally.', category: 'image', keywords: ['compress', 'optimize', 'quality'], popular: true },
  { id: 'image-rotator', name: 'Image Rotator', description: 'Rotate and flip images 90° at a time.', category: 'image', keywords: ['rotate', 'flip', 'mirror'] },
  { id: 'jpg-to-png', name: 'JPG to PNG', description: 'Convert JPG images to PNG format.', category: 'image', keywords: ['convert', 'jpg', 'png'] },
  { id: 'pdf-merger', name: 'PDF Merger', description: 'Combine multiple PDFs into one file.', category: 'pdf', keywords: ['pdf', 'merge', 'combine'], popular: true },
  { id: 'image-to-pdf', name: 'Image to PDF', description: 'Turn images into a single PDF document.', category: 'pdf', keywords: ['pdf', 'image', 'convert'] },
  { id: 'json-formatter', name: 'JSON Formatter', description: 'Format, validate and minify JSON.', category: 'developer', keywords: ['json', 'format', 'validate', 'minify'], popular: true },
  { id: 'base64-tool', name: 'Base64 Encoder / Decoder', description: 'Encode or decode Base64 strings.', category: 'developer', keywords: ['base64', 'encode', 'decode'] },
  { id: 'hash-generator', name: 'Hash Generator', description: 'SHA-1, SHA-256, SHA-384, SHA-512 hashes.', category: 'developer', keywords: ['hash', 'sha', 'crypto'] },
  { id: 'uuid-generator', name: 'UUID Generator', description: 'Generate random UUID v4 identifiers.', category: 'developer', keywords: ['uuid', 'guid', 'random'] },
  { id: 'password-generator', name: 'Password Generator', description: 'Create strong, random passwords.', category: 'developer', keywords: ['password', 'random', 'secure'] },
  { id: 'emi-calculator', name: 'EMI Calculator', description: 'Calculate loan EMI, interest and totals.', category: 'calculators', keywords: ['emi', 'loan', 'interest'], popular: true },
  { id: 'word-counter', name: 'Word Counter', description: 'Count words, characters and lines.', category: 'text', keywords: ['word', 'count', 'character'], popular: true },
  { id: 'case-converter', name: 'Text Case Converter', description: 'Convert text between upper, lower, title and more.', category: 'text', keywords: ['case', 'upper', 'lower', 'title'] },
  { id: 'qr-generator', name: 'QR Code Generator', description: 'Generate and download QR codes.', category: 'qr', keywords: ['qr', 'code', 'barcode'], popular: true },

  // --- NEW TOOLS ---
  { id: 'image-flipper', name: 'Image Flipper', description: 'Flip images horizontally or vertically.', category: 'image', keywords: ['flip', 'mirror', 'horizontal', 'vertical'] },
  { id: 'image-border', name: 'Image Border Generator', description: 'Add a colored border around an image.', category: 'image', keywords: ['border', 'frame', 'outline'] },
  { id: 'image-color-extractor', name: 'Image Color Extractor', description: 'Extract dominant colors from an image.', category: 'image', keywords: ['color', 'palette', 'dominant', 'extract'] },
  { id: 'image-splitter', name: 'Image Splitter', description: 'Split an image into a grid of smaller images.', category: 'image', keywords: ['split', 'grid', 'tile', 'cut'] },
  { id: 'image-pixelator', name: 'Image Pixelator', description: 'Apply a mosaic / pixelation effect to an image.', category: 'image', keywords: ['pixelate', 'mosaic', 'blur'] },

  { id: 'pdf-splitter', name: 'PDF Splitter', description: 'Extract a page range from a PDF into a new file.', category: 'pdf', keywords: ['split', 'pdf', 'range'] },
  { id: 'pdf-page-extractor', name: 'PDF Page Extractor', description: 'Extract specific pages from a PDF.', category: 'pdf', keywords: ['extract', 'pdf', 'pages'] },
  { id: 'pdf-page-rotator', name: 'PDF Page Rotator', description: 'Rotate all pages of a PDF by 90°, 180° or 270°.', category: 'pdf', keywords: ['rotate', 'pdf', 'pages'] },
  { id: 'pdf-metadata', name: 'PDF Metadata Viewer', description: 'View title, author and other metadata in a PDF.', category: 'pdf', keywords: ['metadata', 'pdf', 'info', 'properties'] },

  { id: 'url-encoder', name: 'URL Encoder / Decoder', description: 'Encode or decode URL components.', category: 'developer', keywords: ['url', 'encode', 'decode', 'percent'] },
  { id: 'html-entity', name: 'HTML Entity Encoder / Decoder', description: 'Escape or unescape HTML entities.', category: 'developer', keywords: ['html', 'entity', 'escape', 'encode'] },
  { id: 'jwt-decoder', name: 'JWT Decoder', description: 'Decode JWT header and payload (no signature verification).', category: 'developer', keywords: ['jwt', 'token', 'decode', 'auth'] },
  { id: 'regex-tester', name: 'Regex Tester', description: 'Test regular expressions against text.', category: 'developer', keywords: ['regex', 'regexp', 'test', 'match'] },
  { id: 'unix-timestamp', name: 'Unix Timestamp Converter', description: 'Convert between Unix timestamps and dates.', category: 'developer', keywords: ['timestamp', 'unix', 'epoch', 'date'] },
  { id: 'color-converter', name: 'Color Code Converter', description: 'Convert colors between HEX, RGB and HSL.', category: 'developer', keywords: ['color', 'hex', 'rgb', 'hsl'] },
  { id: 'csv-to-json', name: 'CSV to JSON', description: 'Convert CSV data to JSON.', category: 'developer', keywords: ['csv', 'json', 'convert'] },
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
];

export const getTool = (id: string) => TOOLS.find(t => t.id === id);
