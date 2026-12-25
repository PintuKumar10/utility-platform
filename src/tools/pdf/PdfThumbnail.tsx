import { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import FileDropzone from '../../components/FileDropzone';
import { canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

export default function PdfThumbnail() {
  const [pages, setPages] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  const load = async (files: File[]) => {
    const f = files[0];
    setPages([]); setErr(null); setBusy(true);
    try {
      const pdf = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise;
      setCount(pdf.numPages);
      const thumbs: string[] = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const p = await pdf.getPage(i);
        const viewport = p.getViewport({ scale: 0.5 });
        const c = document.createElement('canvas');
        c.width = Math.ceil(viewport.width);
        c.height = Math.ceil(viewport.height);
        await p.render({ canvasContext: c.getContext('2d')!, viewport, canvas: c } as any).promise;
        const blob = await canvasToBlob(c, 'image/png');
        thumbs.push(URL.createObjectURL(blob));
      }
      setPages(thumbs);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };

  const downloadOne = async (url: string, n: number) => {
    const blob = await fetch(url).then(r => r.blob());
    downloadBlob(blob, `page-${n}.png`);
  };

  return (
    <div className="space-y-4">
      {pages.length === 0 && !busy && <FileDropzone accept="application/pdf" onFiles={load} label="Drop a PDF to generate thumbnails" />}
      {busy && <p className="text-sm">Generating thumbnails...</p>}
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {pages.length > 0 && (
        <>
          <div className="text-sm text-slate-600 dark:text-slate-400">{count} page{count !== 1 ? 's' : ''} — click any thumbnail to download</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {pages.map((url, i) => (
              <button key={i} onClick={() => downloadOne(url, i + 1)}
                className="group relative rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-blue-500">
                <img src={url} alt={`Page ${i + 1}`} className="w-full" />
                <span className="absolute top-1 right-1 bg-black/70 text-white text-xs px-1.5 rounded">{i + 1}</span>
              </button>
            ))}
          </div>
          <button onClick={() => { pages.forEach(URL.revokeObjectURL); setPages([]); setCount(0); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
        </>
      )}
    </div>
  );
}
