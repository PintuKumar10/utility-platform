import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob, formatBytes } from '../../utils/file';

export default function PdfSignature() {
  const [sigFile, setSigFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pageMode, setPageMode] = useState<'last' | 'all'>('last');
  const [sizePct, setSizePct] = useState(20);
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const sign = async () => {
    if (!sigFile || !pdfFile) return;
    setErr(null); setOut(null);
    try {
      const { PDFDocument } = await import('pdf-lib');
      const pdf = await PDFDocument.load(await pdfFile.arrayBuffer());
      const sigBytes = await sigFile.arrayBuffer();
      const img = sigFile.type === 'image/png'
        ? await pdf.embedPng(sigBytes)
        : await pdf.embedJpg(sigBytes);
      const pages = pdf.getPages();
      const targetPages = pageMode === 'all' ? pages : [pages[pages.length - 1]];
      for (const page of targetPages) {
        const { width, height } = page.getSize();
        const sigWidth = (width * sizePct) / 100;
        const sigHeight = (img.height / img.width) * sigWidth;
        page.drawImage(img, {
          x: width - sigWidth - 40,
          y: 40,
          width: sigWidth,
          height: sigHeight,
        });
      }
      const bytes = await pdf.save();
      setOut(new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' }));
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <div className="text-sm font-medium mb-2">Signature image</div>
          {!sigFile
            ? <FileDropzone accept="image/png,image/jpeg" onFiles={fs => { setSigFile(fs[0]); setOut(null); }} label="Drop PNG/JPG signature" />
            : <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm flex justify-between items-center">
                <span>{sigFile.name}</span>
                <button onClick={() => setSigFile(null)} className="text-xs text-red-600">Change</button>
              </div>
          }
        </div>
        <div>
          <div className="text-sm font-medium mb-2">PDF document</div>
          {!pdfFile
            ? <FileDropzone accept="application/pdf" onFiles={fs => { setPdfFile(fs[0]); setOut(null); }} label="Drop PDF" />
            : <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm flex justify-between items-center">
                <span>{pdfFile.name}</span>
                <button onClick={() => setPdfFile(null)} className="text-xs text-red-600">Change</button>
              </div>
          }
        </div>
      </div>
      {sigFile && pdfFile && (
        <>
          <label className="block">
            <span className="text-sm font-medium">Place signature on</span>
            <select value={pageMode} onChange={e => setPageMode(e.target.value as any)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              <option value="last">Last page only</option>
              <option value="all">All pages</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium">Signature width: {sizePct}% of page</span>
            <input type="range" min={5} max={50} value={sizePct} onChange={e => setSizePct(+e.target.value)} className="mt-1 w-full" />
          </label>
          <div className="flex gap-2">
            <button onClick={sign} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Add signature</button>
            <button onClick={() => { setSigFile(null); setPdfFile(null); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Signed PDF — {formatBytes(out.size)}</span>
              <button onClick={() => downloadBlob(out, 'signed.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
