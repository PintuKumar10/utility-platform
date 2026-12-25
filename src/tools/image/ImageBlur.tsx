import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImageBlur() {
  const [file, setFile] = useState<File | null>(null);
  const [radius, setRadius] = useState(5);
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const apply = async () => {
    if (!file) return;
    setErr(null);
    try {
      const img = await loadImage(file);
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d')!;
      if ('filter' in ctx) {
        ctx.filter = `blur(${radius}px)`;
        ctx.drawImage(img, 0, 0);
        ctx.filter = 'none';
      } else {
        throw new Error('CSS filter not supported on canvas in this browser');
      }
      setOut(await canvasToBlob(c, 'image/png'));
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image to blur" />}
      {file && (
        <>
          <label className="block">
            <span className="text-sm font-medium">Blur radius: {radius}px</span>
            <input type="range" min={1} max={40} value={radius} onChange={e => setRadius(+e.target.value)} className="mt-1 w-full" />
          </label>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Blur</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Done</span>
              <button onClick={() => downloadBlob(out, `blur-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
