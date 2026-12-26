import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob, formatBytes } from '../../utils/file';

export default function PdfPageExtractor() {
  const [file, setFile] = useState<File | null>(null);
  const [pagesStr, setPagesStr] = useState('1,3');
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const extract = async () => {
    if (!file) return;
    setErr(null); setOut(null);
    try {
      const { PDFDocument } = await import('pdf-lib');
      const src = await PDFDocument.load(await file.arrayBuffer());
      const total = src.getPageCount();
      const indices = pagesStr.split(',').map(s => parseInt(s.trim()) - 1).filter(i => i >= 0 && i < total);
      if (indices.length === 0) throw new Error('No valid pages selected');
      const doc = await PDFDocument.create();
      const pages = await doc.copyPages(src, indices);
      pages.forEach(p => doc.addPage(p));
      const bytes = await doc.save();
      setOut(new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' }));
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="application/pdf" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop a PDF" />}
      {file && (
        <>
          <div className="text-sm"><span className="font-medium">{file.name}</span> — {formatBytes(file.size)}</div>
          <label className="block">
            <span className="text-sm font-medium">Pages to extract (comma-separated)</span>
            <input value={pagesStr} onChange={e => setPagesStr(e.target.value)}
              className="mt-1 w-48 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
          <div className="flex gap-2">
            <button onClick={extract} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Extract pages</button>
            <button onClick={() => { setFile(null); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Done — {formatBytes(out.size)}</span>
              <button onClick={() => downloadBlob(out, 'pages.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
