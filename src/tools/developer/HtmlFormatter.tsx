import { useState } from 'react';
import { escapeAttr, escapeMarkupText } from '../../utils/markup';

const VOID = new Set(['AREA', 'BASE', 'BR', 'COL', 'EMBED', 'HR', 'IMG', 'INPUT', 'LINK', 'META', 'PARAM', 'SOURCE', 'TRACK', 'WBR']);

function formatHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const out: string[] = [];
  const walk = (node: Node, depth: number) => {
    const pad = '  '.repeat(depth);
    if (node.nodeType === Node.TEXT_NODE) {
      const t = node.textContent?.trim();
      if (t) out.push(pad + escapeMarkupText(t));
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as Element;
    const attrs = Array.from(el.attributes).map(a => ` ${a.name}="${escapeAttr(a.value)}"`).join('');
    if (VOID.has(el.tagName)) { out.push(`${pad}<${el.tagName.toLowerCase()}${attrs} />`); return; }
    out.push(`${pad}<${el.tagName.toLowerCase()}${attrs}>`);
    for (const c of Array.from(el.childNodes)) walk(c, depth + 1);
    out.push(`${pad}</${el.tagName.toLowerCase()}>`);
  };
  walk(doc.body, 0);
  return out.join('\n');
}

export default function HtmlFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const run = () => {
    try { setOutput(formatHtml(input)); setErr(null); }
    catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="<div><p>Hello</p></div>"
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={run} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Format</button>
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
