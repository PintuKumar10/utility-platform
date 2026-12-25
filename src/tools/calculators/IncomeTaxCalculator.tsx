import { useState } from 'react';

// New regime FY 2024-25 (India)
function calculateNewRegime(taxable: number): number {
  const slabs = [
    { upTo: 300000, rate: 0 },
    { upTo: 700000, rate: 0.05 },
    { upTo: 1000000, rate: 0.10 },
    { upTo: 1200000, rate: 0.15 },
    { upTo: 1500000, rate: 0.20 },
    { upTo: Infinity, rate: 0.30 },
  ];
  let tax = 0, prev = 0;
  for (const s of slabs) {
    if (taxable > s.upTo) { tax += (s.upTo - prev) * s.rate; prev = s.upTo; }
    else { tax += (taxable - prev) * s.rate; break; }
  }
  // Standard deduction is built into the new regime slab calc; rebate if taxable ≤ 7L
  if (taxable <= 700000) tax = 0;
  return tax;
}

export default function IncomeTaxCalculator() {
  const [income, setIncome] = useState(1200000);
  const [otherIncome, setOtherIncome] = useState(0);

  const gross = income + otherIncome;
  const taxable = Math.max(0, gross - 75000); // standard deduction in new regime
  const tax = calculateNewRegime(taxable);
  const cess = tax * 0.04;
  const total = tax + cess;
  const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-xs">
        Assumes <strong>India FY 2024-25 New Tax Regime</strong>. Standard deduction of ₹75,000 is applied. Rebate applies if taxable income ≤ ₹7,00,000.
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Annual salary income (₹)</span>
          <input type="number" value={income} onChange={e => setIncome(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Other income (₹)</span>
          <input type="number" value={otherIncome} onChange={e => setOtherIncome(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {[
          { label: 'Gross income', value: fmt(gross) },
          { label: 'Taxable income', value: fmt(taxable) },
          { label: 'Income tax', value: fmt(tax) },
          { label: 'Health & education cess (4%)', value: fmt(cess) },
        ].map(r => (
          <div key={r.label} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div className="text-xs text-slate-500">{r.label}</div>
            <div className="text-lg font-bold mt-1">₹ {r.value}</div>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
        <div className="text-xs uppercase text-slate-500">Total tax payable</div>
        <div className="text-3xl font-bold mt-1">₹ {fmt(total)}</div>
      </div>
    </div>
  );
}
