import { useState } from 'react';

function gcd(a: number, b: number): number {
  while (b) { [a, b] = [b, a % b]; }
  return a;
}

const PRESETS = [[16, 9], [4, 3], [21, 9], [1, 1], [3, 2], [5, 4], [9, 16], [3, 4]];

export default function AspectRatio() {
  const [w, setW] = useState(1920);
  const [h, setH] = useState(1080);
  const g = gcd(w, h) || 1;
  const ratio = [w / g, h / g];

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Width</span>
          <input type="number" value={w} min={1} onChange={e => setW(Math.max(1, +e.target.value))}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Height</span>
          <input type="number" value={h} min={1} onChange={e => setH(Math.max(1, +e.target.value))}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
        <div className="text-xs uppercase text-slate-500">Aspect ratio</div>
        <div className="text-3xl font-mono font-bold mt-1">{ratio[0]}:{ratio[1]}</div>
        <div className="text-xs text-slate-500 mt-1">Decimal: {(w / h).toFixed(3)}</div>
      </div>
      <div>
        <div className="text-sm font-medium mb-2">Common ratios</div>
        <div className="grid grid-cols-4 gap-2">
          {PRESETS.map(([pw, ph]) => (
            <button key={`${pw}:${ph}`} onClick={() => { setW(w); setH(Math.round((w * ph) / pw)); }}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-sm font-mono">
              {pw}:{ph}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
