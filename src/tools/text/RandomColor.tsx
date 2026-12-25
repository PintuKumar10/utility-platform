import { useState } from 'react';

export default function RandomColor() {
  const [colors, setColors] = useState<string[]>([]);
  const [count, setCount] = useState(5);

  const generate = () => {
    const out: string[] = [];
    for (let i = 0; i < Math.max(1, Math.min(50, count)); i++) {
      const arr = crypto.getRandomValues(new Uint8Array(3));
      out.push('#' + Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join(''));
    }
    setColors(out);
  };

  const copy = (c: string) => navigator.clipboard.writeText(c).catch(() => {});

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-2">
        <label className="block">
          <span className="text-sm font-medium">How many</span>
          <input type="number" min={1} max={50} value={count} onChange={e => setCount(+e.target.value)}
            className="mt-1 w-24 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate</button>
      </div>
      {colors.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
          {colors.map((c, i) => (
            <button key={i} onClick={() => copy(c)}
              className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 hover:scale-105 transition-transform">
              <div className="h-24" style={{ background: c }} />
              <div className="p-2 text-xs font-mono bg-white dark:bg-slate-800">{c}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
