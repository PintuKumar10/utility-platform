import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImageSplitter() {
  const [file, setFile] = useState<File | null>(null);
  const [cols, setCols] = useState(2);
  const [rows, setRows] = useState(2);
  const [parts, setParts] = useState<{ blob: Blob; name: string }[]>([]);

  const split = async () => {
    if (!file) return;
    const img = await loadImage(file);
    const cw = Math.floor(img.width / cols);
    const ch = Math.floor(img.height / rows);
    const results: { blob: Blob; name: string }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cnv = document.createElement('canvas');
        cnv.width = cw; cnv.height = ch;
        cnv.getContext('2d')!.drawImage(img, c * cw, r * ch, cw, ch, 0, 0, cw, ch);
        const blob = await canvasToBlob(cnv, 'image/png');
        results.push({ blob, name: `part-${r + 1}-${c + 1}.png` });
      }
    }
    setParts(results);
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setParts([]); }} label="Drop an image to split" />}
      {file && (
        <>
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Columns: {cols}</span>
              <input type="range" min={1} max={10} value={cols} onChange={e => setCols(+e.target.value)} className="mt-1 w-full" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Rows: {rows}</span>
              <input type="range" min={1} max={10} value={rows} onChange={e => setRows(+e.target.value)} className="mt-1 w-full" />
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={split} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Split ({cols * rows} parts)</button>
            <button onClick={() => { setFile(null); setParts([]); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {parts.length > 0 && (
            <div className="grid sm:grid-cols-2 gap-2">
              {parts.map(p => (
                <div key={p.name} className="flex items-center justify-between p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm">
                  <span>{p.name}</span>
                  <button onClick={() => downloadBlob(p.blob, p.name)} className="px-2 py-1 bg-emerald-600 text-white rounded text-xs">Download</button>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
