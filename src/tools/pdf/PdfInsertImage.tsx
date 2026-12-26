import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob } from '../../utils/file';

export default function PdfInsertImage() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [imgFile, setImgFile] = useState<File | null>(null);
  const [position, setPosition] = useState('append');
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const apply = async () => {
    if (!pdfFile || !imgFile) return;
    setErr(null); setOut(null);
    try {
      const { PDFDocument } = await import('pdf-lib');
      const pdf = await PDFDocument.load(await pdfFile.arrayBuffer());
      const bytes = await imgFile.arrayBuffer();
      const img = imgFile.type === 'image/png'
        ? await pdf.embedPng(bytes)
        : await pdf.embedJpg(bytes);
      const page = pdf.addPage([img.width, img.height]);
      page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
      if (position === 'prepend') {
        const pages = pdf.getPages();
        const lastPage = pages[pages.length - 1];
        pdf.removePage(pages.length - 1);
        pdf.insertPage(0, lastPage);
      }
      const result = await pdf.save();
      setOut(new Blob([result as unknown as BlobPart], { type: 'application/pdf' }));
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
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
        <div>
          <div className="text-sm font-medium mb-2">Image to insert</div>
          {!imgFile
            ? <FileDropzone accept="image/png,image/jpeg" onFiles={fs => { setImgFile(fs[0]); setOut(null); }} label="Drop PNG/JPG" />
            : <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm flex justify-between items-center">
                <span>{imgFile.name}</span>
                <button onClick={() => setImgFile(null)} className="text-xs text-red-600">Change</button>
              </div>
          }
        </div>
      </div>
      {pdfFile && imgFile && (
        <>
          <label className="block">
            <span className="text-sm font-medium">Insert position</span>
            <select value={position} onChange={e => setPosition(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              <option value="append">Append as last page</option>
              <option value="prepend">Insert as first page</option>
            </select>
          </label>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Insert image</button>
            <button onClick={() => { setPdfFile(null); setImgFile(null); setOut(null); setErr(null); }}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">PDF updated</span>
              <button onClick={() => downloadBlob(out, 'with-image.pdf')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
