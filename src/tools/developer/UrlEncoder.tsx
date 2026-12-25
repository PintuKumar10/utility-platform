import { useState } from 'react';

export default function UrlEncoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const encode = () => { setErr(null); setOutput(encodeURIComponent(input)); };
  const decode = () => {
    try { setOutput(decodeURIComponent(input)); setErr(null); }
    catch { setErr('Invalid URL-encoded input'); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Text or URL-encoded string..."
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
