import { useState } from 'react';
import { downloadBlob } from '../../utils/file';

function vttToSrt(vtt: string): string {
  let srt = vtt
    .replace(/^WEBVTT.*\n+/m, '')
    .replace(/\./g, ',')
    .replace(/^(\d{2}:\d{2}:\d{2}),/gm, '$1,');
  // Add sequential numbers
  const blocks = srt.split(/\n\s*\n/).filter(b => b.trim());
  return blocks.map((b, i) => `${i + 1}\n${b.trim()}`).join('\n\n') + '\n';
}

export default function VttToSrt() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const convert = () => {
    if (!input.includes('-->')) { setErr('No timecodes found'); return; }
    if (!input.trim().startsWith('WEBVTT')) { setErr('Input must start with WEBVTT'); return; }
    setErr(null);
    setOutput(vttToSrt(input));
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder={'WEBVTT\n\n00:00:01.000 --> 00:00:03.000\nHello world'}
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex flex-wrap gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Convert to SRT</button>
        {output && <button onClick={() => downloadBlob(new Blob([output], { type: 'text/plain' }), 'subtitles.srt')} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download .srt</button>}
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
