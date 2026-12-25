import { useState } from 'react';

export default function ApiRequestBuilder() {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('https://httpbin.org/get');
  const [headers, setHeaders] = useState('{"Content-Type": "application/json"}');
  const [body, setBody] = useState('');
  const [response, setResponse] = useState<{ status: number; text: string; headers: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const send = async () => {
    setBusy(true); setErr(null); setResponse(null);
    try {
      const hdrs = JSON.parse(headers || '{}');
      const opts: RequestInit = { method, headers: hdrs };
      if (!['GET', 'HEAD'].includes(method) && body) opts.body = body;
      const res = await fetch(url, opts);
      const text = await res.text();
      const hdrsOut = Array.from(res.headers.entries()).map(([k, v]) => `${k}: ${v}`).join('\n');
      setResponse({ status: res.status, text, headers: hdrsOut });
    } catch (e) {
      setErr((e as Error).message + ' — Note: browser fetches are blocked by CORS unless the target allows it.');
    } finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-200 text-xs">
        ⚠️ Requests are made directly from your browser. The target server must allow your origin via CORS headers, otherwise the request will fail.
      </div>
      <div className="flex gap-2">
        <select value={method} onChange={e => setMethod(e.target.value)}
          className="px-2 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
          {['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD'].map(m => <option key={m}>{m}</option>)}
        </select>
        <input value={url} onChange={e => setUrl(e.target.value)}
          className="flex-1 px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <button onClick={send} disabled={busy} className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
          {busy ? '...' : 'Send'}
        </button>
      </div>
      <label className="block">
        <span className="text-xs font-medium">Headers (JSON)</span>
        <textarea value={headers} onChange={e => setHeaders(e.target.value)}
          className="mt-1 w-full h-16 p-2 font-mono text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      {!['GET', 'HEAD'].includes(method) && (
        <label className="block">
          <span className="text-xs font-medium">Body</span>
          <textarea value={body} onChange={e => setBody(e.target.value)} placeholder='{"key":"value"}'
            className="mt-1 w-full h-24 p-2 font-mono text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      )}
      {err && <p className="text-red-600 text-sm whitespace-pre-wrap">{err}</p>}
      {response && (
        <div className="space-y-2">
          <div className="text-sm font-medium">Status: <span className={response.status < 400 ? 'text-emerald-600' : 'text-red-600'}>{response.status}</span></div>
          <details className="text-xs">
            <summary className="cursor-pointer text-slate-600 dark:text-slate-400">Response headers</summary>
            <pre className="mt-1 p-2 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-auto">{response.headers}</pre>
          </details>
          <pre className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs overflow-auto max-h-64 whitespace-pre-wrap">{response.text}</pre>
        </div>
      )}
    </div>
  );
}
