import { useState } from 'react';

export default function ProfitLoss() {
  const [cost, setCost] = useState(1000);
  const [sell, setSell] = useState(1200);
  const [qty, setQty] = useState(1);

  const totalCost = cost * qty;
  const totalSell = sell * qty;
  const profit = totalSell - totalCost;
  const percent = totalCost ? (profit / totalCost) * 100 : 0;
  const fmt = (n: number) => Math.abs(n).toLocaleString('en-IN', { maximumFractionDigits: 2 });

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Cost price / unit (₹)</span>
          <input type="number" value={cost} onChange={e => setCost(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Selling price / unit (₹)</span>
          <input type="number" value={sell} onChange={e => setSell(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Quantity</span>
          <input type="number" value={qty} onChange={e => setQty(+e.target.value || 1)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Total cost</div>
          <div className="text-xl font-bold mt-1">₹ {fmt(totalCost)}</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Total revenue</div>
          <div className="text-xl font-bold mt-1">₹ {fmt(totalSell)}</div>
        </div>
        <div className={`p-4 rounded-lg ${profit >= 0 ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-red-50 dark:bg-red-950/30'}`}>
          <div className="text-xs uppercase text-slate-500">{profit >= 0 ? 'Profit' : 'Loss'}</div>
          <div className={`text-xl font-bold mt-1 ${profit >= 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
            ₹ {fmt(profit)} ({percent.toFixed(2)}%)
          </div>
        </div>
      </div>
    </div>
  );
}
