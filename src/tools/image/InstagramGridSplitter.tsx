import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function InstagramGridSplitter() {
  const [file, setFile] = useState<File | null>(null);
  const [parts, setParts] = useState<{ blob: Blob; name: string }[]>([]);

  const split = async (f: File) => {
    setFile(f); setParts([]);
    const img = await loadImage(f);
    // Split into 3×3 grid. Each cell is 1080×1080 output
    const cellW = Math.floor(img.width / 3);
    const cellH = Math.floor(img.height / 3);
    const results: { blob: Blob; name: string }[] = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const cnv = document.createElement('canvas');
        cnv.width = 1080; cnv.height = 1080;
        const ctx = cnv.getContext('2d')!;
        ctx.drawImage(img, c * cellW, r * cellH, cellW, cellH, 0, 0, 1080, 1080);
        results.push({
          blob: await canvasToBlob(cnv, 'image/jpeg', 0.9),
          name: `grid-${r + 1}-${c + 1}.jpg`,
        });
      }
    }
    setParts(results);
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => split(fs[0])} label="Drop an image to split into a 3×3 Instagram grid" />}
      {file && parts.length > 0 && (
        <>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            9 tiles at 1080×1080 — post in order: 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9
          </div>
          <div className="grid grid-cols-3 gap-2">
            {parts.map((p, i) => (
              <div key={i} className="relative">
                <img src={URL.createObjectURL(p.blob)} alt={p.name} className="w-full rounded" />
                <span className="absolute top-1 left-1 bg-black/70 text-white text-xs px-1.5 rounded">{i + 1}</span>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            {parts.map(p => (
              <div key={p.name} className="flex items-center justify-between p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm">
                <span>{p.name}</span>
                <button onClick={() => downloadBlob(p.blob, p.name)} className="px-2 py-1 bg-emerald-600 text-white rounded text-xs">Download</button>
              </div>
            ))}
          </div>
          <button onClick={() => { setFile(null); setParts([]); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
        </>
      )}
    </div>
  );
}
