import { useState } from 'react';

export default function PercentageChange() {
  const [oldVal, setOldVal] = useState(100);
  const [newVal, setNewVal] = useState(120);

  const change = oldVal === 0 ? 0 : ((newVal - oldVal) / oldVal) * 100;
  const isIncrease = change >= 0;

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Original value</span>
          <input type="number" value={oldVal} onChange={e => setOldVal(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">New value</span>
          <input type="number" value={newVal} onChange={e => setNewVal(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className={`p-4 rounded-lg text-center ${isIncrease ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-red-50 dark:bg-red-950/30'}`}>
        <div className="text-xs uppercase text-slate-500">{isIncrease ? 'Increase' : 'Decrease'}</div>
        <div className={`text-4xl font-bold mt-1 ${isIncrease ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
          {isIncrease ? '+' : ''}{change.toFixed(2)}%
        </div>
        <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Difference: {newVal - oldVal}
        </div>
      </div>
      <button onClick={() => { setOldVal(100); setNewVal(120); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
