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
];

export const getTool = (id: string) => TOOLS.find(t => t.id === id);
