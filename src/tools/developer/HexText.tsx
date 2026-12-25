import { useState } from 'react';

export default function HexText() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const toHex = () => {
    const bytes = new TextEncoder().encode(input);
    setOutput(Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join(' '));
    setErr(null);
  };

  const toText = () => {
    try {
      const hex = input.replace(/\s/g, '');
      if (!/^[0-9a-fA-F]*$/.test(hex)) throw new Error('Invalid hex characters');
      if (hex.length % 2) throw new Error('Hex string must have even length');
      const bytes = new Uint8Array(hex.length / 2);
      for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
      setOutput(new TextDecoder().decode(bytes));
      setErr(null);
    } catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder="Text or hex bytes (e.g. 48 65 6c 6c 6f)"
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={toHex} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Text → Hex</button>
        <button onClick={toText} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Hex → Text</button>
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
