import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob } from '../../utils/file';

export default function PdfInsertText() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('DRAFT');
  const [size, setSize] = useState(36);
  const [pos, setPos] = useState<'top' | 'bottom' | 'center'>('top');
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const apply = async () => {
    if (!file) return;
    setErr(null); setOut(null);
    try {
      const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
      const pdf = await PDFDocument.load(await file.arrayBuffer());
      const font = await pdf.embedFont(StandardFonts.HelveticaBold);
      for (const page of pdf.getPages()) {
        const { width, height } = page.getSize();
        const tw = font.widthOfTextAtSize(text, size);
        const x = (width - tw) / 2;
        let y = height - 60;
        if (pos === 'bottom') y = 40;
        if (pos === 'center') y = height / 2;
        page.drawText(text, { x, y, size, font, color: rgb(0.4, 0.4, 0.4) });
      }
      const bytes = await pdf.save();
      setOut(new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' }));
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="application/pdf" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop a PDF to add text to" />}
      {file && (
        <>
          <div className="text-sm font-medium">{file.name}</div>
          <label className="block">
            <span className="text-sm font-medium">Text to add</span>
            <input value={text} onChange={e => setText(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Font size: {size}pt</span>
              <input type="range" min={8} max={120} value={size} onChange={e => setSize(+e.target.value)} className="mt-1 w-full" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Position</span>
              <select value={pos} onChange={e => setPos(e.target.value as any)}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                <option value="top">Top center</option>
                <option value="center">Center</option>
                <option value="bottom">Bottom center</option>
              </select>
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Insert text</button>
            <button onClick={() => { setFile(null); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">PDF updated</span>
              <button onClick={() => downloadBlob(out, 'with-text.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
