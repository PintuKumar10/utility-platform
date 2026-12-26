import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob } from '../../utils/file';

export default function PdfInsertBlankPage() {
  const [file, setFile] = useState<File | null>(null);
  const [position, setPosition] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const load = async (fs: File[]) => {
    const f = fs[0]; setFile(f); setOut(null); setErr(null);
    try {
      const { PDFDocument } = await import('pdf-lib');
      const pdf = await PDFDocument.load(await f.arrayBuffer());
      const c = pdf.getPageCount();
      setPageCount(c);
      setPosition(Math.min(1, c + 1));
    } catch (e) { setErr((e as Error).message); }
  };

  const apply = async () => {
    if (!file) return;
    try {
      const { PDFDocument } = await import('pdf-lib');
      const src = await PDFDocument.load(await file.arrayBuffer());
      const first = src.getPage(0);
      const { width, height } = first.getSize();
      const doc = await PDFDocument.create();
      const indices = Array.from({ length: src.getPageCount() }, (_, i) => i);
      const firstBatch = indices.slice(0, position - 1);
      const secondBatch = indices.slice(position - 1);
      const copy1 = await doc.copyPages(src, firstBatch); copy1.forEach(p => doc.addPage(p));
      doc.addPage([width, height]);
      const copy2 = await doc.copyPages(src, secondBatch); copy2.forEach(p => doc.addPage(p));
      const bytes = await doc.save();
      setOut(new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' }));
      setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="application/pdf" onFiles={load} label="Drop a PDF" />}
      {file && pageCount > 0 && (
        <>
          <div className="text-sm font-medium">{file.name} — {pageCount} pages</div>
          <label className="block">
            <span className="text-sm font-medium">Insert blank page before page #</span>
            <input type="number" min={1} max={pageCount + 1} value={position}
              onChange={e => setPosition(Math.max(1, Math.min(pageCount + 1, +e.target.value || 1)))}
              className="mt-1 w-32 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Insert blank page</button>
            <button onClick={() => { setFile(null); setPageCount(0); setOut(null); setErr(null); }}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Page inserted</span>
              <button onClick={() => downloadBlob(out, 'inserted.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
