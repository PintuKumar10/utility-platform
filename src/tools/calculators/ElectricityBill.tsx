import { useState } from 'react';

export default function ElectricityBill() {
  const [prev, setPrev] = useState(0);
  const [curr, setCurr] = useState(250);
  const [rate, setRate] = useState(7.5);
  const [fixedCharge, setFixedCharge] = useState(50);

  const units = Math.max(0, curr - prev);
  const energy = units * rate;
  const total = energy + fixedCharge;
  const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-4 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Previous reading</span>
          <input type="number" value={prev} onChange={e => setPrev(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Current reading</span>
          <input type="number" value={curr} onChange={e => setCurr(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Rate (₹/unit)</span>
          <input type="number" step="0.1" value={rate} onChange={e => setRate(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Fixed charge (₹)</span>
          <input type="number" value={fixedCharge} onChange={e => setFixedCharge(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Units consumed</div>
          <div className="text-2xl font-bold mt-1">{units}</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Energy charge</div>
          <div className="text-2xl font-bold mt-1">₹ {fmt(energy)}</div>
        </div>
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Total bill</div>
          <div className="text-2xl font-bold mt-1">₹ {fmt(total)}</div>
        </div>
      </div>
    </div>
  );
}
