import { useState } from 'react';

function xmlNodeToJson(node: Element): any {
  const obj: any = {};
  if (node.attributes.length > 0) {
    obj['@attributes'] = {};
    for (const attr of Array.from(node.attributes)) {
      obj['@attributes'][attr.name] = attr.value;
    }
  }
  const children = Array.from(node.children);
  if (children.length === 0) {
    const text = node.textContent?.trim() || '';
    if (Object.keys(obj).length === 0) return text;
    obj['#text'] = text;
    return obj;
  }
  for (const child of children) {
    const tag = child.tagName;
    const value = xmlNodeToJson(child);
    if (obj[tag] !== undefined) {
      if (!Array.isArray(obj[tag])) obj[tag] = [obj[tag]];
      obj[tag].push(value);
    } else {
      obj[tag] = value;
    }
  }
  return obj;
}

export default function XmlToJson() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const convert = () => {
    try {
      const doc = new DOMParser().parseFromString(input, 'application/xml');
      if (doc.querySelector('parsererror')) throw new Error('Invalid XML');
      const result = { [doc.documentElement.tagName]: xmlNodeToJson(doc.documentElement) };
      setOutput(JSON.stringify(result, null, 2));
      setErr(null);
    } catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder='<book id="1"><title>1984</title><author>Orwell</author></book>'
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Convert</button>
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
