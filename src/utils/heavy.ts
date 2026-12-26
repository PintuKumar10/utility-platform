export async function loadXLSX() { return import('xlsx'); }
export async function loadYaml() { return import('js-yaml'); }
export async function loadMarked() { const m = await import('marked'); return m.marked; }
export async function loadTurndown() { const m = await import('turndown'); return m.default; }
export async function loadTesseract() { return import('tesseract.js'); }
export async function loadPdfJs() {
  const pdfjsLib = await import('pdfjs-dist');
  const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
  (pdfjsLib as any).GlobalWorkerOptions.workerSrc = (worker as any).default;
  return pdfjsLib as any;
}
export async function loadPdfLib() { return import('pdf-lib'); }
