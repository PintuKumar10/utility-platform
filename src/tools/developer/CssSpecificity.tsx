import { useState } from 'react';

function specificity(selector: string): [number, number, number] {
  // Remove strings and attribute values before counting
  const cleaned = selector.replace(/"[^"]*"|'[^']*'/g, '');
  // Count IDs
  const ids = (cleaned.match(/#[a-zA-Z_-][\w-]*/g) || []).length;
  // Count classes, attributes, pseudo-classes
  const classes = (cleaned.match(/\.[a-zA-Z_-][\w-]*/g) || []).length;
  const attrs = (cleaned.match(/\[[^\]]*\]/g) || []).length;
  // Pseudo-classes but not pseudo-elements (strip ::... first)
  const withoutPseudoElements = cleaned.replace(/::[a-zA-Z-]+/g, ' ');
  const pseudoClasses = (withoutPseudoElements.match(/:(?!:)[a-zA-Z-]+/g) || []).length;
  // Elements and pseudo-elements
  const pseudoElements = (cleaned.match(/::[a-zA-Z-]+/g) || []).length;
  const tagParts = cleaned.replace(/[#.][\w-]+|\[[^\]]*\]|::?[\w-]+|[*>+~,()]/g, ' ').trim().split(/\s+/);
  const tags = tagParts.filter(t => /^[a-zA-Z][\w-]*$/.test(t)).length;
  return [ids, classes + attrs + pseudoClasses, tags + pseudoElements];
}

export default function CssSpecificity() {
  const [selector, setSelector] = useState('nav ul li a.active:hover');
  const [result, setResult] = useState<[number, number, number] | null>(null);

  const calc = () => {
    try { setResult(specificity(selector)); } catch { setResult(null); }
  };

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">CSS selector</span>
        <input value={selector} onChange={e => setSelector(e.target.value)}
          placeholder="#header .nav > ul li a:hover"
          className="mt-1 w-full px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <button onClick={calc} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Calculate</button>
      {result && (
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
            <div className="text-xs uppercase text-slate-500">Specificity (a, b, c)</div>
            <div className="text-3xl font-mono font-bold mt-1">{result.join('-')}</div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-xs text-slate-500">IDs (a)</div>
              <div className="text-xl font-bold">{result[0]}</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-xs text-slate-500">Classes, attrs, pseudo-classes (b)</div>
              <div className="text-xl font-bold">{result[1]}</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-xs text-slate-500">Elements, pseudo-elements (c)</div>
              <div className="text-xl font-bold">{result[2]}</div>
            </div>
          </div>
        </div>
      )}
      <div className="text-xs text-slate-500">
        Specificity is compared in order: (a) wins if different, then (b), then (c). Inline styles beat all selectors.
      </div>
    </div>
  );
}
