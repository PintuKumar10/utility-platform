import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

const SIZES = [16, 32, 48, 64, 128, 180, 192, 512];

export default function FaviconGenerator() {
  const [file, setFile] = useState<File | null>(null);
  const [results, setResults] = useState<{ size: number; blob: Blob }[]>([]);

  const generate = async (f: File) => {
    setFile(f); setResults([]);
    const img = await loadImage(f);
    const out: { size: number; blob: Blob }[] = [];
    for (const size of SIZES) {
      const c = document.createElement('canvas');
      c.width = size; c.height = size;
      c.getContext('2d')!.drawImage(img, 0, 0, size, size);
      out.push({ size, blob: await canvasToBlob(c, 'image/png') });
    }
    setResults(out);
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => generate(fs[0])} label="Drop an image to convert into favicons" />}
      {file && results.length > 0 && (
        <>
          <div className="text-sm"><span className="font-medium">{file.name}</span> — {results.length} sizes generated</div>
          <div className="grid sm:grid-cols-2 gap-2">
            {results.map(r => (
              <div key={r.size} className="flex items-center justify-between p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm">
                <span>favicon-{r.size}.png ({r.size}×{r.size})</span>
                <button onClick={() => downloadBlob(r.blob, `favicon-${r.size}.png`)} className="px-2 py-1 bg-emerald-600 text-white rounded text-xs">Download</button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => results.forEach(r => downloadBlob(r.blob, `favicon-${r.size}.png`))} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Download all</button>
            <button onClick={() => { setFile(null); setResults([]); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
        </>
      )}
    </div>
  );
}
