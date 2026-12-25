import { useState } from 'react';

export default function TipCalculator() {
  const [bill, setBill] = useState(50);
  const [tipPct, setTipPct] = useState(15);
  const [people, setPeople] = useState(1);

  const tip = (bill * tipPct) / 100;
  const total = bill + tip;
  const perPerson = total / Math.max(1, people);
  const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Bill amount</span>
          <input type="number" value={bill} min={0} step="0.01" onChange={e => setBill(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Tip: {tipPct}%</span>
          <input type="range" min={0} max={30} value={tipPct} onChange={e => setTipPct(+e.target.value)} className="mt-1 w-full" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Split between</span>
          <input type="number" value={people} min={1} onChange={e => setPeople(Math.max(1, +e.target.value || 1))}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Tip</div>
          <div className="text-2xl font-bold mt-1">{fmt(tip)}</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Total</div>
          <div className="text-2xl font-bold mt-1">{fmt(total)}</div>
        </div>
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Per person</div>
          <div className="text-2xl font-bold mt-1">{fmt(perPerson)}</div>
        </div>
      </div>
    </div>
  );
}
