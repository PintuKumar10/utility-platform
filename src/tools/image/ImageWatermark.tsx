import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

type Pos = 'tl' | 'tr' | 'bl' | 'br' | 'c';

export default function ImageWatermark() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('© Your Name');
  const [sizePct, setSizePct] = useState(5);
  const [opacity, setOpacity] = useState(0.6);
  const [color, setColor] = useState('#ffffff');
  const [pos, setPos] = useState<Pos>('br');
  const [out, setOut] = useState<Blob | null>(null);

  const apply = async () => {
    if (!file) return;
    const img = await loadImage(file);
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d')!;
    ctx.drawImage(img, 0, 0);
    const fontSize = Math.max(12, (img.width * sizePct) / 100);
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.fillStyle = color;
    ctx.globalAlpha = opacity;
    const metrics = ctx.measureText(text);
    const tw = metrics.width, th = fontSize;
    const pad = fontSize * 0.4;
    let x = 0, y = 0;
    if (pos === 'tl') { x = pad; y = pad + th; }
    else if (pos === 'tr') { x = img.width - tw - pad; y = pad + th; }
    else if (pos === 'bl') { x = pad; y = img.height - pad; }
    else if (pos === 'br') { x = img.width - tw - pad; y = img.height - pad; }
    else { x = (img.width - tw) / 2; y = (img.height + th) / 2; }
    ctx.fillText(text, x, y);
    ctx.globalAlpha = 1;
    setOut(await canvasToBlob(c, 'image/png'));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image to watermark" />}
      {file && (
        <>
          <label className="block">
            <span className="text-sm font-medium">Watermark text</span>
            <input value={text} onChange={e => setText(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
          <div className="grid sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Size: {sizePct}%</span>
              <input type="range" min={2} max={20} value={sizePct} onChange={e => setSizePct(+e.target.value)} className="mt-1 w-full" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Opacity: {Math.round(opacity * 100)}%</span>
              <input type="range" min={0.1} max={1} step={0.05} value={opacity} onChange={e => setOpacity(+e.target.value)} className="mt-1 w-full" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Color</span>
              <input type="color" value={color} onChange={e => setColor(e.target.value)} className="mt-1 h-10 w-full" />
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['tl', 'tr', 'c', 'bl', 'br'] as const).map(p => (
              <button key={p} onClick={() => setPos(p)}
                className={`px-3 py-1.5 rounded-lg text-sm ${pos === p ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
                {p === 'tl' ? 'Top left' : p === 'tr' ? 'Top right' : p === 'c' ? 'Center' : p === 'bl' ? 'Bottom left' : 'Bottom right'}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Apply watermark</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
              <span className="text-sm">Done</span>
              <button onClick={() => downloadBlob(out, `watermarked-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
