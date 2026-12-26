import { useState } from 'react';
import { useDraft } from '../../hooks/useDraft';

function evaluatePath(data: any, path: string): any[] {
  // Supports: foo.bar, foo[0], foo[*], foo[*].bar
  const tokens = path.replace(/\[(\d+|\*)\]/g, '.$1').split('.').filter(Boolean);
  let current: any[] = [data];
  for (const token of tokens) {
    const next: any[] = [];
    for (const item of current) {
      if (item === null || item === undefined) continue;
      if (token === '*') {
        if (Array.isArray(item)) next.push(...item);
        else if (typeof item === 'object') next.push(...Object.values(item));
      } else if (/^\d+$/.test(token)) {
        if (Array.isArray(item) && item[parseInt(token)] !== undefined) next.push(item[parseInt(token)]);
      } else {
        if (typeof item === 'object' && token in item) next.push(item[token]);
      }
    }
    current = next;
  }
  return current;
}

export default function JsonPath() {
  const [data, setData] = useState('');
  const [path, setPath] = useState('$.users[*].name');
  const [result, setResult] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  const run = () => {
    try {
      const parsed = JSON.parse(data);
      const clean = path.replace(/^\$\.?/, '');
      const out = evaluatePath(parsed, clean);
      setResult(out);
      setErr(null);
    } catch (e) { setErr((e as Error).message); setResult(null); }
  };

  return (
    <div className="space-y-4">
      <textarea value={data} onChange={e => setData(e.target.value)}
        placeholder='{"users":[{"name":"Alice","age":30},{"name":"Bob","age":25}]}'
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <label className="block">
        <span className="text-sm font-medium">Path (supports <code>.</code>, <code>[0]</code>, <code>[*]</code>)</span>
        <input value={path} onChange={e => setPath(e.target.value)}
          className="mt-1 w-full px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <div className="flex gap-2">
        <button onClick={run} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Evaluate</button>
        <button onClick={() => { setData(''); setResult(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {result !== null && (
        <div>
          <div className="text-sm font-medium mb-1">Result ({Array.isArray(result) ? result.length : 1})</div>
          <pre className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm overflow-auto max-h-64">
{JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
