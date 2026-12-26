import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';
import { runImageWorker } from '../../utils/runImageWorker';

export default function ImageEdgeDetect() {
  const [file, setFile] = useState<File | null>(null);
  const [threshold, setThreshold] = useState(100);
  const [out, setOut] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);

  const apply = async () => {
    if (!file) return;
    setBusy(true);
    try {
      const img = await loadImage(file);
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      const src = ctx.getImageData(0, 0, c.width, c.height);
      const result = await runImageWorker({ type: 'edge', width: c.width, height: c.height, data: src.data.buffer as ArrayBuffer, threshold });
      ctx.putImageData(result, 0, 0);
      setOut(await canvasToBlob(c, 'image/png'));
    } finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image for edge detection" />}
      {file && (
        <>
          <label className="block">
            <span className="text-sm font-medium">Threshold: {threshold}</span>
            <input type="range" min={20} max={400} value={threshold} onChange={e => setThreshold(+e.target.value)} className="mt-1 w-full" />
          </label>
          <div className="flex gap-2">
            <button onClick={apply} disabled={busy} className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">{busy ? 'Processing...' : 'Detect edges'}</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Edge map ready</span>
              <button onClick={() => downloadBlob(out, `edges-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
