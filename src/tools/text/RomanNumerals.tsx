import { useState } from 'react';

const VALUES: [number, string][] = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
  [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
  [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];
const CHAR_MAP: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

function toRoman(n: number): string {
  if (n < 1 || n > 3999) throw new Error('Number must be 1–3999');
  let out = '';
  for (const [v, sym] of VALUES) {
    while (n >= v) { out += sym; n -= v; }
  }
  return out;
}

function fromRoman(s: string): number {
  s = s.toUpperCase().trim();
  if (!/^[IVXLCDM]+$/.test(s)) throw new Error('Invalid Roman numeral');
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const curr = CHAR_MAP[s[i]];
    const next = CHAR_MAP[s[i + 1]] || 0;
    total += curr < next ? -curr : curr;
  }
  return total;
}

export default function RomanNumerals() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'toRoman' | 'toNumber'>('toRoman');
  const [err, setErr] = useState<string | null>(null);

  const convert = () => {
    try {
      if (mode === 'toRoman') setOutput(toRoman(parseInt(input)));
      else setOutput(String(fromRoman(input)));
      setErr(null);
    } catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['toRoman', 'toNumber'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg text-sm ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {m === 'toRoman' ? 'Number → Roman' : 'Roman → Number'}
          </button>
        ))}
      </div>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder={mode === 'toRoman' ? '2024' : 'MMXXIV'}
        className="w-full px-3 py-2 font-mono text-lg rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Convert</button>
        <button onClick={() => { setInput(''); setOutput(''); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {output && (
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Result</div>
          <div className="text-2xl font-mono font-bold mt-1">{output}</div>
        </div>
      )}
    </div>
  );
}
