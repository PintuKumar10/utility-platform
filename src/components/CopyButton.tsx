import { useCopy } from '../hooks/useCopy';

export default function CopyButton({ text, className = 'px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm' }: { text: string; className?: string }) {
  const { copied, copy } = useCopy();
  return (
    <button onClick={() => copy(text)} className={className} aria-label="Copy to clipboard">
      {copied ? '✓ Copied' : 'Copy'}
    </button>
  );
}
