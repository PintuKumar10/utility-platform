import { useState } from 'react';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function encode(bytes: Uint8Array): string {
  let bits = 0, value = 0, out = '';
  for (let i = 0; i < bytes.length; i++) {
    value = (value << 8) | bytes[i];
    bits += 8;
    while (bits >= 5) {
      out += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += ALPHABET[(value << (5 - bits)) & 31];
  while (out.length % 8 !== 0) out += '=';
  return out;
}

function decode(str: string): Uint8Array {
  str = str.toUpperCase().replace(/=+$/, '').replace(/\s/g, '');
  const out: number[] = [];
  let bits = 0, value = 0;
  for (const c of str) {
    const idx = ALPHABET.indexOf(c);
    if (idx === -1) throw new Error(`Invalid Base32 char: ${c}`);
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return new Uint8Array(out);
}

export default function Base32() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const encodeText = () => {
    try { setOutput(encode(new TextEncoder().encode(input))); setErr(null); }
    catch (e) { setErr((e as Error).message); }
  };
  const decodeText = () => {
    try { setOutput(new TextDecoder().decode(decode(input))); setErr(null); }
    catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Text or Base32 string..."
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={encodeText} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Encode</button>
        <button onClick={decodeText} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Decode</button>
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
