import { useEffect, useState } from 'react';
import { useDraft } from '../../hooks/useDraft';
import { loadMarked } from '../../utils/heavy';

function sanitize(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,iframe,object,embed,style,link').forEach(el => el.remove());
  doc.querySelectorAll('*').forEach(el => {
    Array.from(el.attributes).forEach(a => {
      if (a.name.startsWith('on')) el.removeAttribute(a.name);
      if ((a.name === 'href' || a.name === 'src') && /^javascript:/i.test(a.value)) el.removeAttribute(a.name);
    });
  });
  return doc.body.innerHTML;
}

export default function MarkdownEditor() {
  const [text, setText] = useDraft('markdown-editor', 'text', '# Hello\n\nWrite **markdown** here.\n\n- Item 1\n- Item 2');
  const [html, setHtml] = useState('');
  useEffect(() => { let on = true; loadMarked().then(marked => { if (on) setHtml(sanitize(marked.parse(text) as string)); }); return () => { on = false; }; }, [text]);

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <textarea value={text} onChange={e => setText(e.target.value)}
        className="w-full h-[500px] p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="p-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 h-[500px] overflow-auto prose prose-sm dark:prose-invert max-w-none">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}
