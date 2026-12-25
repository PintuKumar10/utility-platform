import { useState } from 'react';

function minify(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};:,>+~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

export default function CssMinifier() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder="body {\n  margin: 0;\n  padding: 0;\n}"
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={() => setOutput(minify(input))} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Minify</button>
        <button onClick={() => { setInput(''); setOutput(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {output && (
        <>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            {input.length} → {output.length} chars (saved {Math.max(0, Math.round((1 - output.length / input.length) * 100))}%)
          </div>
          <textarea readOnly value={output}
            className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
        </>
      )}
    </div>
  );
}
