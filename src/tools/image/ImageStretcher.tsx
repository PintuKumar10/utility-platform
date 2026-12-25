import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImageStretcher() {
  const [file, setFile] = useState<File | null>(null);
  const [w, setW] = useState(800);
  const [h, setH] = useState(600);
  const [out, setOut] = useState<Blob | null>(null);

  const stretch = async () => {
    if (!file) return;
    const img = await loadImage(file);
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d')!.drawImage(img, 0, 0, w, h);
    setOut(await canvasToBlob(c, 'image/png'));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image to stretch" />}
      {file && (
        <>
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Target width</span>
              <input type="number" value={w} min={1} onChange={e => setW(+e.target.value || 1)}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Target height</span>
              <input type="number" value={h} min={1} onChange={e => setH(+e.target.value || 1)}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={stretch} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Stretch</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Stretched to {w}×{h}</span>
              <button onClick={() => downloadBlob(out, `stretched-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
