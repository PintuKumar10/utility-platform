import { useState } from 'react';

export default function RandomPicker() {
  const [input, setInput] = useState('');
  const [picks, setPicks] = useState<string[]>([]);
  const [count, setCount] = useState(1);
  const [noRepeat, setNoRepeat] = useState(true);

  const pick = () => {
    const items = input.split('\n').map(s => s.trim()).filter(Boolean);
    if (items.length === 0) return;
    const n = Math.min(count, items.length);
    const out: string[] = [];
    const pool = [...items];
    for (let i = 0; i < n; i++) {
      if (noRepeat) {
        const idx = Math.floor(Math.random() * pool.length);
        out.push(pool.splice(idx, 1)[0]);
      } else {
        out.push(items[Math.floor(Math.random() * items.length)]);
      }
    }
    setPicks(out);
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="One item per line..."
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex flex-wrap gap-2 items-end">
        <label className="block">
          <span className="text-sm font-medium">Pick how many</span>
          <input type="number" min={1} value={count} onChange={e => setCount(+e.target.value || 1)}
            className="mt-1 w-24 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={noRepeat} onChange={e => setNoRepeat(e.target.checked)} /> No repeats
        </label>
        <button onClick={pick} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Pick</button>
        {picks.length > 0 && <button onClick={() => setPicks([])} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>}
      </div>
      {picks.length > 0 && (
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500 mb-2">Result{picks.length > 1 ? 's' : ''}</div>
          <div className="space-y-1">
            {picks.map((p, i) => (
              <div key={i} className="text-lg font-medium">→ {p}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
