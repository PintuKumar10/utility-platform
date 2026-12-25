import { useState } from 'react';

export default function PercentageCalculator() {
  const [a, setA] = useState(25);
  const [b, setB] = useState(200);
  const fmt = (n: number) => Number.isFinite(n) ? n.toLocaleString('en-IN', { maximumFractionDigits: 2 }) : '—';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Value A</span>
          <input type="number" value={a} onChange={e => setA(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Value B</span>
          <input type="number" value={b} onChange={e => setB(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {[
          { label: `${a}% of ${b}`, value: (a / 100) * b },
          { label: `${a} is what % of ${b}`, value: b === 0 ? NaN : (a / b) * 100 },
          { label: `${b} increased by ${a}%`, value: b * (1 + a / 100) },
          { label: `${b} decreased by ${a}%`, value: b * (1 - a / 100) },
        ].map(r => (
          <div key={r.label} className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div className="text-xs text-slate-500">{r.label}</div>
            <div className="text-xl font-bold mt-1">{fmt(r.value)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
