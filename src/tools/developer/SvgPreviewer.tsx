import { useState } from 'react';

export default function SvgPreviewer() {
  const [svg, setSvg] = useState('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="blue" /></svg>');
  const [err, setErr] = useState<string | null>(null);

  const valid = (() => {
    try {
      const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
      if (doc.querySelector('parsererror')) return false;
      return true;
    } catch { return false; }
  })();

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div>
        <textarea value={svg} onChange={e => { setSvg(e.target.value); setErr(null); }}
          className="w-full h-[400px] p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        {err && <p className="text-red-600 text-sm mt-2">{err}</p>}
        {!valid && <p className="text-red-600 text-sm mt-2">Invalid SVG syntax</p>}
      </div>
      <div className="p-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 h-[400px] flex items-center justify-center overflow-auto">
        {valid && <div dangerouslySetInnerHTML={{ __html: svg }} className="max-w-full max-h-full" />}
      </div>
    </div>
  );
}
