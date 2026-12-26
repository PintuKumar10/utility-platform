import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';
import { runImageWorker } from '../../utils/runImageWorker';

export default function ImageMedianFilter() {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<Blob | null>(null);

  const apply = async () => {
    if (!file) return;
    setBusy(true);
    try {
      const img = await loadImage(file);
      const maxDim = 1200;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.floor(img.width * scale);
      const h = Math.floor(img.height * scale);
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0, w, h);
      const src = ctx.getImageData(0, 0, w, h);
      const result = await runImageWorker({ type: 'median', width: w, height: h, data: src.data.buffer as ArrayBuffer });
      ctx.putImageData(result, 0, 0);
      setOut(await canvasToBlob(c, 'image/png'));
    } finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image to denoise" />}
      {file && (
        <>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            Applies a 3×3 median filter — effective for salt-and-pepper noise. Large images are downscaled to 1200px max for speed.
          </div>
          <div className="flex gap-2">
            <button onClick={apply} disabled={busy} className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
              {busy ? 'Processing...' : 'Apply median filter'}
            </button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Denoised</span>
              <button onClick={() => downloadBlob(out, `denoised-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
