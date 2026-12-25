import { TOOLS, ToolMeta } from './tools';
import { ToolCategory } from './categories';
import { AudienceId } from './audiences';
import { ToolType } from './toolTypes';

// ─── Defaults (applied when no override is set) ───────────────────
const DEFAULT_AUDIENCES: Record<ToolCategory, AudienceId[]> = {
  image:       ['designer', 'marketing', 'everyday'],
  pdf:         ['everyday', 'college'],
  developer:   ['developer', 'college'],
  calculators: ['everyday', 'finance'],
  text:        ['everyday'],
  qr:          ['everyday', 'marketing'],
};

const DEFAULT_TYPES: Record<ToolCategory, ToolType> = {
  image:       'editor',
  pdf:         'editor',
  developer:   'formatter',
  calculators: 'calculator',
  text:        'editor',
  qr:          'generator',
};

// ─── Type overrides, grouped by type (compact) ────────────────────
const TYPE_GROUPS: Partial<Record<ToolType, string[]>> = {
  optimizer: [
    'image-compressor', 'css-minifier',
  ],
  converter: [
    'jpg-to-png', 'image-format-converter', 'image-to-avif', 'image-to-pdf',
    'favicon-to-ico', 'image-to-ascii',
    'pdf-to-image', 'pdf-to-text',
    'xml-to-json', 'json-to-xml', 'yaml-to-json', 'json-to-yaml',
    'html-to-markdown', 'json-to-csv', 'csv-to-json', 'json-to-excel',
    'excel-to-csv', 'csv-to-excel', 'csv-to-sql',
    'unix-timestamp', 'timezone-converter', 'color-converter',
    'number-to-words', 'roman-numerals', 'number-base',
    'temperature-converter', 'unit-converter', 'shoe-size',
    'morse-code', 'nato-phonetic', 'binary-text', 'pig-latin',
    'srt-to-vtt', 'vtt-to-srt',
    'text-to-speech', 'speech-to-text',
    'json-to-typescript',
  ],
  encoder: [
    'image-to-base64', 'base64-tool', 'base32', 'base85', 'hex-text',
    'url-encoder', 'html-entity', 'rot13', 'text-encrypt',
  ],
  generator: [
    'favicon-generator', 'collage-maker', 'image-stitcher',
    'gradient-generator', 'qr-generator', 'barcode-generator',
    'pdf-thumbnail',
    'hash-generator', 'uuid-generator', 'uuid-v7',
    'password-generator', 'random-number', 'random-name',
    'random-picker', 'team-generator', 'dice-roller', 'coin-flipper',
    'bingo-card', 'random-quote', 'random-color', 'lorem-ipsum',
    'slug-generator', 'text-to-image-quote', 'cron-generator', 'json-schema',
  ],
  viewer: [
    'image-metadata', 'image-comparison', 'color-picker',
    'pdf-metadata', 'csv-viewer', 'jwt-decoder',
    'svg-previewer', 'html-live-preview', 'html-print-preview',
    'json-tree-viewer', 'unicode-lookup', 'emoji-picker',
  ],
  analyzer: [
    'image-color-extractor', 'ocr-extractor',
    'json-diff', 'text-diff', 'url-parser', 'json-path', 'css-specificity',
    'word-counter', 'line-counter', 'word-frequency',
    'levenshtein', 'password-strength',
  ],
  validator: [
    'json-schema-validator', 'regex-tester',
    'credit-card-validator', 'isbn-validator',
  ],
  cleaner: [
    'csv-cleaner', 'duplicate-line-remover',
  ],
  formatter: [
    'json-formatter', 'xml-formatter', 'yaml-formatter',
    'html-formatter', 'css-formatter', 'sql-formatter',
  ],
  calculator: [
    'cidr-calculator',
  ],
  editor: [
    'csv-editor', 'csv-merger', 'csv-splitter', 'csv-sorter',
    'markdown-editor', 'subtitle-editor',
    'search-replace', 'text-joiner', 'line-numberer',
    'text-reverser', 'text-sorter', 'case-converter', 'word-scramble',
  ],
};

