import { useState } from 'react';
import { escapeAttr, escapeMarkupText } from '../../utils/markup';

function formatXml(xml: string): string {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const err = doc.querySelector('parsererror');
  if (err) throw new Error(err.textContent || 'Invalid XML');
  const serialize = (node: Node, indent = ''): string => {
    if (node.nodeType === Node.TEXT_NODE) {
      const t = node.textContent?.trim();
      return t ? `${indent}${escapeMarkupText(t)}\n` : '';
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const el = node as Element;
    const attrs = Array.from(el.attributes).map(a => ` ${a.name}="${escapeAttr(a.value)}"`).join('');
    if (el.children.length === 0) {
      const text = el.textContent?.trim();
      return text ? `${indent}<${el.tagName}${attrs}>${escapeMarkupText(text)}</${el.tagName}>\n` : `${indent}<${el.tagName}${attrs} />\n`;
    }
    let out = `${indent}<${el.tagName}${attrs}>\n`;
    for (const child of Array.from(el.childNodes)) out += serialize(child, indent + '  ');
    out += `${indent}</${el.tagName}>\n`;
    return out;
  };
  return serialize(doc.documentElement);
}

export default function XmlFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const run = () => {
    try { setOutput(formatXml(input)); setErr(null); }
    catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="<root><item>1</item></root>"
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={run} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Format</button>
        <button onClick={() => { setInput(''); setOutput(''); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">Error: {err}</p>}
      {output && (
        <textarea readOnly value={output}
          className="w-full h-56 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
