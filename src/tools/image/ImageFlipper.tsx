import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImageFlipper() {
  const [file, setFile] = useState<File | null>(null);
  const [out, setOut] = useState<Blob | null>(null);

  const flip = async (h: boolean, v: boolean) => {
    if (!file) return;
    const img = await loadImage(file);
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d')!;
    ctx.translate(h ? c.width : 0, v ? c.height : 0);
    ctx.scale(h ? -1 : 1, v ? -1 : 1);
    ctx.drawImage(img, 0, 0);
    setOut(await canvasToBlob(c, 'image/png'));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => setFile(fs[0])} label="Drop an image to flip" />}
      {file && (
        <>
          <div className="text-sm font-medium">{file.name}</div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => flip(true, false)} className="px-3 py-2 bg-blue-600 text-white rounded-lg">Flip horizontal</button>
            <button onClick={() => flip(false, true)} className="px-3 py-2 bg-blue-600 text-white rounded-lg">Flip vertical</button>
            <button onClick={() => flip(true, true)} className="px-3 py-2 bg-blue-600 text-white rounded-lg">Flip both</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Done</span>
              <button onClick={() => downloadBlob(out, `flipped-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
