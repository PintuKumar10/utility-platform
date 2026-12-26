import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { downloadBlob } from '../utils/file';
import { exportFullResFilter, type FilterKind, type FilterSettings } from '../utils/fullResFilter';
import { useToast } from './Toast';

interface Props {
  file: File | null;
  kind: FilterKind;
  settings?: FilterSettings;
  name: string;
}

export default function FullResExportButton({ file, kind, settings, name }: Props) {
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const toast = useToast();
  if (!file) return null;

  const run = async () => {
    setBusy(true);
    setProgress(0);
    try {
      const blob = await exportFullResFilter(file, kind, settings, setProgress);
      const base = file.name.replace(/\.[^.]+$/, '');
      downloadBlob(blob, `full-${name}-${base}.png`);
      toast('Full-resolution export downloaded');
    } catch (e) {
      toast((e as Error).message, 'err');
    } finally {
      setBusy(false);
      setProgress(0);
    }
  };

  return (
    <button type="button" onClick={run} disabled={busy}
      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-900 hover:opacity-90 text-sm font-medium disabled:opacity-60">
      {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
      {busy ? `Exporting full resolution… ${Math.round(progress * 100)}%` : 'Export full resolution'}
    </button>
  );
}
