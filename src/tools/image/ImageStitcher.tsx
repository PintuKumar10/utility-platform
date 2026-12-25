import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImageStitcher() {
  const [files, setFiles] = useState<File[]>([]);
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const stitch = async (direction: 'h' | 'v') => {
    if (files.length < 2) { setErr('Add at least 2 images.'); return; }
    setErr(null); setOut(null);
    try {
      const imgs = await Promise.all(files.map(loadImage));
      const c = document.createElement('canvas');
      if (direction === 'h') {
        c.width = imgs.reduce((s, i) => s + i.width, 0);
        c.height = Math.max(...imgs.map(i => i.height));
      } else {
        c.width = Math.max(...imgs.map(i => i.width));
        c.height = imgs.reduce((s, i) => s + i.height, 0);
      }
      const ctx = c.getContext('2d')!;
      let x = 0, y = 0;
      for (const img of imgs) {
        ctx.drawImage(img, x, y);
        if (direction === 'h') x += img.width; else y += img.height;
      }
      setOut(await canvasToBlob(c, 'image/png'));
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <FileDropzone accept="image/*" multiple onFiles={fs => setFiles(prev => [...prev, ...fs])} label="Drop images to stitch" />
      {files.length > 0 && (
        <>
          <ul className="space-y-1">
            {files.map((f, i) => (
              <li key={i} className="flex justify-between p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm">
                <span>{i + 1}. {f.name}</span>
                <button onClick={() => setFiles(files.filter((_, x) => x !== i))} className="text-red-600 text-xs">Remove</button>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => stitch('h')} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Stitch horizontally →</button>
            <button onClick={() => stitch('v')} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Stitch vertically ↓</button>
            <button onClick={() => { setFiles([]); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Stitched image ready</span>
              <button onClick={() => downloadBlob(out, 'stitched.png')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
