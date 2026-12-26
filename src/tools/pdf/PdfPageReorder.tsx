import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob } from '../../utils/file';

export default function PdfPageReorder() {
  const [file, setFile] = useState<File | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const load = async (fs: File[]) => {
    const f = fs[0];
    setFile(f); setOut(null); setErr(null);
    try {
      const { PDFDocument } = await import('pdf-lib');
      const pdf = await PDFDocument.load(await f.arrayBuffer());
      setOrder(Array.from({ length: pdf.getPageCount() }, (_, i) => i + 1));
    } catch (e) { setErr((e as Error).message); }
  };

  const move = (idx: number, dir: -1 | 1) => {
    const j = idx + dir;
    if (j < 0 || j >= order.length) return;
    const copy = [...order];
    [copy[idx], copy[j]] = [copy[j], copy[idx]];
    setOrder(copy);
  };

  const apply = async () => {
    if (!file) return;
    try {
      const { PDFDocument } = await import('pdf-lib');
      const src = await PDFDocument.load(await file.arrayBuffer());
      const doc = await PDFDocument.create();
      const pages = await doc.copyPages(src, order.map(n => n - 1));
      pages.forEach(p => doc.addPage(p));
      const bytes = await doc.save();
      setOut(new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' }));
      setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="application/pdf" onFiles={load} label="Drop a PDF to reorder" />}
      {file && order.length > 0 && (
        <>
          <div className="text-sm font-medium">{file.name} — {order.length} pages</div>
          <div className="space-y-1">
            {order.map((pageNum, i) => (
              <div key={i} className="flex items-center gap-2 p-2 border border-slate-200 dark:border-slate-700 rounded-lg">
                <span className="text-xs text-slate-500 w-8">#{i + 1}</span>
                <span className="flex-1 text-sm">Page {pageNum}</span>
                <button onClick={() => move(i, -1)} disabled={i === 0}
                  className="px-2 py-1 text-xs bg-slate-100 dark:bg-slate-700 rounded disabled:opacity-30">↑</button>
                <button onClick={() => move(i, 1)} disabled={i === order.length - 1}
                  className="px-2 py-1 text-xs bg-slate-100 dark:bg-slate-700 rounded disabled:opacity-30">↓</button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Rebuild PDF</button>
            <button onClick={() => { setFile(null); setOrder([]); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Reordered</span>
              <button onClick={() => downloadBlob(out, 'reordered.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
