import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';

export default function ImageToBase64() {
  const [dataUrl, setDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const convert = (files: File[]) => {
    const f = files[0];
    const r = new FileReader();
    r.onload = () => { setDataUrl(r.result as string); setCopied(false); };
    r.readAsDataURL(f);
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(dataUrl); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };

  return (
    <div className="space-y-4">
      <FileDropzone accept="image/*" onFiles={convert} label="Drop an image to encode" />
      {dataUrl && (
        <>
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Data URL ({dataUrl.length.toLocaleString()} chars)</div>
            <button onClick={copy} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm">
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <textarea readOnly value={dataUrl}
            className="w-full h-40 p-3 font-mono text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
          <img src={dataUrl} alt="preview" className="max-h-48 rounded-lg border border-slate-200 dark:border-slate-700" />
          <button onClick={() => setDataUrl('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
        </>
      )}
    </div>
  );
}
