import { useState } from 'react';

export default function UrlParser() {
  const [input, setInput] = useState('');
  const [parts, setParts] = useState<[string, string][] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const parse = () => {
    try {
      const u = new URL(input);
      const p: [string, string][] = [
        ['Protocol', u.protocol],
        ['Hostname', u.hostname],
        ['Port', u.port || '(default)'],
        ['Path', u.pathname],
        ['Query string', u.search || '(none)'],
        ['Hash', u.hash || '(none)'],
        ['Origin', u.origin],
      ];
      if (u.searchParams.toString()) {
        u.searchParams.forEach((v, k) => p.push([`?${k}`, v]));
      }
      setParts(p);
      setErr(null);
    } catch (e) { setErr('Invalid URL'); setParts(null); }
  };

  return (
    <div className="space-y-4">
      <input value={input} onChange={e => setInput(e.target.value)}
        placeholder="https://example.com:8080/path?foo=bar#section"
        className="w-full px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={parse} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Parse</button>
        <button onClick={() => { setInput(''); setParts(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {parts && (
        <table className="w-full text-sm">
          <tbody>
            {parts.map(([k, v]) => (
              <tr key={k} className="border-b border-slate-200 dark:border-slate-700">
                <td className="py-2 font-medium w-1/3">{k}</td>
                <td className="py-2 font-mono break-all text-slate-600 dark:text-slate-400">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
