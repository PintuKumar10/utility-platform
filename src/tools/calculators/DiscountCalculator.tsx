import { useState } from 'react';

export default function DiscountCalculator() {
  const [price, setPrice] = useState(1000);
  const [discount, setDiscount] = useState(20);
  const [tax, setTax] = useState(0);

  const discountAmt = (price * discount) / 100;
  const afterDiscount = price - discountAmt;
  const taxAmt = (afterDiscount * tax) / 100;
  const final = afterDiscount + taxAmt;
  const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Original price (₹)</span>
          <input type="number" value={price} onChange={e => setPrice(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Discount (%)</span>
          <input type="number" value={discount} onChange={e => setDiscount(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Tax (%)</span>
          <input type="number" value={tax} onChange={e => setTax(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">You save</div>
          <div className="text-xl font-bold mt-1">₹ {fmt(discountAmt)}</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">After discount</div>
          <div className="text-xl font-bold mt-1">₹ {fmt(afterDiscount)}</div>
        </div>
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Final (with tax)</div>
          <div className="text-xl font-bold mt-1">₹ {fmt(final)}</div>
        </div>
      </div>
    </div>
  );
}
