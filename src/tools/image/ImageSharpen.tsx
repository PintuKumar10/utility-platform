import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImageSharpen() {
  const [file, setFile] = useState<File | null>(null);
  const [amount, setAmount] = useState(1);
  const [out, setOut] = useState<Blob | null>(null);

  const apply = async () => {
    if (!file) return;
    const img = await loadImage(file);
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d')!;
    ctx.drawImage(img, 0, 0);
    const src = ctx.getImageData(0, 0, c.width, c.height);
    const dst = ctx.createImageData(c.width, c.height);
    const w = c.width, h = c.height;
    // Sharpening kernel: center = 1 + 4*amount, neighbors = -amount
    const a = amount;
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        for (let ch = 0; ch < 3; ch++) {
          const idx = (y * w + x) * 4 + ch;
          const up = ((y - 1) * w + x) * 4 + ch;
          const dn = ((y + 1) * w + x) * 4 + ch;
          const lt = (y * w + x - 1) * 4 + ch;
          const rt = (y * w + x + 1) * 4 + ch;
          const v = src.data[idx] * (1 + 4 * a)
            - src.data[up] * a - src.data[dn] * a
            - src.data[lt] * a - src.data[rt] * a;
          dst.data[idx] = Math.max(0, Math.min(255, v));
        }
        dst.data[(y * w + x) * 4 + 3] = src.data[(y * w + x) * 4 + 3];
      }
    }
    ctx.putImageData(dst, 0, 0);
    setOut(await canvasToBlob(c, 'image/png'));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image to sharpen" />}
      {file && (
        <>
          <div className="text-sm font-medium">{file.name}</div>
          <label className="block">
            <span className="text-sm font-medium">Sharpening: {amount.toFixed(1)}</span>
            <input type="range" min={0.1} max={3} step={0.1} value={amount} onChange={e => setAmount(+e.target.value)} className="mt-1 w-full" />
          </label>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Sharpen</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Sharpened</span>
              <button onClick={() => downloadBlob(out, `sharpened-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