// ─── Audience overrides, grouped by audience (compact) ────────────
// Each tool can appear in multiple audience groups. Tools NOT listed
// here fall back to DEFAULT_AUDIENCES by their category.
const AUDIENCE_GROUPS: Record<AudienceId, string[]> = {
  school: [
    'image-resizer', 'image-cropper', 'image-rotator', 'image-flipper',
    'image-stretcher', 'image-splitter', 'image-stitcher', 'collage-maker',
    'jpg-to-png', 'image-format-converter',
    'ocr-extractor', 'image-to-pdf',
    'gpa-calculator', 'percentage-calculator', 'percentage-change',
    'temperature-converter', 'unit-converter', 'shoe-size',
    'number-base', 'roman-numerals', 'morse-code', 'nato-phonetic',
    'binary-text', 'pig-latin', 'word-scramble',
    'word-counter', 'case-converter', 'text-reverser', 'text-sorter',
    'duplicate-line-remover', 'search-replace', 'text-joiner',
    'line-numberer', 'line-counter', 'word-frequency',
  ],
  highschool: [
    'image-resizer', 'image-cropper', 'image-rotator', 'image-flipper',
    'image-stretcher', 'image-compressor', 'image-splitter', 'image-stitcher',
    'collage-maker', 'jpg-to-png', 'image-format-converter',
    'ocr-extractor', 'image-to-pdf',
    'gpa-calculator', 'percentage-calculator', 'percentage-change',
    'temperature-converter', 'unit-converter', 'shoe-size',
    'number-base', 'roman-numerals', 'morse-code', 'nato-phonetic',
    'binary-text', 'pig-latin', 'word-scramble',
    'word-counter', 'case-converter', 'text-reverser', 'text-sorter',
    'duplicate-line-remover', 'search-replace', 'text-joiner',
    'line-numberer', 'line-counter', 'word-frequency',
  ],
  college: [
    'image-cropper', 'image-rotator', 'image-flipper', 'image-stretcher',
    'image-compressor', 'ocr-extractor', 'image-to-pdf',
    'pdf-merger', 'pdf-splitter', 'pdf-page-extractor', 'pdf-page-reorder',
    'pdf-page-delete', 'pdf-page-rotator', 'pdf-insert-blank',
    'pdf-to-image', 'pdf-to-text', 'pdf-thumbnail',
    'json-to-csv', 'csv-to-json', 'json-to-excel', 'excel-to-csv', 'csv-to-excel',
    'csv-viewer', 'csv-editor', 'csv-merger', 'csv-cleaner', 'csv-splitter',
    'csv-sorter', 'csv-to-sql',
    'text-diff', 'html-formatter', 'html-to-markdown',
    'html-live-preview', 'html-print-preview', 'markdown-editor',
    'base64-tool', 'base32', 'base85', 'hex-text', 'jwt-decoder', 'hash-generator',
    'gpa-calculator', 'percentage-calculator', 'percentage-change',
    'age-calculator', 'date-difference', 'working-days', 'date-add-subtract',
    'temperature-converter', 'unit-converter', 'aspect-ratio', 'shoe-size',
    'word-counter', 'case-converter', 'text-reverser', 'text-sorter',
    'duplicate-line-remover', 'search-replace', 'text-joiner',
    'line-numberer', 'line-counter', 'word-frequency',
    'text-to-speech', 'speech-to-text', 'levenshtein',
  ],
  developer: [
    'image-metadata', 'image-to-base64', 'image-to-avif', 'image-compressor',
    'image-comparison', 'favicon-generator', 'favicon-to-ico',
    'image-color-extractor', 'gradient-generator', 'color-picker',
    'image-pixelator', 'image-edge-detect', 'image-median-filter',
    'image-posterize', 'image-to-ascii',
    'pdf-metadata', 'pdf-to-image', 'pdf-to-text', 'pdf-thumbnail',
    'json-to-csv', 'csv-to-json', 'json-to-excel', 'excel-to-csv', 'csv-to-excel',
    'csv-viewer', 'csv-editor', 'csv-merger', 'csv-cleaner', 'csv-splitter',
    'csv-sorter', 'csv-to-sql',
    'css-formatter', 'css-minifier', 'css-specificity', 'svg-previewer',
    'color-converter', 'base64-tool', 'base32', 'base85', 'hex-text',
    'jwt-decoder', 'hash-generator',
    'uuid-generator', 'uuid-v7', 'password-generator', 'random-number',
    'text-encrypt', 'password-strength',
    'json-to-typescript', 'json-schema', 'json-schema-validator',
    'api-request-builder', 'cron-generator', 'regex-tester',
    'url-parser', 'cidr-calculator', 'unix-timestamp',
    'slug-generator', 'subtitle-editor', 'srt-to-vtt', 'vtt-to-srt',
    'text-to-speech', 'speech-to-text', 'levenshtein',
    'number-base', 'emoji-picker', 'unicode-lookup',
    'qr-generator', 'barcode-generator',
    'markdown-editor', 'text-diff', 'html-formatter', 'html-to-markdown',
    'html-live-preview', 'html-print-preview',
    'age-calculator', 'date-difference', 'working-days', 'date-add-subtract',
    'timezone-converter', 'countdown-timer', 'world-clock', 'time-duration',
    'image-resizer', 'image-cropper', 'image-rotator', 'image-flipper',
    'image-watermark', 'image-annotation', 'image-blur',
    'image-grayscale', 'image-sepia', 'image-invert',
    'image-brightness', 'image-sharpen', 'image-posterize',
    'word-counter', 'case-converter', 'text-reverser', 'text-sorter',
    'duplicate-line-remover', 'search-replace', 'text-joiner',
  ],
  commerce: [
    'pdf-merger', 'pdf-splitter', 'pdf-page-extractor',
    'pdf-page-reorder', 'pdf-page-delete', 'pdf-page-rotator',
    'pdf-insert-blank', 'pdf-watermark', 'pdf-page-numbering', 'pdf-signature',
    'json-to-csv', 'csv-to-json', 'json-to-excel', 'excel-to-csv', 'csv-to-excel',
    'csv-viewer', 'csv-editor', 'csv-merger', 'csv-cleaner', 'csv-splitter',
    'csv-sorter', 'csv-to-sql',
    'emi-calculator', 'loan-calculator', 'compound-interest', 'simple-interest',
    'income-tax', 'salary-calculator', 'gst-calculator', 'discount-calculator',
    'profit-loss',
    'percentage-calculator', 'percentage-change',
    'number-to-words', 'barcode-generator',
  ],
  designer: [
    'image-resizer', 'image-cropper', 'image-rotator', 'image-flipper',
    'image-stretcher', 'image-splitter', 'image-stitcher', 'collage-maker',
    'image-watermark', 'image-annotation', 'image-border',
    'image-compressor', 'image-format-converter', 'jpg-to-png',
    'image-to-avif', 'favicon-generator', 'favicon-to-ico',
    'image-color-extractor', 'image-comparison', 'gradient-generator',
    'color-picker', 'color-converter',
    'image-pixelator', 'image-edge-detect', 'image-median-filter',
    'image-posterize', 'image-to-ascii',
    'image-grayscale', 'image-sepia', 'image-blur', 'image-invert',
    'image-brightness', 'image-sharpen',
    'pdf-insert-image', 'pdf-thumbnail', 'image-to-pdf',
    'youtube-thumbnail', 'instagram-post-resizer', 'instagram-story-resizer',
    'instagram-grid-splitter',
    'text-to-image-quote',
    'css-formatter', 'css-minifier', 'svg-previewer',
    'lorem-ipsum', 'emoji-picker', 'unicode-lookup',
    'qr-generator',
  ],
  marketing: [
    'image-resizer', 'image-cropper', 'image-watermark', 'image-annotation',
    'image-compressor', 'image-format-converter', 'jpg-to-png',
    'youtube-thumbnail', 'instagram-post-resizer', 'instagram-story-resizer',
    'instagram-grid-splitter',
    'text-to-image-quote',
    'subtitle-editor', 'srt-to-vtt', 'vtt-to-srt',
    'slug-generator', 'lorem-ipsum', 'emoji-picker',
    'qr-generator', 'barcode-generator',
    'pdf-insert-image',
    'html-formatter', 'html-to-markdown',
    'word-counter', 'case-converter', 'text-reverser', 'text-sorter',
    'duplicate-line-remover', 'search-replace', 'text-joiner',
    'line-numberer', 'line-counter', 'word-frequency',
  ],
  finance: [
    'emi-calculator', 'loan-calculator', 'compound-interest', 'simple-interest',
    'income-tax', 'salary-calculator', 'gst-calculator', 'discount-calculator',
    'profit-loss', 'retirement-planner', 'savings-goal',
    'percentage-calculator', 'percentage-change',
  ],
  health: [
    'bmi-calculator', 'calorie-tdee', 'pregnancy-due-date', 'blood-type',
  ],
  teacher: [
    'image-compressor', 'image-watermark', 'image-annotation',
    'image-splitter', 'image-stitcher', 'collage-maker',
    'ocr-extractor', 'image-to-pdf',
    'pdf-merger', 'pdf-splitter', 'pdf-page-extractor',
    'pdf-page-reorder', 'pdf-page-delete', 'pdf-page-rotator',
    'pdf-insert-blank', 'pdf-watermark', 'pdf-page-numbering',
    'pdf-to-image', 'pdf-to-text', 'pdf-thumbnail',
    'pdf-insert-image', 'pdf-insert-text',
    'html-formatter', 'html-to-markdown', 'html-live-preview',
    'html-print-preview', 'markdown-editor',
    'gpa-calculator', 'percentage-calculator', 'percentage-change',
    'levenshtein',
    'word-counter', 'case-converter', 'text-reverser', 'text-sorter',
    'duplicate-line-remover', 'search-replace', 'text-joiner',
    'line-numberer', 'line-counter', 'word-frequency',
    'random-name', 'random-picker', 'team-generator',
    'dice-roller', 'coin-flipper', 'bingo-card', 'random-quote',
    'text-to-speech', 'speech-to-text',
  ],
  everyday: [
    // Most tools qualify; here are the extras beyond defaults
    'image-resizer', 'image-cropper', 'image-rotator', 'image-flipper',
    'image-stretcher', 'image-compressor', 'image-splitter', 'image-stitcher',
    'collage-maker', 'jpg-to-png', 'image-format-converter', 'image-to-avif',
    'image-watermark', 'image-border', 'ocr-extractor',
    'passport-photo', 'image-to-base64', 'color-picker',
    'pdf-merger', 'pdf-splitter', 'pdf-page-extractor', 'pdf-page-reorder',
    'pdf-page-delete', 'pdf-page-rotator', 'pdf-insert-blank',
    'pdf-watermark', 'pdf-page-numbering', 'pdf-signature',
    'pdf-to-image', 'pdf-to-text', 'pdf-thumbnail',
    'pdf-insert-image', 'pdf-insert-text',
    'image-to-pdf',
    'base64-tool', 'url-encoder', 'html-entity', 'unix-timestamp',
    'color-converter', 'hash-generator', 'uuid-generator', 'uuid-v7',
    'password-generator', 'random-number', 'text-encrypt', 'password-strength',
    'emi-calculator', 'loan-calculator', 'compound-interest', 'simple-interest',
    'percentage-calculator', 'percentage-change', 'gst-calculator',
    'discount-calculator', 'profit-loss', 'retirement-planner', 'savings-goal',
    'age-calculator', 'date-difference', 'working-days', 'date-add-subtract',
    'timezone-converter', 'countdown-timer', 'world-clock', 'time-duration',
    'temperature-converter', 'unit-converter', 'aspect-ratio', 'shoe-size',
    'number-base', 'tip-calculator', 'fuel-cost', 'electricity-bill',
    'number-to-words', 'roman-numerals',
    'bmi-calculator', 'calorie-tdee', 'pregnancy-due-date', 'blood-type',
    'word-counter', 'case-converter', 'text-reverser', 'text-sorter',
    'duplicate-line-remover', 'search-replace', 'text-joiner',
    'line-numberer', 'line-counter', 'word-frequency',
    'lorem-ipsum', 'random-name', 'random-picker', 'team-generator',
    'dice-roller', 'coin-flipper', 'bingo-card', 'random-quote', 'random-color',
    'morse-code', 'nato-phonetic', 'binary-text', 'rot13',
    'pig-latin', 'word-scramble',
    'slug-generator', 'subtitle-editor', 'srt-to-vtt', 'vtt-to-srt',
    'text-to-image-quote', 'text-to-speech', 'speech-to-text',
    'unicode-lookup', 'emoji-picker',
    'qr-generator', 'barcode-generator',
  ],
};

