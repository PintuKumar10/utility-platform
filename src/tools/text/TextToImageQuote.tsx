import { useEffect, useRef, useState } from 'react';
import { canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function TextToImageQuote() {
  const [text, setText] = useState('The best way to predict\nthe future is to invent it.');
  const [bg, setBg] = useState('#1e293b');
  const [fg, setFg] = useState('#ffffff');
  const [fontSize, setFontSize] = useState(48);
  const [padding, setPadding] = useState(60);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const lines = text.split('\n');
    ctx.font = `bold ${fontSize}px Georgia, serif`;
    const maxWidth = Math.max(...lines.map(l => ctx.measureText(l).width));
    const lineHeight = fontSize * 1.3;
    const W = Math.ceil(maxWidth + padding * 2);
    const H = Math.ceil(lines.length * lineHeight + padding * 2);
    canvas.width = W; canvas.height = H;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.font = `bold ${fontSize}px Georgia, serif`;
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    lines.forEach((line, i) => {
      ctx.fillText(line, W / 2, padding + lineHeight * (i + 0.5));
    });
  }, [text, bg, fg, fontSize, padding]);

  const download = async () => {
    if (!canvasRef.current) return;
    const blob = await canvasToBlob(canvasRef.current, 'image/png');
    downloadBlob(blob, 'quote.png');
  };

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)} rows={3}
        placeholder="Type your quote... (newline = line break)"
        className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="grid sm:grid-cols-4 gap-4">
        <label className="block">
          <span className="text-xs font-medium">Background</span>
          <input type="color" value={bg} onChange={e => setBg(e.target.value)} className="mt-1 h-10 w-full" />
        </label>
        <label className="block">
          <span className="text-xs font-medium">Text color</span>
          <input type="color" value={fg} onChange={e => setFg(e.target.value)} className="mt-1 h-10 w-full" />
        </label>
        <label className="block">
          <span className="text-xs font-medium">Font size: {fontSize}px</span>
          <input type="range" min={20} max={120} value={fontSize} onChange={e => setFontSize(+e.target.value)} className="mt-1 w-full" />
        </label>
        <label className="block">
          <span className="text-xs font-medium">Padding: {padding}px</span>
          <input type="range" min={10} max={150} value={padding} onChange={e => setPadding(+e.target.value)} className="mt-1 w-full" />
        </label>
      </div>
      <div className="flex justify-center p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
        <canvas ref={canvasRef} className="max-w-full rounded" />
      </div>
      <button onClick={download} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download PNG</button>
    </div>
  );
}
