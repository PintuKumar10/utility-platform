import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob, formatBytes } from '../../utils/file';

export default function PdfPageRotator() {
  const [file, setFile] = useState<File | null>(null);
  const [angle, setAngle] = useState(90);
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const rotate = async () => {
    if (!file) return;
    setErr(null); setOut(null);
    try {
      const { PDFDocument, degrees } = await import('pdf-lib');
      const pdf = await PDFDocument.load(await file.arrayBuffer());
      pdf.getPages().forEach(p => {
        const current = p.getRotation().angle;
        p.setRotation(degrees((current + angle) % 360));
      });
      const bytes = await pdf.save();
      setOut(new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' }));
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="application/pdf" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop a PDF" />}
      {file && (
        <>
          <div className="text-sm"><span className="font-medium">{file.name}</span> — {formatBytes(file.size)}</div>
          <div className="flex gap-2">
            {[90, 180, 270].map(a => (
              <button key={a} onClick={() => setAngle(a)}
                className={`px-3 py-2 rounded-lg ${angle === a ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
                {a}°
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={rotate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Rotate all pages</button>
            <button onClick={() => { setFile(null); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Rotated — {formatBytes(out.size)}</span>
              <button onClick={() => downloadBlob(out, 'rotated.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
