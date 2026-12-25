import { useRef, useState } from 'react';
import JsBarcode from 'jsbarcode';
import { downloadBlob } from '../../utils/file';

const FORMATS = ['CODE128', 'CODE39', 'EAN13', 'EAN8', 'UPC', 'ITF14', 'MSI', 'pharmacode', 'codabar'];

export default function BarcodeGenerator() {
  const [text, setText] = useState('1234567890');
  const [format, setFormat] = useState('CODE128');
  const [width, setWidth] = useState(2);
  const [height, setHeight] = useState(100);
  const [displayValue, setDisplayValue] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generate = () => {
    if (!text.trim()) { setErr('Enter some text'); return; }
    try {
      if (!canvasRef.current) return;
      JsBarcode(canvasRef.current, text, { format, width, height, displayValue, margin: 10 });
      setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  const download = () => {
    canvasRef.current?.toBlob(b => { if (b) downloadBlob(b, 'barcode.png'); }, 'image/png');
  };

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Data</span>
        <input value={text} onChange={e => setText(e.target.value)}
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Format</span>
          <select value={format} onChange={e => setFormat(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            {FORMATS.map(f => <option key={f}>{f}</option>)}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="text-xs font-medium">Bar width: {width}</span>
            <input type="range" min={1} max={6} value={width} onChange={e => setWidth(+e.target.value)} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="text-xs font-medium">Height: {height}px</span>
            <input type="range" min={40} max={250} value={height} onChange={e => setHeight(+e.target.value)} className="mt-1 w-full" />
          </label>
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={displayValue} onChange={e => setDisplayValue(e.target.checked)} />
        Show value below barcode
      </label>
      <div className="flex gap-2">
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate</button>
        <button onClick={download} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download PNG</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      <div className="flex justify-center p-4 bg-white rounded-lg border border-slate-200 dark:border-slate-700">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
