import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImageBrightnessContrast() {
  const [file, setFile] = useState<File | null>(null);
  const [brightness, setBrightness] = useState(0);
  const [contrast, setContrast] = useState(0);
  const [out, setOut] = useState<Blob | null>(null);

  const apply = async () => {
    if (!file) return;
    const img = await loadImage(file);
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d')!;
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, c.width, c.height);
    const b = brightness / 100;         // -1..1
    const ct = (contrast / 100) + 1;    // 0..2
    for (let i = 0; i < data.data.length; i += 4) {
      for (let j = 0; j < 3; j++) {
        let v = data.data[i + j] / 255;
        v = (v - 0.5) * ct + 0.5 + b;
        data.data[i + j] = Math.max(0, Math.min(255, Math.round(v * 255)));
      }
    }
    ctx.putImageData(data, 0, 0);
    setOut(await canvasToBlob(c, 'image/png'));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image" />}
      {file && (
        <>
          <div className="text-sm font-medium">{file.name}</div>
          <label className="block">
            <span className="text-sm font-medium">Brightness: {brightness}</span>
            <input type="range" min={-100} max={100} value={brightness} onChange={e => setBrightness(+e.target.value)} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Contrast: {contrast}</span>
            <input type="range" min={-100} max={100} value={contrast} onChange={e => setContrast(+e.target.value)} className="mt-1 w-full" />
          </label>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Apply</button>
            <button onClick={() => { setFile(null); setOut(null); setBrightness(0); setContrast(0); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Done</span>
              <button onClick={() => downloadBlob(out, `adjusted-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
