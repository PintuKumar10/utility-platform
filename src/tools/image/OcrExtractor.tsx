import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob } from '../../utils/file';

const LANGS = [
  { code: 'eng', label: 'English' },
  { code: 'hin', label: 'Hindi' },
  { code: 'spa', label: 'Spanish' },
  { code: 'fra', label: 'French' },
  { code: 'deu', label: 'German' },
];

export default function OcrExtractor() {
  const [lang, setLang] = useState('eng');
  const [text, setText] = useState('');
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const extract = async (files: File[]) => {
    const f = files[0];
    setText(''); setErr(null); setBusy(true); setProgress(0);
    try {
      const { createWorker } = await import('tesseract.js');
      const worker = await createWorker(lang, 1, {
        logger: (m: any) => {
          if (m.status === 'recognizing text') setProgress(Math.round(m.progress * 100));
        },
      });
      const { data } = await worker.recognize(f);
      setText((data as any).text);
      await worker.terminate();
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-xs">
        <strong>First use:</strong> downloads a ~15MB language model for the selected language (cached afterwards by your browser). Subsequent runs are much faster. All recognition happens locally.
      </div>
      <label className="block">
        <span className="text-sm font-medium">Recognition language</span>
        <select value={lang} onChange={e => setLang(e.target.value)} disabled={busy}
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
          {LANGS.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
        </select>
      </label>
      {!text && !busy && <FileDropzone accept="image/*" onFiles={extract} label="Drop an image containing text" />}
      {busy && (
        <div>
          <div className="text-sm mb-2">Recognizing text... {progress}%</div>
          <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded overflow-hidden">
            <div className="h-full bg-blue-600 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {text && (
        <>
          <textarea value={text} onChange={e => setText(e.target.value)}
            className="w-full h-64 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          <div className="flex gap-2">
            <button onClick={() => downloadBlob(new Blob([text], { type: 'text/plain' }), 'ocr-output.txt')}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download .txt</button>
            <button onClick={() => { setText(''); setProgress(0); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
        </>
      )}
    </div>
  );
}
