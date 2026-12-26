import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob } from '../../utils/file';

export default function PdfPageDelete() {
  const [file, setFile] = useState<File | null>(null);
  const [count, setCount] = useState(0);
  const [remove, setRemove] = useState<Set<number>>(new Set());
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const load = async (fs: File[]) => {
    const f = fs[0]; setFile(f); setOut(null); setErr(null); setRemove(new Set());
    try {
      const { PDFDocument } = await import('pdf-lib');
      const pdf = await PDFDocument.load(await f.arrayBuffer());
      setCount(pdf.getPageCount());
    } catch (e) { setErr((e as Error).message); }
  };

  const toggle = (n: number) => {
    const next = new Set(remove);
    if (next.has(n)) next.delete(n); else next.add(n);
    setRemove(next);
  };

  const apply = async () => {
    if (!file) return;
    try {
      const { PDFDocument } = await import('pdf-lib');
      const src = await PDFDocument.load(await file.arrayBuffer());
      const keep = [];
      for (let i = 0; i < src.getPageCount(); i++) if (!remove.has(i + 1)) keep.push(i);
      if (keep.length === 0) throw new Error('Cannot delete all pages');
      const doc = await PDFDocument.create();
      const pages = await doc.copyPages(src, keep);
      pages.forEach(p => doc.addPage(p));
      const bytes = await doc.save();
      setOut(new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' }));
      setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="application/pdf" onFiles={load} label="Drop a PDF to delete pages from" />}
      {file && count > 0 && (
        <>
          <div className="text-sm font-medium">{file.name} — select pages to delete</div>
          <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
            {Array.from({ length: count }, (_, i) => i + 1).map(n => (
              <button key={n} onClick={() => toggle(n)}
                className={`p-2 text-sm rounded-lg border ${remove.has(n) ? 'bg-red-500 text-white border-red-500' : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'}`}>
                {n}
              </button>
            ))}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            {remove.size} page{remove.size !== 1 ? 's' : ''} marked for deletion
          </div>
          <div className="flex gap-2">
            <button onClick={apply} disabled={remove.size === 0} className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
              Delete pages
            </button>
            <button onClick={() => { setFile(null); setCount(0); setRemove(new Set()); setOut(null); setErr(null); }}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Rebuilt PDF ready</span>
              <button onClick={() => downloadBlob(out, 'cleaned.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
