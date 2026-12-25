import { useEffect, useState } from 'react';

export default function TextToSpeech() {
  const [text, setText] = useState('Hello! This is a test of the text-to-speech tool.');
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [volume, setVolume] = useState(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceName, setVoiceName] = useState('');
  const supported = typeof speechSynthesis !== 'undefined';

  useEffect(() => {
    if (!supported) return;
    const load = () => {
      const v = speechSynthesis.getVoices();
      setVoices(v);
      if (v.length && !voiceName) setVoiceName(v[0].name);
    };
    load();
    speechSynthesis.onvoiceschanged = load;
    return () => { speechSynthesis.onvoiceschanged = null; };
  }, [supported]);

  const speak = () => {
    if (!supported || !text.trim()) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = rate; u.pitch = pitch; u.volume = volume;
    const voice = voices.find(v => v.name === voiceName);
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  };

  if (!supported) return (
    <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-sm text-amber-800 dark:text-amber-200">
      Text-to-speech is not supported in this browser. Try Chrome, Edge, or Safari.
    </div>
  );

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)} rows={4}
        className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <label className="block">
        <span className="text-sm font-medium">Voice</span>
        <select value={voiceName} onChange={e => setVoiceName(e.target.value)}
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
          {voices.map(v => <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>)}
        </select>
      </label>
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Rate: {rate.toFixed(1)}×</span>
          <input type="range" min={0.5} max={2} step={0.1} value={rate} onChange={e => setRate(+e.target.value)} className="mt-1 w-full" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Pitch: {pitch.toFixed(1)}</span>
          <input type="range" min={0} max={2} step={0.1} value={pitch} onChange={e => setPitch(+e.target.value)} className="mt-1 w-full" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Volume: {Math.round(volume * 100)}%</span>
          <input type="range" min={0} max={1} step={0.05} value={volume} onChange={e => setVolume(+e.target.value)} className="mt-1 w-full" />
        </label>
      </div>
      <div className="flex gap-2">
        <button onClick={speak} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Speak</button>
        <button onClick={() => speechSynthesis.cancel()} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Stop</button>
      </div>
    </div>
  );
}
