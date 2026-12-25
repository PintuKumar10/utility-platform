import { useState } from 'react';

export default function SimpleInterest() {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(5);
  const interest = (principal * rate * years) / 100;

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Principal (₹)</span>
          <input type="number" value={principal} onChange={e => setPrincipal(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Rate (% p.a.)</span>
          <input type="number" step="0.1" value={rate} onChange={e => setRate(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Time (years)</span>
          <input type="number" step="0.5" value={years} onChange={e => setYears(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Interest</div>
          <div className="text-2xl font-bold mt-1">₹ {interest.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Total (P + I)</div>
          <div className="text-2xl font-bold mt-1">₹ {(principal + interest).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</div>
        </div>
      </div>
    </div>
  );
}
