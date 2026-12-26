import { useState } from 'react';
import { calculateIncomeTaxNewRegime } from '../../utils/tax';

export default function IncomeTaxCalculator() {
  const [income, setIncome] = useState(1200000);
  const [otherIncome, setOtherIncome] = useState(0);

  const r = calculateIncomeTaxNewRegime(income, otherIncome);
  const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-xs text-slate-700 dark:text-slate-300">
        Assumes <strong>India FY 2025-26 New Tax Regime</strong> (individual below 60 years).
        Standard deduction of ₹75,000 is applied to salary income. Rebate u/s 87A makes tax ₹0
        when taxable income ≤ ₹12,00,000, with marginal relief just above that threshold.
        Estimates exclude surcharge and other deductions.
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Annual salary income (₹)</span>
          <input type="number" min={0} value={income} onChange={e => setIncome(Math.max(0, +e.target.value || 0))}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Other income (₹)</span>
          <input type="number" min={0} value={otherIncome} onChange={e => setOtherIncome(Math.max(0, +e.target.value || 0))}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {[
          { label: 'Gross income', value: fmt(r.gross) },
          { label: 'Taxable income', value: fmt(r.taxable) },
          { label: 'Income tax', value: fmt(r.tax) },
          { label: 'Health & education cess (4%)', value: fmt(r.cess) },
        ].map(row => (
          <div key={row.label} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div className="text-xs text-slate-500">{row.label}</div>
            <div className="text-lg font-bold mt-1">₹ {row.value}</div>
          </div>
        ))}
      </div>
      {r.rebate > 0 ? (
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-sm text-emerald-800 dark:text-emerald-300">
          Rebate u/s 87A of ₹{fmt(r.rebate)} applied — no income tax payable.
        </div>
      ) : r.marginalRelief > 0 ? (
        <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-sm text-slate-700 dark:text-slate-300">
          Marginal relief of ₹{fmt(r.marginalRelief)} applied just above the ₹12,00,000 rebate threshold.
        </div>
      ) : null}
      <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
        <div className="text-xs uppercase text-slate-500">Total tax payable</div>
        <div className="text-3xl font-bold mt-1">₹ {fmt(r.total)}</div>
      </div>
      <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400">
        <div className="font-medium mb-1.5">FY 2025-26 new regime slabs (taxable income)</div>
        <div>₹0–4L: 0% · ₹4–8L: 5% · ₹8–12L: 10% · ₹12–16L: 15% · ₹16–20L: 20% · ₹20–24L: 25% · above ₹24L: 30%</div>
      </div>
    </div>
  );
}
