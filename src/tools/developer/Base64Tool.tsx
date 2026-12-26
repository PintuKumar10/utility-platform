import { useState } from 'react';
import { useToast } from '../../components/Toast';

export default function Base64Tool() {
  const toast = useToast();
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const encode = () => {
    try {
      const bytes = new TextEncoder().encode(input);
      let binary = '';
      bytes.forEach(b => binary += String.fromCharCode(b));
      setOutput(btoa(binary));
      setError(null);
    } catch (e) { setError((e as Error).message); }
  };

  const decode = () => {
    try {
      const binary = atob(input);
      const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
      setOutput(new TextDecoder().decode(bytes));
      setError(null);
    } catch (e) { setError('Invalid Base64 input'); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder="Enter text or Base64..."
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={encode} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Encode</button>
        <button onClick={decode} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Decode</button>
        <button onClick={() => { setInput(''); setOutput(''); setError(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      {output && (
        <div>
          <div className="text-sm font-medium mb-1">Result</div>
          <textarea readOnly value={output}
            className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
        </div>
      )}
    </div>
  );
}
