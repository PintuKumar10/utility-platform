import { useState } from 'react';

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

function below1000(n: number): string {
  if (n < 20) return ONES[n];
  if (n < 100) {
    const t = TENS[Math.floor(n / 10)];
    const r = n % 10;
    return r ? `${t}-${ONES[r]}` : t;
  }
  const h = ONES[Math.floor(n / 100)];
  const r = n % 100;
  return r ? `${h} hundred ${below1000(r)}` : `${h} hundred`;
}

function numberToWords(n: number): string {
  if (!Number.isFinite(n)) throw new Error('Invalid number');
  if (n === 0) return 'zero';
  const neg = n < 0;
  n = Math.abs(Math.floor(n));
  const parts: string[] = [];
  const scales: [number, string][] = [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand'], [1, '']];
  for (const [value, name] of scales) {
    if (n >= value) {
      const c = Math.floor(n / value);
      n -= c * value;
      parts.push(name ? `${below1000(c)} ${name}` : below1000(c));
    }
  }
  return (neg ? 'negative ' : '') + parts.join(' ');
}

export default function NumberToWords() {
  const [input, setInput] = useState('12345');
  let result = '';
  let err: string | null = null;
  try { result = numberToWords(Number(input)); }
  catch (e) { err = (e as Error).message; }

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Number</span>
        <input value={input} onChange={e => setInput(e.target.value)}
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {result && !err && (
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">In words</div>
          <div className="text-lg font-medium mt-1 capitalize">{result}</div>
        </div>
      )}
    </div>
  );
}