// ─── Build flat lookup maps ───────────────────────────────────────
export const TYPE_OVERRIDES: Record<string, ToolType> = {};
for (const type of Object.keys(TYPE_GROUPS) as ToolType[]) {
  for (const id of TYPE_GROUPS[type] ?? []) TYPE_OVERRIDES[id] = type;
}

export const AUDIENCE_OVERRIDES: Record<string, AudienceId[]> = {};
for (const aud of Object.keys(AUDIENCE_GROUPS) as AudienceId[]) {
  for (const id of AUDIENCE_GROUPS[aud]) {
    if (!AUDIENCE_OVERRIDES[id]) AUDIENCE_OVERRIDES[id] = [];
    if (!AUDIENCE_OVERRIDES[id].includes(aud)) AUDIENCE_OVERRIDES[id].push(aud);
  }
}

// ─── Public API ───────────────────────────────────────────────────
export function audiencesOf(toolId: string): AudienceId[] {
  const tool = TOOLS.find(t => t.id === toolId);
  if (!tool) return [];
  return AUDIENCE_OVERRIDES[toolId] ?? DEFAULT_AUDIENCES[tool.category];
}

export function typeOf(toolId: string): ToolType {
  const tool = TOOLS.find(t => t.id === toolId);
  if (!tool) return 'editor';
  return TYPE_OVERRIDES[toolId] ?? DEFAULT_TYPES[tool.category];
}

export function toolsInAudience(audienceId: AudienceId): ToolMeta[] {
  return TOOLS.filter(t => audiencesOf(t.id).includes(audienceId));
}

export function toolsOfType(typeId: ToolType): ToolMeta[] {
  return TOOLS.filter(t => typeOf(t.id) === typeId);
}
