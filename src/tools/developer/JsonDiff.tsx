import { useState } from 'react';
import { useDraft } from '../../hooks/useDraft';

function diff(a: any, b: any, path = ''): string[] {
  const out: string[] = [];
  const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  for (const k of keys) {
    const p = path ? `${path}.${k}` : k;
    if (!(k in (a || {}))) out.push(`+ ${p}: ${JSON.stringify(b[k])}`);
    else if (!(k in (b || {}))) out.push(`- ${p}: ${JSON.stringify(a[k])}`);
    else if (typeof a[k] === 'object' && a[k] !== null && typeof b[k] === 'object' && b[k] !== null) {
      out.push(...diff(a[k], b[k], p));
    } else if (a[k] !== b[k]) {
      out.push(`~ ${p}: ${JSON.stringify(a[k])} → ${JSON.stringify(b[k])}`);
    }
  }
  return out;
}

export default function JsonDiff() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [out, setOut] = useState<string[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const compare = () => {
    try {
      const ja = JSON.parse(a), jb = JSON.parse(b);
      setOut(diff(ja, jb));
      setErr(null);
    } catch (e) { setErr((e as Error).message); setOut([]); }
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <textarea value={a} onChange={e => setA(e.target.value)} placeholder="JSON A..."
          className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <textarea value={b} onChange={e => setB(e.target.value)} placeholder="JSON B..."
          className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </div>
      <div className="flex gap-2">
        <button onClick={compare} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Compare</button>
        <button onClick={() => { setA(''); setB(''); setOut([]); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {out.length === 0 && a && b && !err && <p className="text-sm text-slate-600 dark:text-slate-400">No differences.</p>}
      {out.length > 0 && (
        <pre className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm overflow-auto">
          {out.map((line, i) => (
            <div key={i} className={line.startsWith('+') ? 'text-emerald-600' : line.startsWith('-') ? 'text-red-600' : 'text-amber-600'}>{line}</div>
          ))}
        </pre>
      )}
    </div>
  );
}
