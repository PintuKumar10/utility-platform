import { useState } from 'react';
import { downloadBlob } from '../../utils/file';

type Entry = { start: string; end: string; text: string };

function parse(text: string): Entry[] {
  const blocks = text.replace(/\r/g, '').split(/\n\s*\n/);
  const out: Entry[] = [];
  for (const b of blocks) {
    const lines = b.trim().split('\n');
    if (lines.length < 2) continue;
    let timeIdx = -1;
    for (let i = 0; i < lines.length; i++) if (lines[i].includes('-->')) { timeIdx = i; break; }
    if (timeIdx === -1) continue;
    const [start, end] = lines[timeIdx].split('-->').map(s => s.trim().replace(',', '.'));
    const textLines = lines.slice(timeIdx + 1).join('\n');
    if (start && end) out.push({ start, end, text: textLines });
  }
  return out;
}

function toSrt(entries: Entry[]): string {
  return entries.map((e, i) =>
    `${i + 1}\n${e.start.replace('.', ',')} --> ${e.end.replace('.', ',')}\n${e.text}`
  ).join('\n\n') + '\n';
}

function toVtt(entries: Entry[]): string {
  return 'WEBVTT\n\n' + entries.map(e =>
    `${e.start} --> ${e.end}\n${e.text}`
  ).join('\n\n') + '\n';
}

export default function SubtitleEditor() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState('');

  const load = () => {
    const parsed = parse(input);
    if (parsed.length === 0) return;
    setEntries(parsed);
  };

  const update = (i: number, field: keyof Entry, value: string) => {
    setEntries(prev => prev.map((e, idx) => idx === i ? { ...e, [field]: value } : e));
  };
  const remove = (i: number) => setEntries(entries.filter((_, idx) => idx !== i));
  const add = () => setEntries([...entries, { start: '00:00:00.000', end: '00:00:02.000', text: '' }]);

  if (entries.length === 0) {
    return (
      <div className="space-y-4">
        <textarea value={input} onChange={e => setInput(e.target.value)}
          placeholder="Paste SRT or VTT content..."
          className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <button onClick={load} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Load subtitles</button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="text-sm text-slate-600 dark:text-slate-400">{entries.length} subtitle entries</div>
      {entries.map((e, i) => (
        <div key={i} className="p-3 rounded-lg border border-slate-200 dark:border-slate-700 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 w-6">#{i + 1}</span>
            <input value={e.start} onChange={ev => update(i, 'start', ev.target.value)}
              className="flex-1 px-2 py-1 font-mono text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            <span className="text-slate-400">→</span>
            <input value={e.end} onChange={ev => update(i, 'end', ev.target.value)}
              className="flex-1 px-2 py-1 font-mono text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            <button onClick={() => remove(i)} className="px-2 py-1 text-xs text-red-600">Remove</button>
          </div>
          <textarea value={e.text} onChange={ev => update(i, 'text', ev.target.value)}
            rows={2}
            className="w-full px-2 py-1 text-sm rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </div>
      ))}
      <div className="flex flex-wrap gap-2">
        <button onClick={add} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg text-sm">+ Entry</button>
        <button onClick={() => downloadBlob(new Blob([toSrt(entries)], { type: 'text/plain' }), 'edited.srt')}
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download SRT</button>
        <button onClick={() => downloadBlob(new Blob([toVtt(entries)], { type: 'text/plain' }), 'edited.vtt')}
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download VTT</button>
        <button onClick={() => { setEntries([]); setInput(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
    </div>
  );
}
