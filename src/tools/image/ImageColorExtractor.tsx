import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage } from '../../utils/image';

export default function ImageColorExtractor() {
  const [file, setFile] = useState<File | null>(null);
  const [colors, setColors] = useState<{ hex: string; count: number }[]>([]);

  const extract = async (f: File) => {
    setFile(f);
    const img = await loadImage(f);
    const scale = Math.min(1, 200 / Math.max(img.width, img.height));
    const c = document.createElement('canvas');
    c.width = Math.floor(img.width * scale);
    c.height = Math.floor(img.height * scale);
    const ctx = c.getContext('2d')!;
    ctx.drawImage(img, 0, 0, c.width, c.height);
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    const buckets: Record<string, number> = {};
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i] & 0xF0;
      const g = data[i + 1] & 0xF0;
      const b = data[i + 2] & 0xF0;
      const key = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
      buckets[key] = (buckets[key] || 0) + 1;
    }
    const top = Object.entries(buckets).sort((a, b) => b[1] - a[1]).slice(0, 12)
      .map(([hex, count]) => ({ hex, count }));
    setColors(top);
  };

  const copy = (hex: string) => { navigator.clipboard.writeText(hex).catch(() => {}); };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => extract(fs[0])} label="Drop an image to analyze" />}
      {file && colors.length > 0 && (
        <>
          <div className="text-sm">Top {colors.length} dominant colors — click to copy</div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {colors.map(c => (
              <button key={c.hex} onClick={() => copy(c.hex)}
                className="text-left rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                <div className="h-16" style={{ background: c.hex }} />
                <div className="p-2 text-xs font-mono">{c.hex}</div>
              </button>
            ))}
          </div>
          <button onClick={() => { setFile(null); setColors([]); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
        </>
      )}
    </div>
  );
}
