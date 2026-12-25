import { useState } from 'react';

export default function SalaryCalculator() {
  const [ctc, setCtc] = useState(1200000);
  const [basicPct, setBasicPct] = useState(40);

  const basic = (ctc * basicPct) / 100;
  const hra = basic * 0.4;
  const pf = basic * 0.12 * 2; // employee + employer
  const special = ctc - basic - hra - pf;
  const gross = basic + hra + special;
  const professionalTax = 200 * 12;
  const annualNet = gross - pf / 2 - professionalTax;
  const monthlyInHand = annualNet / 12;
  const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 0 });

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Annual CTC (₹)</span>
          <input type="number" value={ctc} onChange={e => setCtc(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Basic % of CTC: {basicPct}%</span>
          <input type="range" min={30} max={60} value={basicPct} onChange={e => setBasicPct(+e.target.value)} className="mt-1 w-full" />
        </label>
      </div>
      <div className="text-xs text-slate-500">Simplified estimate. Actual structure varies by employer.</div>
      <div className="grid sm:grid-cols-2 gap-3">
        {[
          { label: 'Basic (annual)', value: fmt(basic) },
          { label: 'HRA (annual)', value: fmt(hra) },
          { label: 'PF contribution (both)', value: fmt(pf) },
          { label: 'Special allowance', value: fmt(special) },
        ].map(r => (
          <div key={r.label} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div className="text-xs text-slate-500">{r.label}</div>
            <div className="text-lg font-bold mt-1">₹ {r.value}</div>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
        <div className="text-xs uppercase text-slate-500">Estimated monthly in-hand</div>
        <div className="text-3xl font-bold mt-1">₹ {fmt(monthlyInHand)}</div>
      </div>
    </div>
  );
}
