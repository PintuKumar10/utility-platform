import { useState } from 'react';

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}
function unescapeHtml(s: string) {
  const txt = document.createElement('textarea');
  txt.innerHTML = s;
  return txt.value;
}

export default function HtmlEntityTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="HTML or text..."
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={() => setOutput(escapeHtml(input))} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Encode</button>
        <button onClick={() => setOutput(unescapeHtml(input))} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Decode</button>
        <button onClick={() => { setInput(''); setOutput(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {output && (
        <textarea readOnly value={output}
          className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
