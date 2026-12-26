import { useState } from 'react';
import { useDraft } from '../../hooks/useDraft';

export default function HtmlPrintPreview() {
  const [html, setHtml] = useState('<!doctype html>\n<html>\n<head>\n  <style>\n    body { font-family: Georgia, serif; padding: 40px; }\n    h1 { color: #333; }\n  </style>\n</head>\n<body>\n  <h1>My Document</h1>\n  <p>Edit on the left, print preview on the right.</p>\n</body>\n</html>');

  const printDoc = () => {
    const iframe = document.getElementById('print-frame') as HTMLIFrameElement;
    if (!iframe) return;
    iframe.contentWindow?.print();
  };

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-xs">
        Edit HTML on the left. Use the "Print" button to open your browser's print dialog — you can save as PDF from there. No server involved.
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <textarea value={html} onChange={e => setHtml(e.target.value)} spellCheck={false}
          className="w-full h-[500px] p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <iframe id="print-frame" title="Print preview" srcDoc={html} sandbox="allow-same-origin"
          className="w-full h-[500px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white" />
      </div>
      <button onClick={printDoc} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Print / Save as PDF</button>
    </div>
  );
}
