import { useRef, useState } from 'react';
import QRCode from 'qrcode';
import { downloadBlob } from '../../utils/file';

export default function QrGenerator() {
  const [text, setText] = useState('');
  const [size, setSize] = useState(300);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generate = async () => {
    if (!text.trim()) { setError('Enter some text or URL first.'); return; }
    setError(null);
    try {
      if (!canvasRef.current) return;
      await QRCode.toCanvas(canvasRef.current, text, { width: size, margin: 1 });
    } catch (e) { setError((e as Error).message); }
  };

  const download = () => {
    canvasRef.current?.toBlob(b => {
      if (b) downloadBlob(b, 'qrcode.png');
    }, 'image/png');
  };

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)}
        placeholder="URL, text, or any data..."
        className="w-full h-24 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <label className="block">
        <span className="text-sm font-medium">Size: {size}px</span>
        <input type="range" min={128} max={1024} step={64} value={size}
          onChange={e => setSize(+e.target.value)} className="mt-1 w-full" />
      </label>
      <div className="flex gap-2">
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate</button>
        <button onClick={download} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Download PNG</button>
        <button onClick={() => { setText(''); const c = canvasRef.current; c?.getContext('2d')?.clearRect(0, 0, c.width, c.height); }}
          className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <div className="flex justify-center">
        <canvas ref={canvasRef} className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white" />
      </div>
    </div>
  );
}
