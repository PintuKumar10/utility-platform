import { useState } from 'react';

const TABLE = [
  { eu: 39, uk: 5.5, us: 6.5, cm: 24.5 },
  { eu: 40, uk: 6, us: 7, cm: 25 },
  { eu: 41, uk: 7, us: 8, cm: 25.5 },
  { eu: 42, uk: 7.5, us: 8.5, cm: 26.5 },
  { eu: 43, uk: 8.5, us: 9.5, cm: 27 },
  { eu: 44, uk: 9, us: 10, cm: 27.5 },
  { eu: 45, uk: 10, us: 11, cm: 28.5 },
  { eu: 46, uk: 10.5, us: 11.5, cm: 29 },
  { eu: 47, uk: 11.5, us: 12.5, cm: 30 },
];

export default function ShoeSizeConverter() {
  const [unit, setUnit] = useState<'eu' | 'uk' | 'us' | 'cm'>('eu');
  const [value, setValue] = useState(42);

  const match = TABLE.find(row => row[unit] === value) ||
    TABLE.reduce((best, row) => Math.abs(row[unit] - value) < Math.abs(best[unit] - value) ? row : best, TABLE[0]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['eu', 'uk', 'us', 'cm'] as const).map(u => (
          <button key={u} onClick={() => setUnit(u)}
            className={`px-3 py-1.5 rounded-lg text-sm uppercase ${unit === u ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {u}
          </button>
        ))}
      </div>
      <label className="block">
        <span className="text-sm font-medium">Size ({unit.toUpperCase()})</span>
        <input type="number" step="0.5" value={value} onChange={e => setValue(+e.target.value)}
          className="mt-1 w-40 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(['eu', 'uk', 'us', 'cm'] as const).map(u => (
          <div key={u} className={`p-4 rounded-lg ${u === unit ? 'bg-blue-50 dark:bg-blue-950/30' : 'bg-slate-50 dark:bg-slate-900'} border border-slate-200 dark:border-slate-700`}>
            <div className="text-xs uppercase text-slate-500">{u.toUpperCase()}</div>
            <div className="text-2xl font-bold mt-1">{match[u]}</div>
          </div>
        ))}
      </div>
      <div className="text-xs text-slate-500">
        Approximate conversions for adult men's sizes. Brand sizing varies — use as a guide only.
      </div>
    </div>
  );
}
