import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FileDropzone from '../../components/FileDropzone';
import { useToast } from '../../components/Toast';
import { usePersistedState } from '../../hooks/usePersistedState';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob, formatBytes } from '../../utils/file';

async function supportsAvif(): Promise<boolean> {
  const c = document.createElement('canvas');
  c.width = 1; c.height = 1;
  return new Promise(resolve => {
    try {
      c.toBlob(b => resolve(b?.type === 'image/avif'), 'image/avif', 0.8);
    } catch { resolve(false); }
  });
}

export default function ImageToAvif() {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = usePersistedState('image-to-avif', 'quality', 0.6);
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const toast = useToast();

  useEffect(() => { supportsAvif().then(setSupported); }, []);

  const convert = async () => {
    if (!file) return;
    setErr(null); setOut(null);
    try {
      const img = await loadImage(file);
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      c.getContext('2d')!.drawImage(img, 0, 0);
      const blob = await canvasToBlob(c, 'image/avif', quality);
      if (blob.type !== 'image/avif') {
        throw new Error('This browser cannot encode AVIF. Try Chrome/Edge 85+ or Firefox 93+.');
      }
      setOut(blob);
    } catch (e) { setErr((e as Error).message); }
  };

  if (supported === false) {
    return (
      <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-200 text-sm space-y-2">
        <p>Your browser cannot encode AVIF files via the canvas API. AVIF export is available in Chrome/Edge 85+ and Firefox 93+.</p>
        <Link to="/tools/image-format-converter" className="inline-block underline font-medium">
          Use Image Format Converter to export WebP instead →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image to convert to AVIF" />}
      {file && (
        <>
          <div className="text-sm"><span className="font-medium">{file.name}</span> — {formatBytes(file.size)}</div>
          <label className="block">
            <span className="text-sm font-medium">Quality: {Math.round(quality * 100)}%</span>
            <input type="range" min={0.2} max={1} step={0.05} value={quality} onChange={e => setQuality(+e.target.value)} className="mt-1 w-full" />
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Convert to AVIF</button>
            <button type="button" onClick={() => { setFile(null); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p role="alert" className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">AVIF — {formatBytes(out.size)}</span>
              <button type="button" onClick={() => {
                downloadBlob(out, 'converted.avif');
                toast('AVIF downloaded');
              }} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
      <p className="text-xs text-slate-500">AVIF encoding depends on your browser; if unavailable, WebP is supported everywhere via the Image Format Converter.</p>
    </div>
  );
}
