import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImagePixelator() {
  const [file, setFile] = useState<File | null>(null);
  const [blockSize, setBlockSize] = useState(10);
  const [out, setOut] = useState<Blob | null>(null);

  const apply = async () => {
    if (!file) return;
    const img = await loadImage(file);
    const small = document.createElement('canvas');
    small.width = Math.max(1, Math.floor(img.width / blockSize));
    small.height = Math.max(1, Math.floor(img.height / blockSize));
    small.getContext('2d')!.drawImage(img, 0, 0, small.width, small.height);
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d')!;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(small, 0, 0, c.width, c.height);
    setOut(await canvasToBlob(c, 'image/png'));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image to pixelate" />}
      {file && (
        <>
          <label className="block">
            <span className="text-sm font-medium">Block size: {blockSize}px</span>
            <input type="range" min={2} max={100} value={blockSize}
              onChange={e => setBlockSize(+e.target.value)} className="mt-1 w-full" />
          </label>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Pixelate</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Done</span>
              <button onClick={() => downloadBlob(out, `pixelated-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
