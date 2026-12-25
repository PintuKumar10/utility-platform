export type ToolCategory = 'image' | 'pdf' | 'developer' | 'calculators' | 'text' | 'qr';

export interface Category {
  id: ToolCategory;
  name: string;
  description: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  { id: 'image', name: 'Image Tools', description: 'Resize, compress, rotate and convert images in your browser.', icon: 'Image' },
  { id: 'pdf', name: 'PDF Tools', description: 'Merge, split and convert PDF documents locally.', icon: 'FileText' },
  { id: 'developer', name: 'Developer Tools', description: 'JSON, hashing, encoding, UUIDs and generators.', icon: 'Code' },
  { id: 'calculators', name: 'Calculators', description: 'Financial, math and everyday calculators.', icon: 'Calculator' },
  { id: 'text', name: 'Text Tools', description: 'Count, transform and manipulate text.', icon: 'Type' },
  { id: 'qr', name: 'QR & Codes', description: 'Generate QR codes and barcodes.', icon: 'QrCode' },
];

export const getCategory = (id: string) => CATEGORIES.find(c => c.id === id);
