import { useState } from 'react';
import { useDraft } from '../../hooks/useDraft';

type LineDiff = { type: 'same' | 'add' | 'rem'; text: string };

function diffLines(a: string[], b: string[]): LineDiff[] {
  const n = a.length, m = b.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: LineDiff[] = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { out.push({ type: 'same', text: a[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ type: 'rem', text: a[i] }); i++; }
    else { out.push({ type: 'add', text: b[j] }); j++; }
  }
  while (i < n) out.push({ type: 'rem', text: a[i++] });
  while (j < m) out.push({ type: 'add', text: b[j++] });
  return out;
}

export default function TextDiff() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [diff, setDiff] = useState<LineDiff[]>([]);

  const compare = () => setDiff(diffLines(a.split('\n'), b.split('\n')));

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <textarea value={a} onChange={e => setA(e.target.value)} placeholder="Original text..."
          className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <textarea value={b} onChange={e => setB(e.target.value)} placeholder="New text..."
          className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </div>
      <div className="flex gap-2">
        <button onClick={compare} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Compare</button>
        <button onClick={() => { setA(''); setB(''); setDiff([]); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {diff.length > 0 && (
        <pre className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm overflow-auto">
          {diff.map((d, i) => (
            <div key={i}
              className={d.type === 'add' ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                : d.type === 'rem' ? 'bg-red-100 dark:bg-red-950/40 text-red-800 dark:text-red-300' : ''}>
              {d.type === 'add' ? '+ ' : d.type === 'rem' ? '- ' : '  '}{d.text}
            </div>
          ))}
        </pre>
      )}
    </div>
  );
}
