import { useState } from 'react';

function srtToVtt(srt: string): string {
  let vtt = 'WEBVTT\n\n';
  vtt += srt
    .replace(/\r\n/g, '\n')
    .replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2')
    .replace(/^\d+\n(?=\d{2}:\d{2}:\d{2})/gm, '');
  return vtt.trim() + '\n';
}

export default function SrtToVtt() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const convert = () => {
    if (!input.trim()) { setErr('Paste SRT content first'); return; }
    if (!/\d{2}:\d{2}:\d{2},\d{3}/.test(input)) { setErr('Not a valid SRT file (missing comma-separated timestamps)'); return; }
    setErr(null);
    setOutput(srtToVtt(input));
  };

  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),1500); } catch {} };
  const download = () => {
    const blob = new Blob([output], { type: 'text/vtt' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'subtitles.vtt';
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder={'1\n00:00:01,000 --> 00:00:03,000\nHello world'}
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex flex-wrap gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Convert to VTT</button>
        {output && <button onClick={copy} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">{copied ? '✓ Copied' : 'Copy'}</button>}
        {output && <button onClick={download} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download .vtt</button>}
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
