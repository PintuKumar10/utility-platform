import { useState } from 'react';
import { loadTurndown } from '../../utils/heavy';

export default function HtmlToMarkdown() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const convert = async () => {
    const TurndownService = await loadTurndown();
    const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' });
    setOutput(td.turndown(input));
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder="<h1>Title</h1><p>Some <strong>bold</strong> text</p>"
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Convert</button>
        <button onClick={() => { setInput(''); setOutput(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {output && (
        <textarea readOnly value={output}
          className="w-full h-56 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
