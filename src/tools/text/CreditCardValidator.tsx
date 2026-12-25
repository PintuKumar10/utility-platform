import { useState } from 'react';

function luhn(card: string): boolean {
  const digits = card.replace(/\D/g, '');
  if (digits.length < 12 || digits.length > 19) return false;
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i]);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function detectBrand(card: string): string {
  const c = card.replace(/\D/g, '');
  if (/^4/.test(c)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(c)) return 'Mastercard';
  if (/^3[47]/.test(c)) return 'American Express';
  if (/^(6011|65|64[4-9])/.test(c)) return 'Discover';
  if (/^35/.test(c)) return 'JCB';
  if (/^(36|38|30[0-5])/.test(c)) return 'Diners Club';
  if (/^6/.test(c)) return 'UnionPay';
  return 'Unknown';
}

export default function CreditCardValidator() {
  const [card, setCard] = useState('');
  const clean = card.replace(/\D/g, '');
  const valid = clean.length >= 12 && luhn(card);
  const brand = clean.length >= 4 ? detectBrand(card) : '—';

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Card number</span>
        <input value={card} onChange={e => setCard(e.target.value)} placeholder="4242 4242 4242 4242"
          className="mt-1 w-full px-3 py-2 font-mono text-lg rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Digits</div>
          <div className="text-2xl font-bold mt-1">{clean.length}</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Brand</div>
          <div className="text-xl font-bold mt-1">{brand}</div>
        </div>
        <div className={`p-4 rounded-lg ${clean.length < 12 ? 'bg-slate-50 dark:bg-slate-900' : valid ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-red-50 dark:bg-red-950/30'}`}>
          <div className="text-xs uppercase text-slate-500">Luhn check</div>
          <div className={`text-xl font-bold mt-1 ${clean.length < 12 ? 'text-slate-400' : valid ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
            {clean.length < 12 ? '—' : valid ? '✓ Valid' : '✗ Invalid'}
          </div>
        </div>
      </div>
      <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-xs text-amber-800 dark:text-amber-200">
        The Luhn check only validates format — it does <strong>not</strong> confirm the card exists or is active. Never enter real card details into any tool you don't trust.
      </div>
      <button onClick={() => setCard('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
