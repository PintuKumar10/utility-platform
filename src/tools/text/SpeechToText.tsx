import { useRef, useState } from 'react';
import { useCopy } from '../../hooks/useCopy';
import { usePersistedState } from '../../hooks/usePersistedState';

type RecognitionState = 'idle' | 'listening' | 'error';

const LANGUAGES = [
  { code: 'en-US', label: 'English (US)' },
  { code: 'en-GB', label: 'English (UK)' },
  { code: 'es-ES', label: 'Spanish' },
  { code: 'fr-FR', label: 'French' },
  { code: 'de-DE', label: 'German' },
  { code: 'hi-IN', label: 'Hindi' },
];

export default function SpeechToText() {
  const [transcript, setTranscript] = useState('');
  const [interim, setInterim] = useState('');
  const [state, setState] = useState<RecognitionState>('idle');
  const [err, setErr] = useState<string | null>(null);
  const [lang, setLang] = usePersistedState('speech-to-text', 'lang', 'en-US');
  const recRef = useRef<any>(null);
  const { copy } = useCopy();

  const SR = typeof window !== 'undefined' ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition) : null;
  const supported = !!SR;

  const start = () => {
    if (!supported) return;
    setErr(null);
    try {
      const rec = new SR();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = lang;
      rec.onresult = (e: any) => {
        let finalText = '', interimText = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const t = e.results[i][0].transcript;
          if (e.results[i].isFinal) finalText += t + ' ';
          else interimText += t;
        }
        if (finalText) setTranscript(prev => prev + finalText);
        setInterim(interimText);
      };
      rec.onerror = (e: any) => { setErr(e.error || 'Recognition error'); setState('error'); };
      rec.onend = () => setState('idle');
      rec.start();
      recRef.current = rec;
      setState('listening');
    } catch (e) { setErr((e as Error).message); setState('error'); }
  };

  const stop = () => {
    recRef.current?.stop();
    setState('idle');
    setInterim('');
  };

  const fullText = (transcript + interim).trim();

  if (!supported) return (
    <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-sm text-amber-800 dark:text-amber-200 space-y-2">
      <p>Speech-to-text is not supported in this browser. Try Chrome, Edge, or Safari.</p>
      <p>Microphone permission is required, and transcription may use your browser vendor's speech service rather than running fully locally.</p>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-xs">
        Uses your browser's built-in speech recognition. Audio is sent to your browser's speech service for transcription — this may not be purely local depending on your browser.
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <label className="text-sm flex items-center gap-2">
          Language
          <select value={lang} onChange={e => setLang(e.target.value)}
            className="px-2 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm">
            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
        </label>
        <button type="button" onClick={start} disabled={state === 'listening'} className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
          {state === 'listening' ? 'Listening...' : 'Start'}
        </button>
        <button type="button" onClick={stop} disabled={state !== 'listening'} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg disabled:opacity-50">Stop</button>
        <button type="button" onClick={() => copy(fullText)} disabled={!fullText} className="px-4 py-2 bg-emerald-600 text-white rounded-lg disabled:opacity-50">Copy</button>
        <button type="button" onClick={() => { setTranscript(''); setInterim(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Clear</button>
      </div>
      {err && <p role="alert" className="text-red-600 text-sm">{err}</p>}
      <textarea value={transcript + interim} readOnly rows={8} aria-label="Transcription"
        className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
    </div>
  );
}
