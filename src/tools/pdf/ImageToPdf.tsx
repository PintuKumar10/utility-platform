import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage } from '../../utils/image';
import { downloadBlob, formatBytes } from '../../utils/file';

export default function ImageToPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [out, setOut] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const convert = async () => {
    if (files.length === 0) return;
    setBusy(true); setErr(null); setOut(null);
    try {
      const { PDFDocument } = await import('pdf-lib');
      const pdf = await PDFDocument.create();
      for (const f of files) {
        const img = await loadImage(f);
        const canvas = document.createElement('canvas');
        canvas.width = img.width; canvas.height = img.height;
        canvas.getContext('2d')!.drawImage(img, 0, 0);
        const blob = await new Promise<Blob>(r => canvas.toBlob(b => r(b!), 'image/jpeg', 0.9));
        const bytes = await blob.arrayBuffer();
        const embedded = await pdf.embedJpg(bytes);
        const page = pdf.addPage([img.width, img.height]);
        page.drawImage(embedded, { x: 0, y: 0, width: img.width, height: img.height });
      }
      const bytes = await pdf.save();
      setOut(new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' }));
    } catch (e) { setErr(`Failed: ${(e as Error).message}`); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      <FileDropzone accept="image/*" multiple onFiles={fs => setFiles(prev => [...prev, ...fs])} label="Drop images to build a PDF" />
      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((f, i) => (
            <li key={i} className="flex items-center justify-between p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm">
              <span>{i + 1}. {f.name}</span>
              <button onClick={() => setFiles(files.filter((_, idx) => idx !== i))} className="text-red-600 text-xs">Remove</button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <button onClick={convert} disabled={busy || files.length === 0}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
          {busy ? 'Building PDF...' : 'Create PDF'}
        </button>
        <button onClick={() => { setFiles([]); setOut(null); setErr(null); }}
          className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {out && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex items-center justify-between">
          <span className="text-sm">PDF ready — {formatBytes(out.size)}</span>
          <button onClick={() => downloadBlob(out, 'images.pdf')}
            className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
        </div>
      )}
    </div>
  );
}
