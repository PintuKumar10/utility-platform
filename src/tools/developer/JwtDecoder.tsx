import { useState } from 'react';

function b64UrlDecode(s: string) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export default function JwtDecoder() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ header: string; payload: string } | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const decode = () => {
    try {
      const parts = input.trim().split('.');
      if (parts.length !== 3) throw new Error('JWT must have 3 dot-separated parts');
      setResult({
        header: JSON.stringify(JSON.parse(b64UrlDecode(parts[0])), null, 2),
        payload: JSON.stringify(JSON.parse(b64UrlDecode(parts[1])), null, 2),
      });
      setErr(null);
    } catch (e) { setErr((e as Error).message); setResult(null); }
  };

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-200 text-sm">
        ⚠️ This tool <strong>decodes</strong> the token only. It does <strong>not verify the signature</strong>. Never trust a decoded JWT without verifying it against your server&apos;s public key.
      </div>
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="eyJhbGciOi..."
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={decode} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Decode</button>
        <button onClick={() => { setInput(''); setResult(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {result && (
        <div className="space-y-3">
          <div>
            <div className="text-sm font-medium mb-1">Header</div>
            <pre className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm overflow-auto">{result.header}</pre>
          </div>
          <div>
            <div className="text-sm font-medium mb-1">Payload</div>
            <pre className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm overflow-auto">{result.payload}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
