import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function CollageMaker() {
  const [files, setFiles] = useState<File[]>([]);
  const [cols, setCols] = useState(2);
  const [gap, setGap] = useState(8);
  const [bg, setBg] = useState('#ffffff');
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const make = async () => {
    if (files.length === 0) return;
    setErr(null);
    try {
      const imgs = await Promise.all(files.map(loadImage));
      const cellW = Math.max(...imgs.map(i => i.width));
      const cellH = Math.max(...imgs.map(i => i.height));
      const rows = Math.ceil(imgs.length / cols);
      const c = document.createElement('canvas');
      c.width = cols * cellW + (cols + 1) * gap;
      c.height = rows * cellH + (rows + 1) * gap;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, c.width, c.height);
      imgs.forEach((img, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        const x = gap + col * (cellW + gap);
        const y = gap + row * (cellH + gap);
        const scale = Math.min(cellW / img.width, cellH / img.height);
        const dw = img.width * scale, dh = img.height * scale;
        ctx.drawImage(img, x + (cellW - dw) / 2, y + (cellH - dh) / 2, dw, dh);
      });
      setOut(await canvasToBlob(c, 'image/png'));
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <FileDropzone accept="image/*" multiple onFiles={fs => setFiles(prev => [...prev, ...fs])} label="Drop images for the collage" />
      {files.length > 0 && (
        <>
          <ul className="grid sm:grid-cols-2 gap-2">
            {files.map((f, i) => (
              <li key={i} className="flex items-center justify-between p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm">
                <span>{i + 1}. {f.name}</span>
                <button onClick={() => setFiles(files.filter((_, x) => x !== i))} className="text-red-600 text-xs">Remove</button>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-3 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Columns: {cols}</span>
              <input type="range" min={1} max={6} value={cols} onChange={e => setCols(+e.target.value)} className="mt-1 w-full" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Gap: {gap}px</span>
              <input type="range" min={0} max={40} value={gap} onChange={e => setGap(+e.target.value)} className="mt-1 w-full" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Background</span>
              <input type="color" value={bg} onChange={e => setBg(e.target.value)} className="mt-1 h-10 w-full" />
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={make} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Create collage</button>
            <button onClick={() => { setFiles([]); setOut(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Collage ready</span>
              <button onClick={() => downloadBlob(out, 'collage.png')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
