import { useState } from 'react';

export default function RandomNumberGenerator() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(1);
  const [numbers, setNumbers] = useState<number[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const generate = () => {
    if (min > max) { setErr('Min must be ≤ max'); return; }
    if (count < 1 || count > 1000) { setErr('Count must be between 1 and 1000'); return; }
    setErr(null);
    const out: number[] = [];
    const range = max - min + 1;
    for (let i = 0; i < count; i++) {
      const arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      out.push(min + (arr[0] % range));
    }
    setNumbers(out);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Min</span>
          <input type="number" value={min} onChange={e => setMin(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Max</span>
          <input type="number" value={max} onChange={e => setMax(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">How many</span>
          <input type="number" min={1} max={1000} value={count} onChange={e => setCount(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="flex gap-2">
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate</button>
        {numbers.length > 0 && <button onClick={() => setNumbers([])} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>}
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {numbers.length > 0 && (
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-sm flex flex-wrap gap-2">
          {numbers.map((n, i) => <span key={i} className="px-2 py-1 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">{n}</span>)}
        </div>
      )}
    </div>
  );
}
