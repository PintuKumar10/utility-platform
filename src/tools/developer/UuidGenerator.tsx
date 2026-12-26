import { useState } from 'react';

export default function UuidGenerator() {
  const [count, setCount] = useState(1);
  const [list, setList] = useState<string[]>([]);

  const generate = () => {
    setList(Array.from({ length: count }, () => crypto.randomUUID()));
  };

  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(list.join('\n')); setCopied(true); setTimeout(()=>setCopied(false),1500); } catch {} };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 items-end">
        <label className="block">
          <span className="text-sm font-medium">How many?</span>
          <input type="number" min={1} max={100} value={count}
            onChange={e => setCount(Math.max(1, Math.min(100, +e.target.value || 1)))}
            className="mt-1 block w-24 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate</button>
        {list.length > 0 && <button onClick={copy} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">{copied ? '✓ Copied' : 'Copy all'}</button>}
      </div>
      {list.length > 0 && (
        <ul className="space-y-1 font-mono text-sm bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
          {list.map((u, i) => <li key={i}>{u}</li>)}
        </ul>
      )}
    </div>
  );
}
