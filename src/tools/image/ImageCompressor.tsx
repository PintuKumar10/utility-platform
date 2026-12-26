import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { useToast } from '../../components/Toast';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob, formatBytes } from '../../utils/file';

export default function ImageCompressor() {
  const toast = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(0.8);
  const [format, setFormat] = useState<'image/jpeg' | 'image/webp'>('image/jpeg');
  const [out, setOut] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const compress = async () => {
    if (!file) return;
    setBusy(true); setErr(null);
    try {
      const img = await loadImage(file);
      const canvas = document.createElement('canvas');
      canvas.width = img.width; canvas.height = img.height;
      canvas.getContext('2d')!.drawImage(img, 0, 0);
      const blob = await canvasToBlob(canvas, format, quality);
      setOut(blob);
      const saved = file ? Math.max(0, Math.round((1 - blob.size / file.size) * 100)) : 0;
      toast(saved > 0 ? `Compressed: ${saved}% smaller` : 'Compression complete');
    } catch (e) { const msg = (e as Error).message; setErr(msg); toast(msg, 'err'); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image to compress" />}
      {file && (
        <>
          <div className="text-sm"><span className="font-medium">{file.name}</span> — {formatBytes(file.size)}</div>
          <label className="block">
            <span className="text-sm font-medium">Quality: {Math.round(quality * 100)}%</span>
            <input type="range" min={0.1} max={1} step={0.05} value={quality}
              onChange={e => setQuality(+e.target.value)} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Output format</span>
            <select value={format} onChange={e => setFormat(e.target.value as any)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              <option value="image/jpeg">JPEG</option>
              <option value="image/webp">WebP</option>
            </select>
          </label>
          <div className="flex gap-2">
            <button onClick={compress} disabled={busy}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50">
              {busy ? 'Compressing...' : 'Compress'}
            </button>
            <button onClick={() => { setFile(null); setOut(null); }}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex items-center justify-between" role="status" aria-live="polite">
              <span className="text-sm">
                {formatBytes(out.size)} (saved {Math.max(0, Math.round((1 - out.size / file.size) * 100))}%)
              </span>
              <button onClick={() => downloadBlob(out, `compressed-${file.name}`)}
                className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
