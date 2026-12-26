import { useState } from 'react';
import { useDraft } from '../../hooks/useDraft';

function infer(name: string, value: any): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) {
    if (value.length === 0) return 'unknown[]';
    return `(${infer('_', value[0])})[]`;
  }
  if (typeof value === 'object') {
    const props = Object.entries(value).map(([k, v]) => `${k}: ${infer(k, v)};`).join(' ');
    return `{ ${props} }`;
  }
  return typeof value;
}

function toInterface(name: string, obj: any): string {
  if (Array.isArray(obj)) {
    return `type ${name} = ${infer(name, obj)};`;
  }
  const props: string[] = [];
  const nested: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      const subName = k.charAt(0).toUpperCase() + k.slice(1);
      props.push(`  ${k}: ${subName};`);
      nested.push(toInterface(subName, v));
    } else {
      props.push(`  ${k}: ${infer(k, v)};`);
    }
  }
  const main = `export interface ${name} {\n${props.join('\n')}\n}`;
  return [main, ...nested].join('\n\n');
}

export default function JsonToTypescript() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const convert = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(toInterface('Root', parsed));
      setErr(null);
    } catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder='{"name":"Alice","age":30,"address":{"city":"NYC"}}'
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate TypeScript</button>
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
