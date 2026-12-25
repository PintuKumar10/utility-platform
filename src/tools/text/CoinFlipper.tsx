import { useState } from 'react';

export default function CoinFlipper() {
  const [count, setCount] = useState(1);
  const [results, setResults] = useState<('H' | 'T')[]>([]);

  const flip = () => {
    const out: ('H' | 'T')[] = [];
    const arr = crypto.getRandomValues(new Uint8Array(Math.min(count, 1000)));
    for (let i = 0; i < Math.min(count, 1000); i++) {
      out.push(arr[i] % 2 === 0 ? 'H' : 'T');
    }
    setResults(out);
  };

  const heads = results.filter(r => r === 'H').length;
  const tails = results.length - heads;

  return (
    <div className="space-y-4">
      <div className="flex gap-2 items-end">
        <label className="block">
          <span className="text-sm font-medium">How many flips</span>
          <input type="number" min={1} max={1000} value={count} onChange={e => setCount(+e.target.value)}
            className="mt-1 w-32 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <button onClick={flip} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Flip</button>
        {results.length > 0 && <button onClick={() => setResults([])} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>}
      </div>
      {results.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 text-center">
              <div className="text-xs uppercase text-slate-500">Heads</div>
              <div className="text-3xl font-bold mt-1">{heads}</div>
              <div className="text-xs text-slate-500">{((heads / results.length) * 100).toFixed(1)}%</div>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 text-center">
              <div className="text-xs uppercase text-slate-500">Tails</div>
              <div className="text-3xl font-bold mt-1">{tails}</div>
              <div className="text-xs text-slate-500">{((tails / results.length) * 100).toFixed(1)}%</div>
            </div>
          </div>
          {results.length <= 100 && (
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-sm flex flex-wrap gap-1">
              {results.map((r, i) => <span key={i} className={r === 'H' ? 'text-blue-600' : 'text-red-600'}>{r}</span>)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
