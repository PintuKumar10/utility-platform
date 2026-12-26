import { describe, it, expect } from 'vitest';
import { PDFDocument } from 'pdf-lib';

describe('PDF generation/merge (pdf-lib)', () => {
  it('creates and merges PDFs with correct page count and sizes', async () => {
    const pdf1 = await PDFDocument.create();
    pdf1.addPage([200, 200]);
    pdf1.addPage([200, 200]);
    const bytes1 = await pdf1.save();

    const pdf2 = await PDFDocument.create();
    pdf2.addPage([300, 300]);
    const bytes2 = await pdf2.save();

    const merged = await PDFDocument.create();
    const src1 = await PDFDocument.load(bytes1);
    const src2 = await PDFDocument.load(bytes2);
    const p1 = await merged.copyPages(src1, src1.getPageIndices());
    p1.forEach(p => merged.addPage(p));
    const p2 = await merged.copyPages(src2, src2.getPageIndices());
    p2.forEach(p => merged.addPage(p));
    const out = await merged.save();

    const result = await PDFDocument.load(out);
    expect(result.getPageCount()).toBe(3);
    expect(result.getPage(0).getSize().width).toBe(200);
    expect(result.getPage(2).getSize().width).toBe(300);
    expect(String.fromCharCode(...out.slice(0, 4))).toBe('%PDF');
  });
});
