import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

type Pos = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';

export default function ImageWatermark() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = usePersistedState('image-watermark', 'text', '© Your Name');
  const [pos, setPos] = usePersistedState<Pos>('image-watermark', 'pos', 'bottom-right');
  const [opacity, setOpacity] = usePersistedState('image-watermark', 'opacity', 0.35);
  const [size, setSize] = usePersistedState('image-watermark', 'size', 28);
  const [color, setColor] = usePersistedState('image-watermark', 'color', '#ffffff');

  const process = useCallback(async (img: HTMLImageElement) => {
    const canvas = document.createElement('canvas');
    canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0);
    const fontSize = Math.max(10, Math.round(size));
    ctx.font = `bold ${fontSize}px system-ui, sans-serif`;
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = Math.max(1, Math.round(fontSize / 12));
    const metrics = ctx.measureText(text);
    const pad = Math.round(fontSize * 0.6);
    let x = pad, y = pad + fontSize;
    if (pos.includes('right')) x = canvas.width - metrics.width - pad;
    if (pos === 'center') { x = (canvas.width - metrics.width) / 2; y = canvas.height / 2; }
    if (pos.includes('bottom')) y = canvas.height - pad;
    if (text) { ctx.strokeText(text, x, y); ctx.fillText(text, x, y); }
    ctx.globalAlpha = 1;
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: canvas.width, height: canvas.height };
  }, [text, pos, opacity, size, color]);

  const { original, result, processing, error } = useLiveImagePreview(file, { text, pos, opacity, size, color }, process);

  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)} original={original} result={result} processing={processing} error={error}
      downloadName={file ? `watermarked-${file.name.replace(/\.[^.]+$/, '')}.png` : 'watermarked.png'}
      settings={<>
        <label className="block"><span className="text-sm font-medium">Watermark text</span>
          <input value={text} onChange={e => setText(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
        <label className="block"><span className="text-sm font-medium">Position</span>
          <select value={pos} onChange={e => setPos(e.target.value as Pos)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            <option value="top-left">Top left</option><option value="top-right">Top right</option><option value="bottom-left">Bottom left</option><option value="bottom-right">Bottom right</option><option value="center">Center</option>
          </select></label>
        <label className="block"><span className="text-sm font-medium">Size: {size}px</span>
          <input type="range" min={10} max={120} value={size} onChange={e => setSize(+e.target.value)} className="mt-2 w-full" /></label>
        <label className="block"><span className="text-sm font-medium">Opacity: {Math.round(opacity * 100)}%</span>
          <input type="range" min={0.05} max={1} step={0.05} value={opacity} onChange={e => setOpacity(+e.target.value)} className="mt-2 w-full" /></label>
        <label className="block"><span className="text-sm font-medium">Color</span>
          <div className="mt-1 flex items-center gap-2"><input type="color" value={color} onChange={e => setColor(e.target.value)} className="h-10 w-14 rounded border border-slate-300 dark:border-slate-700" />
          <input type="text" value={color} onChange={e => setColor(e.target.value)} className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono" /></div></label>
      </>} />
  );
}
