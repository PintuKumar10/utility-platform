import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob, formatBytes } from '../../utils/file';

export default function PdfPageNumbering() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState('Page {n} of {total}');
  const [position, setPosition] = useState<'bottom-center' | 'bottom-right' | 'top-center'>('bottom-center');
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const apply = async () => {
    if (!file) return;
    setErr(null); setOut(null);
    try {
      const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
      const pdf = await PDFDocument.load(await file.arrayBuffer());
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      const pages = pdf.getPages();
      pages.forEach((page, i) => {
        const label = format.replace(/\{n\}/g, String(i + 1)).replace(/\{total\}/g, String(pages.length));
        const { width, height } = page.getSize();
        const tw = font.widthOfTextAtSize(label, 10);
        let x = (width - tw) / 2, y = 20;
        if (position === 'bottom-right') x = width - tw - 30;
        if (position === 'top-center') y = height - 30;
        page.drawText(label, { x, y, size: 10, font, color: rgb(0.3, 0.3, 0.3) });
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
          <label className="block">
            <span className="text-sm font-medium">Format (<code>{'{n}'}</code> = current, <code>{'{total}'}</code> = total)</span>
            <input value={format} onChange={e => setFormat(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Position</span>
            <select value={position} onChange={e => setPosition(e.target.value as any)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              <option value="bottom-center">Bottom center</option>
              <option value="bottom-right">Bottom right</option>
              <option value="top-center">Top center</option>
            </select>
          </label>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Number pages</button>
            <button onClick={() => { setFile(null); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Numbered — {formatBytes(out.size)}</span>
              <button onClick={() => downloadBlob(out, 'numbered.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
