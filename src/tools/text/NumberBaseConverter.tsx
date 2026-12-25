import { useState } from 'react';

const BASES = [
  { value: 2, label: 'Binary' },
  { value: 8, label: 'Octal' },
  { value: 10, label: 'Decimal' },
  { value: 16, label: 'Hexadecimal' },
  { value: 32, label: 'Base32' },
  { value: 36, label: 'Base36' },
];

function toBase(n: bigint, base: number): string {
  if (n === 0n) return '0';
  const digits = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let out = '';
  let v = n;
  while (v > 0n) {
    out = digits[Number(v % BigInt(base))] + out;
    v = v / BigInt(base);
  }
  return out;
}

export default function NumberBaseConverter() {
  const [input, setInput] = useState('42');
  const [fromBase, setFromBase] = useState(10);

  let parsed: bigint | null = null;
  let err: string | null = null;
  const clean = input.trim().toUpperCase();
  if (clean) {
    try {
      let val = 0n;
      for (const c of clean) {
        const d = parseInt(c, 36);
        if (isNaN(d) || d >= fromBase) throw new Error(`'${c}' is not valid in base ${fromBase}`);
        val = val * BigInt(fromBase) + BigInt(d);
      }
      parsed = val;
    } catch (e) { err = (e as Error).message; }
  }

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Value</span>
          <input value={input} onChange={e => setInput(e.target.value)}
            className="mt-1 w-full px-3 py-2 font-mono text-lg rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Input base</span>
          <select value={fromBase} onChange={e => setFromBase(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            {BASES.map(b => <option key={b.value} value={b.value}>{b.label} ({b.value})</option>)}
          </select>
        </label>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {parsed !== null && (
        <div className="space-y-2">
          {BASES.map(b => (
            <div key={b.value} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <span className="text-sm font-medium">{b.label} ({b.value})</span>
              <code className="text-sm font-mono break-all text-right">{toBase(parsed!, b.value)}</code>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
