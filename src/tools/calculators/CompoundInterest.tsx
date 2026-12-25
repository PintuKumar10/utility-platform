import { useState } from 'react';

export default function CompoundInterest() {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(10);
  const [freq, setFreq] = useState(12);
  const [result, setResult] = useState<{ total: number; interest: number } | null>(null);

  const calc = () => {
    const r = rate / 100;
    const total = principal * Math.pow(1 + r / freq, freq * years);
    setResult({ total, interest: total - principal });
  };

  const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Principal (₹)</span>
          <input type="number" value={principal} onChange={e => setPrincipal(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Annual rate (%)</span>
          <input type="number" step="0.1" value={rate} onChange={e => setRate(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Years</span>
          <input type="number" value={years} onChange={e => setYears(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Compounding per year</span>
          <select value={freq} onChange={e => setFreq(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            <option value={1}>Yearly</option>
            <option value={4}>Quarterly</option>
            <option value={12}>Monthly</option>
            <option value={365}>Daily</option>
          </select>
        </label>
      </div>
      <button onClick={calc} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Calculate</button>
      {result && (
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
            <div className="text-xs uppercase text-slate-500">Total amount</div>
            <div className="text-2xl font-bold mt-1">₹ {fmt(result.total)}</div>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
            <div className="text-xs uppercase text-slate-500">Interest earned</div>
            <div className="text-2xl font-bold mt-1">₹ {fmt(result.interest)}</div>
          </div>
        </div>
      )}
    </div>
  );
}
