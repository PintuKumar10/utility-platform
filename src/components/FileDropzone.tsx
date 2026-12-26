import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';

interface Props {
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  label?: string;
}

export default function FileDropzone({ accept, multiple, onFiles, label }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handle = (fileList: FileList | null) => {
    if (!fileList) return;
    const files = Array.from(fileList);
    if (files.length) onFiles(multiple ? files : [files[0]]);
  };

  return (
    <div
      onClick={() => input.current?.click()}
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); handle(e.dataTransfer.files); }}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.current?.click(); } }}
      role="button"
      tabIndex={0}
      aria-label={label || 'Choose files'}
      className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors focus-visible:ring-2 ring-blue-500 outline-none
        ${dragging ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30' : 'border-slate-300 dark:border-slate-700 hover:border-blue-400'}`}>
      <Upload className="w-8 h-8 mx-auto mb-3 text-slate-400" aria-hidden="true" />
      <p className="text-sm text-slate-600 dark:text-slate-400">{label || 'Drop files here or click to browse'}</p>
      <p className="text-xs text-slate-400 mt-1">{accept}</p>
      <input ref={input} type="file" accept={accept} multiple={multiple} className="hidden"
        onChange={e => handle(e.target.files)} aria-hidden="true" tabIndex={-1} />
    </div>
  );
}
