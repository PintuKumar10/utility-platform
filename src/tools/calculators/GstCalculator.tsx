import { useState } from 'react';

export default function GstCalculator() {
  const [amount, setAmount] = useState(1000);
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<'add' | 'remove'>('add');

  const result = mode === 'add'
    ? { gst: (amount * rate) / 100, total: amount * (1 + rate / 100), base: amount }
    : { gst: amount - amount / (1 + rate / 100), total: amount, base: amount / (1 + rate / 100) };
  const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['add', 'remove'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-4 py-2 rounded-lg ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {m === 'add' ? 'Add GST (exclusive)' : 'Remove GST (inclusive)'}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">{mode === 'add' ? 'Amount (before GST)' : 'Amount (incl. GST)'}</span>
          <input type="number" value={amount} onChange={e => setAmount(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">GST rate</span>
          <select value={rate} onChange={e => setRate(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            {[0, 5, 12, 18, 28].map(r => <option key={r} value={r}>{r}%</option>)}
          </select>
        </label>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Base amount</div>
          <div className="text-xl font-bold mt-1">₹ {fmt(result.base)}</div>
        </div>
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">GST ({rate}%)</div>
          <div className="text-xl font-bold mt-1">₹ {fmt(result.gst)}</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Total</div>
          <div className="text-xl font-bold mt-1">₹ {fmt(result.total)}</div>
        </div>
      </div>
    </div>
  );
}
