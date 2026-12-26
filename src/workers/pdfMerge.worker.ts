import { PDFDocument } from 'pdf-lib';

self.onmessage = async (e: MessageEvent<ArrayBuffer[]>) => {
  try {
    const merged = await PDFDocument.create();
    const total = e.data.length;
    for (let i = 0; i < total; i++) {
      const src = await PDFDocument.load(e.data[i]);
      const pages = await merged.copyPages(src, src.getPageIndices());
      pages.forEach(p => merged.addPage(p));
      (self as unknown as Worker).postMessage({ kind: 'progress', i: i + 1, total });
    }
    const bytes = await merged.save();
    (self as unknown as Worker).postMessage({ kind: 'done', bytes: bytes.buffer }, [bytes.buffer as ArrayBuffer]);
  } catch (err: any) {
    (self as unknown as Worker).postMessage({ kind: 'error', error: err?.message || String(err) });
  }
};
