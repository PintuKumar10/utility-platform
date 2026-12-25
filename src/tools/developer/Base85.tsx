import { useState } from 'react';

const ALPHABET = '!"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~';

function encode85(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i += 4) {
    const b0 = bytes[i] || 0;
    const b1 = bytes[i + 1] || 0;
    const b2 = bytes[i + 2] || 0;
    const b3 = bytes[i + 3] || 0;
    const num = (b0 * 16777216) + (b1 * 65536) + (b2 * 256) + b3;
    const chars = new Array(5);
    let n = num;
    for (let j = 4; j >= 0; j--) {
      chars[j] = ALPHABET[n % 85];
      n = Math.floor(n / 85);
    }
    out += chars.join('');
  }
  return out;
}

function decode85(str: string): Uint8Array {
  const clean = str.replace(/\s/g, '');
  if (clean.length % 5 !== 0) throw new Error('Length must be a multiple of 5');
  const out: number[] = [];
  for (let i = 0; i < clean.length; i += 5) {
    let num = 0;
    for (let j = 0; j < 5; j++) {
      const idx = ALPHABET.indexOf(clean[i + j]);
      if (idx === -1) throw new Error(`Invalid character: ${clean[i + j]}`);
      num = num * 85 + idx;
    }
    out.push((num >>> 24) & 0xff, (num >>> 16) & 0xff, (num >>> 8) & 0xff, num & 0xff);
  }
  return new Uint8Array(out);
}

export default function Base85() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const encode = () => {
    try {
      setOutput(encode85(new TextEncoder().encode(input)));
      setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  const decode = () => {
    try {
      setOutput(new TextDecoder().decode(decode85(input)));
      setErr(null);
    } catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Text or Base85 string..."
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={encode} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Encode</button>
        <button onClick={decode} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Decode</button>
        <button onClick={() => { setInput(''); setOutput(''); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {output && (
        <textarea readOnly value={output}
          className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
