import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImageBorder() {
  const [file, setFile] = useState<File | null>(null);
  const [width, setWidth] = useState(20);
  const [color, setColor] = useState('#000000');
  const [out, setOut] = useState<Blob | null>(null);

  const apply = async () => {
    if (!file) return;
    const img = await loadImage(file);
    const c = document.createElement('canvas');
    c.width = img.width + width * 2;
    c.height = img.height + width * 2;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, width, width);
    setOut(await canvasToBlob(c, 'image/png'));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image" />}
      {file && (
        <>
          <label className="block">
            <span className="text-sm font-medium">Border width: {width}px</span>
            <input type="range" min={0} max={200} value={width}
              onChange={e => setWidth(+e.target.value)} className="mt-1 w-full" />
          </label>
          <label className="flex items-center gap-2 text-sm">
            Border color
            <input type="color" value={color} onChange={e => setColor(e.target.value)}
              className="h-8 w-16 rounded border border-slate-300 dark:border-slate-700" />
          </label>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Add border</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Border applied</span>
              <button onClick={() => downloadBlob(out, `bordered-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
