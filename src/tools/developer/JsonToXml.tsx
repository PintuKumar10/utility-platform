import { useState } from 'react';

function escapeXml(s: string): string {
  return s.replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]!));
}

function jsonToXml(data: any, rootName = 'root', indent = 0): string {
  const pad = '  '.repeat(indent);
  if (data === null || data === undefined) return `${pad}<${rootName} />\n`;
  if (typeof data !== 'object') return `${pad}<${rootName}>${escapeXml(String(data))}</${rootName}>\n`;
  if (Array.isArray(data)) {
    return data.map(item => jsonToXml(item, rootName, indent)).join('');
  }
  let out = `${pad}<${rootName}>\n`;
  for (const [k, v] of Object.entries(data)) {
    out += jsonToXml(v, k, indent + 1);
  }
  out += `${pad}</${rootName}>\n`;
  return out;
}

export default function JsonToXml() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const convert = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput('<?xml version="1.0" encoding="UTF-8"?>\n' + jsonToXml(parsed, 'root', 0).trim());
      setErr(null);
    } catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder='{"book":{"title":"1984","author":"Orwell"}}'
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Convert</button>
        <button onClick={() => { setInput(''); setOutput(''); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {output && (
        <textarea readOnly value={output}
          className="w-full h-56 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
