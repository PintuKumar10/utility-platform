import { useState } from 'react';
import { loadYaml } from '../../utils/heavy';

export default function YamlFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const format = async () => {
    try {
      const yaml: any = await loadYaml();
      const parsed = yaml.load(input);
      setOutput(yaml.dump(parsed, { indent: 2, lineWidth: 100 }));
      setErr(null);
    } catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder="name: Alice&#10;age: 30"
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={format} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Format</button>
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
