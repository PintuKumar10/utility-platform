import { PDFDocument } from 'pdf-lib';

interface SplitMsg {
  bytes: ArrayBuffer;
  start: number;
  end: number;
}

self.onmessage = async (e: MessageEvent<SplitMsg>) => {
  try {
    const { bytes, start, end } = e.data;
    const src = await PDFDocument.load(bytes);
    const total = src.getPageCount();
    const from = Math.max(1, start);
    const to = Math.min(total, end);
    if (from > to) throw new Error('Invalid page range');
    const doc = await PDFDocument.create();
    const indices = Array.from({ length: to - from + 1 }, (_, i) => from - 1 + i);
    const pages = await doc.copyPages(src, indices);
    pages.forEach(p => doc.addPage(p));
    const out = await doc.save();
    (self as unknown as Worker).postMessage(
      { kind: 'done', bytes: out.buffer as ArrayBuffer, count: pages.length },
      [out.buffer as ArrayBuffer]
    );
  } catch (err: any) {
    (self as unknown as Worker).postMessage({ kind: 'error', error: err?.message || String(err) });
  }
};
