import { useEffect, useRef, useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

type Annotation = { x: number; y: number; text: string; color: string; fontSize: number };

export default function ImageAnnotation() {
  const [file, setFile] = useState<File | null>(null);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [pendingText, setPendingText] = useState('Label');
  const [color, setColor] = useState('#ff0000');
  const [fontSize, setFontSize] = useState(32);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const redraw = async () => {
    if (!file || !canvasRef.current) return;
    const img = await loadImage(file);
    const canvas = canvasRef.current;
    canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0);
    for (const a of annotations) {
      ctx.font = `bold ${a.fontSize}px sans-serif`;
      ctx.fillStyle = a.color;
      ctx.strokeStyle = 'black';
      ctx.lineWidth = Math.max(1, a.fontSize / 16);
      ctx.strokeText(a.text, a.x, a.y);
      ctx.fillText(a.text, a.x, a.y);
    }
  };

  useEffect(() => { redraw(); }, [file, annotations]);

  const onCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current || !pendingText.trim()) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / rect.width;
    const scaleY = canvasRef.current.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    setAnnotations([...annotations, { x, y, text: pendingText, color, fontSize }]);
  };

  const download = () => {
    canvasRef.current?.toBlob(async b => {
      if (b) downloadBlob(b, 'annotated.png');
    }, 'image/png');
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setAnnotations([]); }} label="Drop an image to annotate" />}
      {file && (
        <>
          <div className="flex flex-wrap gap-2 items-end">
            <label className="block flex-1 min-w-[160px]">
              <span className="text-xs font-medium">Text to place</span>
              <input value={pendingText} onChange={e => setPendingText(e.target.value)}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-xs font-medium">Color</span>
              <input type="color" value={color} onChange={e => setColor(e.target.value)} className="mt-1 h-10 w-16" />
            </label>
            <label className="block">
              <span className="text-xs font-medium">Size: {fontSize}px</span>
              <input type="range" min={12} max={120} value={fontSize} onChange={e => setFontSize(+e.target.value)} className="mt-1 w-32" />
            </label>
          </div>
          <div className="text-xs text-slate-500">Click on the image to place the label.</div>
          <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
            <canvas ref={canvasRef} onClick={onCanvasClick} className="max-w-full h-auto cursor-crosshair block" />
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setAnnotations(annotations.slice(0, -1))} disabled={annotations.length === 0}
              className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg text-sm disabled:opacity-40">Undo</button>
            <button onClick={() => setAnnotations([])} disabled={annotations.length === 0}
              className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg text-sm disabled:opacity-40">Clear all</button>
            <button onClick={download} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download PNG</button>
            <button onClick={() => { setFile(null); setAnnotations([]); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
        </>
      )}
    </div>
  );
}
