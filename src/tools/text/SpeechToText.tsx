import { useRef, useState } from 'react';

type RecognitionState = 'idle' | 'listening' | 'error';

export default function SpeechToText() {
  const [transcript, setTranscript] = useState('');
  const [interim, setInterim] = useState('');
  const [state, setState] = useState<RecognitionState>('idle');
  const [err, setErr] = useState<string | null>(null);
  const recRef = useRef<any>(null);

  const SR = typeof window !== 'undefined' ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition) : null;
  const supported = !!SR;

  const start = () => {
    if (!supported) return;
    setErr(null);
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';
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
  };

  const stop = () => {
    recRef.current?.stop();
    setState('idle');
    setInterim('');
  };

  if (!supported) return (
    <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-sm text-amber-800 dark:text-amber-200">
      Speech-to-text is not supported in this browser. Try Chrome, Edge, or Safari. Note: it may require microphone permission.
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-xs">
        Uses your browser's built-in speech recognition. Audio is sent to your browser's speech service for transcription — this may not be purely local depending on your browser.
      </div>
      <div className="flex gap-2">
        <button onClick={start} disabled={state === 'listening'} className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
          {state === 'listening' ? 'Listening...' : 'Start'}
        </button>
        <button onClick={stop} disabled={state !== 'listening'} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg disabled:opacity-50">Stop</button>
        <button onClick={() => { setTranscript(''); setInterim(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Clear</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      <textarea value={transcript + interim} readOnly rows={8}
        className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
    </div>
  );
}
