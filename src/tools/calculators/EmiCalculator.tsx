import { useState } from 'react';
import { calcEmi } from '../../utils/calc';

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(5);
  const [result, setResult] = useState<{ emi: number; totalInterest: number; total: number } | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const calc = () => {
    try {
      const r = calcEmi(principal, rate, years);
      setResult({ emi: r.emi, totalInterest: r.totalInterest, total: r.total });
      setErr(null);
    } catch (e) {
      setResult(null);
      setErr((e as Error).message);
    }
  };

  const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Loan amount (₹)</span>
          <input type="number" value={principal} onChange={e => setPrincipal(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Interest rate (% p.a.)</span>
          <input type="number" step="0.1" value={rate} onChange={e => setRate(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Tenure (years)</span>
          <input type="number" value={years} onChange={e => setYears(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <button type="button" onClick={calc} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Calculate EMI</button>
      {err && <div role="alert" className="text-sm text-red-600">{err}</div>}
      {result && (
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
            <div className="text-xs uppercase text-slate-500">Monthly EMI</div>
            <div className="text-2xl font-bold mt-1">₹ {fmt(result.emi)}</div>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
            <div className="text-xs uppercase text-slate-500">Total interest</div>
            <div className="text-2xl font-bold mt-1">₹ {fmt(result.totalInterest)}</div>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
            <div className="text-xs uppercase text-slate-500">Total payment</div>
            <div className="text-2xl font-bold mt-1">₹ {fmt(result.total)}</div>
          </div>
        </div>
      )}
    </div>
  );
}
