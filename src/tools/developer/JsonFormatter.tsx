import { useState } from 'react';
import { useDraft } from '../../hooks/useDraft';
import { useToast } from '../../components/Toast';

export default function JsonFormatter() {
  const [input, setInput, clearDraft] = useDraft('json-formatter', 'input', '');
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const toast = useToast();

  const run = (mode: 'format' | 'minify' | 'validate') => {
    try {
      const parsed = JSON.parse(input);
      setError(null);
      if (mode === 'format') setOutput(JSON.stringify(parsed, null, 2));
      else if (mode === 'minify') setOutput(JSON.stringify(parsed));
      else setOutput('✓ Valid JSON'); toast('Valid JSON');
    } catch (e) {
      const msg = (e as Error).message;
      setError(msg);
      setOutput('');
      toast('Invalid JSON: ' + msg, 'err');
    }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder="Paste JSON here..."
        className="w-full h-48 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex flex-wrap gap-2">
        <button onClick={() => run('format')} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Format</button>
        <button onClick={() => run('minify')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Minify</button>
        <button onClick={() => run('validate')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Validate</button>
        <button onClick={() => { clearDraft(); setOutput(''); setError(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {error && <p className="text-red-600 text-sm">Error: {error}</p>}
      {output && (
        <div>
          <div className="text-sm font-medium mb-1">Output</div>
          <textarea readOnly value={output}
            className="w-full h-48 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
        </div>
      )}
    </div>
  );
}
