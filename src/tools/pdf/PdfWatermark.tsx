import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob, formatBytes } from '../../utils/file';

export default function PdfWatermark() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('CONFIDENTIAL');
  const [opacity, setOpacity] = useState(0.3);
  const [size, setSize] = useState(48);
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const apply = async () => {
    if (!file) return;
    setErr(null); setOut(null);
    try {
      const { PDFDocument, StandardFonts, rgb, degrees } = await import('pdf-lib');
      const pdf = await PDFDocument.load(await file.arrayBuffer());
      const font = await pdf.embedFont(StandardFonts.HelveticaBold);
      for (const page of pdf.getPages()) {
        const { width, height } = page.getSize();
        page.drawText(text, {
          x: width / 2 - (text.length * size) / 4,
          y: height / 2,
          size,
          font,
          color: rgb(0.5, 0.5, 0.5),
          opacity,
          rotate: degrees(-45),
        });
      }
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
          <label className="block">
            <span className="text-sm font-medium">Watermark text</span>
            <input value={text} onChange={e => setText(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Opacity: {Math.round(opacity * 100)}%</span>
              <input type="range" min={0.05} max={1} step={0.05} value={opacity} onChange={e => setOpacity(+e.target.value)} className="mt-1 w-full" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Font size: {size}pt</span>
              <input type="range" min={12} max={120} value={size} onChange={e => setSize(+e.target.value)} className="mt-1 w-full" />
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Add watermark</button>
            <button onClick={() => { setFile(null); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Watermarked — {formatBytes(out.size)}</span>
              <button onClick={() => downloadBlob(out, 'watermarked.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
