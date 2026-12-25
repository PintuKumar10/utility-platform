import { useState } from 'react';

export default function BinaryText() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'toBinary' | 'toText'>('toBinary');
  const [err, setErr] = useState<string | null>(null);

  const convert = () => {
    try {
      if (mode === 'toBinary') {
        const out = Array.from(input).map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
        setOutput(out);
      } else {
        const bytes = input.trim().split(/\s+/).map(b => parseInt(b, 2));
        if (bytes.some(n => isNaN(n))) throw new Error('Invalid binary');
        setOutput(new TextDecoder().decode(new Uint8Array(bytes)));
      }
      setErr(null);
    } catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['toBinary', 'toText'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg text-sm ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {m === 'toBinary' ? 'Text → Binary' : 'Binary → Text'}
          </button>
        ))}
      </div>
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder={mode === 'toBinary' ? 'Hello' : '01001000 01100101 01101100 01101100 01101111'}
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Convert</button>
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
