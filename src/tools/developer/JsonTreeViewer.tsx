import { useState } from 'react';

type Props = { data: any; name?: string; depth?: number };

function TreeNode({ data, name, depth = 0 }: Props) {
  const [open, setOpen] = useState(true);

  if (data === null) return <div style={{ paddingLeft: depth * 16 }}><span className="text-purple-600">null</span></div>;
  if (typeof data !== 'object') {
    const color = typeof data === 'string' ? 'text-emerald-700 dark:text-emerald-400'
      : typeof data === 'number' ? 'text-blue-700 dark:text-blue-400'
      : typeof data === 'boolean' ? 'text-amber-700 dark:text-amber-400' : '';
    return (
      <div style={{ paddingLeft: depth * 16 }} className="font-mono text-sm">
        {name !== undefined && <span className="text-slate-500">{name}: </span>}
        <span className={color}>{JSON.stringify(data)}</span>
      </div>
    );
  }
  const isArray = Array.isArray(data);
  const entries = isArray ? data.map((v, i) => [String(i), v] as [string, any]) : Object.entries(data);
  return (
    <div>
      <div style={{ paddingLeft: depth * 16 }} className="font-mono text-sm flex items-center gap-1">
        <button onClick={() => setOpen(!open)} className="text-slate-400 hover:text-slate-700">{open ? '▼' : '▶'}</button>
        {name !== undefined && <span className="text-slate-500">{name}: </span>}
        <span className="text-slate-700 dark:text-slate-300">
          {isArray ? `Array(${entries.length})` : `Object {${entries.length}}`}
        </span>
      </div>
      {open && entries.map(([k, v]) => (
        <TreeNode key={k} data={v} name={k} depth={depth + 1} />
      ))}
    </div>
  );
}

export default function JsonTreeViewer() {
  const [input, setInput] = useState('');
  const [data, setData] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  const parse = () => {
    try {
      setData(JSON.parse(input));
      setErr(null);
    } catch (e) { setErr((e as Error).message); setData(null); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder='{"users":[{"name":"Alice","age":30},{"name":"Bob","age":25}]}'
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={parse} className="px-4 py-2 bg-blue-600 text-white rounded-lg">View tree</button>
        <button onClick={() => { setInput(''); setData(null); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {data !== null && (
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-auto max-h-96">
          <TreeNode data={data} />
        </div>
      )}
    </div>
  );
}
