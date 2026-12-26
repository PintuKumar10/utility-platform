import { useState } from 'react';
import { useDraft } from '../../hooks/useDraft';

export default function HtmlLivePreview() {
  const [html, setHtml] = useState('<h1>Hello</h1>\n<p>Edit on the left, see it live.</p>\n<style>body { font-family: sans-serif; padding: 20px; }</style>');

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <textarea value={html} onChange={e => setHtml(e.target.value)}
        className="w-full h-[500px] p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <iframe title="Live preview" srcDoc={html} sandbox="allow-same-origin"
        className="w-full h-[500px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white" />
    </div>
  );
}
