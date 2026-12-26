import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob, formatBytes } from '../../utils/file';
import { runPdfSplitWorker } from '../../utils/runPdfSplitWorker';

export default function PdfSplitter() {
  const [file, setFile] = useState<File | null>(null);
  const [range, setRange] = useState('1-2');
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const split = async () => {
    if (!file || busy) return;
    setErr(null); setOut(null); setBusy(true);
    try {
      const bytes = await file.arrayBuffer();
      const [s, e] = range.split('-');
      const start = Math.max(1, parseInt(s) || 1);
      const end = parseInt(e) || Number.MAX_SAFE_INTEGER;
      const res = await runPdfSplitWorker(bytes, start, end);
      setOut(new Blob([res.bytes], { type: 'application/pdf' }));
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="application/pdf" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop a PDF" />}
      {file && (
        <>
          <div className="text-sm"><span className="font-medium">{file.name}</span> — {formatBytes(file.size)}</div>
          <label className="block">
            <span className="text-sm font-medium">Page range (e.g. 2-5)</span>
            <input value={range} onChange={e => setRange(e.target.value)}
              className="mt-1 w-40 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
          <div className="flex gap-2">
            <button onClick={split} disabled={busy} className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
              {busy ? 'Extracting…' : 'Extract range'}
            </button>
            <button onClick={() => { setFile(null); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Done — {formatBytes(out.size)}</span>
              <button onClick={() => downloadBlob(out, 'split.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
