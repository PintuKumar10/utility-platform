import { useEffect, useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

const RAMP = ' .:-=+*#%@';

export default function ImageToAscii() {
  const [file, setFile] = useState<File | null>(null);
  const [art, setArt] = useState('');
  const [width, setWidth] = useState(80);
  const [invert, setInvert] = useState(false);

  useEffect(() => {
    if (!file) return;
    let cancelled = false;
    (async () => {
      const img = await loadImage(file);
      const w = width;
      const h = Math.round((img.height / img.width) * w * 0.5);
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0, w, h);
      const data = ctx.getImageData(0, 0, w, h).data;
      let out = '';
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
          const v = invert ? 1 - lum : lum;
          out += RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))];
        }
        out += '\n';
      }
      if (!cancelled) setArt(out);
    })();
    return () => { cancelled = true; };
  }, [file, width, invert]);

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => setFile(fs[0])} label="Drop an image to convert" />}
      {file && (
        <>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Width: {width} chars</span>
              <input type="range" min={40} max={200} value={width} onChange={e => setWidth(+e.target.value)} className="mt-1 w-full" />
            </label>
            <label className="flex items-center gap-2 text-sm mt-6">
              <input type="checkbox" checked={invert} onChange={e => setInvert(e.target.checked)} /> Invert (for light backgrounds)
            </label>
          </div>
          <pre className="p-4 rounded-lg bg-black text-emerald-400 font-mono text-[10px] leading-tight overflow-auto max-h-[500px] whitespace-pre">{art}</pre>
          <div className="flex gap-2">
            <button onClick={() => downloadBlob(new Blob([art], { type: 'text/plain' }), 'ascii.txt')}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download .txt</button>
            <button onClick={() => { setFile(null); setArt(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
        </>
      )}
    </div>
  );
}
