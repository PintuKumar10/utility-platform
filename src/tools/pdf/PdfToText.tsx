import { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob } from '../../utils/file';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

export default function PdfToText() {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [pageInfo, setPageInfo] = useState('');

  const extract = async (files: File[]) => {
    const f = files[0];
    setText(''); setErr(null); setBusy(true); setPageInfo('');
    try {
      const pdf = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise;
      const parts: string[] = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items.map((it: any) => it.str).join(' ');
        parts.push(`--- Page ${i} ---\n${pageText.trim()}`);
      }
      setText(parts.join('\n\n'));
      setPageInfo(`${pdf.numPages} page${pdf.numPages !== 1 ? 's' : ''} extracted`);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      {!text && !busy && <FileDropzone accept="application/pdf" onFiles={extract} label="Drop a PDF to extract text from" />}
      {busy && <p className="text-sm">Extracting text...</p>}
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {text && (
        <>
          <div className="text-sm text-slate-600 dark:text-slate-400">{pageInfo}</div>
          <textarea readOnly value={text}
            className="w-full h-96 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
          <div className="flex gap-2">
            <button onClick={() => downloadBlob(new Blob([text], { type: 'text/plain' }), 'extracted.txt')}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download .txt</button>
            <button onClick={() => { setText(''); setPageInfo(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
        </>
      )}
    </div>
  );
}
