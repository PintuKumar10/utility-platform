import { useState } from 'react';

const FIRST = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Jamie', 'Avery', 'Quinn', 'Cameron', 'Skyler', 'Drew', 'Parker', 'Reese', 'Sage', 'Rowan', 'River', 'Emery', 'Finley', 'Blake', 'Eden', 'Harper', 'Kendall', 'Logan', 'Marley'];
const LAST = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris'];

export default function RandomNameGenerator() {
  const [count, setCount] = useState(5);
  const [names, setNames] = useState<string[]>([]);

  const generate = () => {
    const out: string[] = [];
    for (let i = 0; i < Math.max(1, Math.min(50, count)); i++) {
      const f = FIRST[Math.floor(Math.random() * FIRST.length)];
      const l = LAST[Math.floor(Math.random() * LAST.length)];
      out.push(`${f} ${l}`);
    }
    setNames(out);
  };
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(names.join('\n')); setCopied(true); setTimeout(()=>setCopied(false),1500); } catch {} };

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-2">
        <label className="block">
          <span className="text-sm font-medium">How many</span>
          <input type="number" min={1} max={50} value={count} onChange={e => setCount(+e.target.value)}
            className="mt-1 w-24 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate</button>
        {names.length > 0 && <button onClick={copy} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">{copied ? '✓ Copied' : 'Copy all'}</button>}
      </div>
      {names.length > 0 && (
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm space-y-1">
          {names.map((n, i) => <div key={i}>{n}</div>)}
        </div>
      )}
    </div>
  );
}
