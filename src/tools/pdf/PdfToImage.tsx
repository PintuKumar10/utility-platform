import { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import FileDropzone from '../../components/FileDropzone';
import { canvasToBlob } from '../../utils/image';
import { downloadBlob, formatBytes } from '../../utils/file';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

export default function PdfToImage() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [page, setPage] = useState(1);
  const [scale, setScale] = useState(2);
  const [format, setFormat] = useState<'image/png' | 'image/jpeg'>('image/png');
  const [out, setOut] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const load = async (files: File[]) => {
    const f = files[0];
    setFile(f); setOut(null); setErr(null);
    try {
      const pdf = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise;
      setPageCount(pdf.numPages);
      setPage(1);
    } catch (e) { setErr((e as Error).message); }
  };

  const render = async () => {
    if (!file) return;
    setBusy(true); setErr(null); setOut(null);
    try {
      const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
      const p = await pdf.getPage(page);
      const viewport = p.getViewport({ scale });
      const c = document.createElement('canvas');
      c.width = Math.ceil(viewport.width);
      c.height = Math.ceil(viewport.height);
      await p.render({ canvasContext: c.getContext('2d')!, viewport, canvas: c } as any).promise;
      setOut(await canvasToBlob(c, format, 0.92));
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="application/pdf" onFiles={load} label="Drop a PDF to render pages" />}
      {file && pageCount > 0 && (
        <>
          <div className="text-sm"><span className="font-medium">{file.name}</span> — {pageCount} page{pageCount !== 1 ? 's' : ''}</div>
          <div className="grid sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Page (1–{pageCount})</span>
              <input type="number" min={1} max={pageCount} value={page} onChange={e => setPage(Math.max(1, Math.min(pageCount, +e.target.value || 1)))}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Scale: {scale}×</span>
              <input type="range" min={0.5} max={4} step={0.5} value={scale} onChange={e => setScale(+e.target.value)} className="mt-1 w-full" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Format</span>
              <select value={format} onChange={e => setFormat(e.target.value as any)}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPEG</option>
              </select>
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={render} disabled={busy} className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
              {busy ? 'Rendering...' : 'Render page'}
            </button>
            <button onClick={() => { setFile(null); setPageCount(0); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Page {page} — {formatBytes(out.size)}</span>
              <button onClick={() => downloadBlob(out, `page-${page}.${format === 'image/png' ? 'png' : 'jpg'}`)}
                className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
