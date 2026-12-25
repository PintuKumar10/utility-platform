import { useState } from 'react';

export default function FuelCost() {
  const [distance, setDistance] = useState(100);
  const [efficiency, setEfficiency] = useState(15);
  const [price, setPrice] = useState(100);
  const [unit, setUnit] = useState<'km' | 'mi'>('km');

  const fuel = distance / efficiency;
  const cost = fuel * price;
  const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['km', 'mi'] as const).map(u => (
          <button key={u} onClick={() => setUnit(u)}
            className={`px-3 py-1.5 rounded-lg text-sm ${unit === u ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            Distance in {u}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Distance ({unit})</span>
          <input type="number" value={distance} min={0} onChange={e => setDistance(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Efficiency ({unit}/liter)</span>
          <input type="number" value={efficiency} min={0.1} step="0.1" onChange={e => setEfficiency(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Fuel price (₹/L)</span>
          <input type="number" value={price} min={0} onChange={e => setPrice(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Fuel needed</div>
          <div className="text-2xl font-bold mt-1">{fmt(fuel)} L</div>
        </div>
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Total cost</div>
          <div className="text-2xl font-bold mt-1">₹ {fmt(cost)}</div>
        </div>
      </div>
    </div>
  );
}
