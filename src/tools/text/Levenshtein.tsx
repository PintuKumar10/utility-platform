import { useState } from 'react';

function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

export default function LevenshteinDistance() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const distance = levenshtein(a, b);
  const similarity = Math.max(a.length, b.length) === 0 ? 100 : ((1 - distance / Math.max(a.length, b.length)) * 100);

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">String A</span>
          <input value={a} onChange={e => setA(e.target.value)} placeholder="kitten"
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">String B</span>
          <input value={b} onChange={e => setB(e.target.value)} placeholder="sitting"
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-center">
          <div className="text-xs uppercase text-slate-500">Edit distance</div>
          <div className="text-4xl font-bold mt-1">{distance}</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 text-center">
          <div className="text-xs uppercase text-slate-500">Similarity</div>
          <div className="text-4xl font-bold mt-1">{Math.max(0, similarity).toFixed(1)}%</div>
        </div>
      </div>
    </div>
  );
}
