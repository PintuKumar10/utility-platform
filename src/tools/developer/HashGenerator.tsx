import { useState } from 'react';

const ALGOS = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'] as const;

export default function HashGenerator() {
  const [input, setInput] = useState('');
  const [algo, setAlgo] = useState<typeof ALGOS[number]>('SHA-256');
  const [hash, setHash] = useState('');
  const [error, setError] = useState<string | null>(null);

  const compute = async () => {
    setError(null);
    try {
      const buf = new TextEncoder().encode(input);
      const digest = await crypto.subtle.digest(algo, buf);
      const hex = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
      setHash(hex);
    } catch (e) { setError((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder="Text to hash..."
        className="w-full h-24 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex flex-wrap gap-2 items-center">
        <select value={algo} onChange={e => setAlgo(e.target.value as any)}
          className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
          {ALGOS.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        <button onClick={compute} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate hash</button>
        <button onClick={() => { setInput(''); setHash(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      {hash && (
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div className="text-xs uppercase text-slate-500 mb-1">{algo}</div>
          <code className="text-sm break-all">{hash}</code>
        </div>
      )}
    </div>
  );
}
