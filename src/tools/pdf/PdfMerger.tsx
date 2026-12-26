import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob, formatBytes } from '../../utils/file';
import { useToast } from '../../components/Toast';
import { runPdfMergeWorker } from '../../utils/runPdfMergeWorker';

export default function PdfMerger() {
  const [files, setFiles] = useState<File[]>([]);
  const [out, setOut] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const toast = useToast();

  const merge = async () => {
    if (files.length < 2) { const msg = 'Select at least 2 PDF files.'; setErr(msg); toast(msg, 'err'); return; }
    setBusy(true); setErr(null); setOut(null); setProgress(null);
    try {
      const buffers = await Promise.all(files.map(f => f.arrayBuffer()));
      const bytes = await runPdfMergeWorker(buffers, (i, total) => setProgress(`Merging ${i}/${total}...`));
      setOut(new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' }));
      toast(`Merged ${files.length} PDFs`);
    } catch (e) { const msg = `Failed to merge: ${(e as Error).message}`; setErr(msg); toast(msg, 'err'); }
    finally { setBusy(false); setProgress(null); }
  };

  return (
    <div className="space-y-4">
      <FileDropzone accept="application/pdf" multiple onFiles={fs => setFiles(prev => [...prev, ...fs])} label="Drop PDF files to merge" />
      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((f, i) => (
            <li key={i} className="flex items-center justify-between p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm">
              <span>{i + 1}. {f.name} ({formatBytes(f.size)})</span>
              <button onClick={() => setFiles(files.filter((_, idx) => idx !== i))} className="text-red-600 text-xs">Remove</button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <button onClick={merge} disabled={busy || files.length < 2}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
          {busy ? (progress || 'Merging...') : 'Merge PDFs'}
        </button>
        <button onClick={() => { setFiles([]); setOut(null); setErr(null); }}
          className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {out && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex items-center justify-between" role="status" aria-live="polite">
          <span className="text-sm">Merged PDF ready — {formatBytes(out.size)}</span>
          <button onClick={() => downloadBlob(out, 'merged.pdf')}
            className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
        </div>
      )}
    </div>
  );
}
