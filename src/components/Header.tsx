import { Link, useNavigate } from 'react-router-dom';
import { Wrench, Search } from 'lucide-react';
import { useEffect, useState, useRef, useMemo } from 'react';
import ThemeToggle from './ThemeToggle';
import { TOOLS } from '../registry/tools';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(o => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => { if (open) { setQ(''); setActive(0); setTimeout(() => inputRef.current?.focus(), 0); } }, [open]);

  const results = useMemo(() => {
    const s = q.toLowerCase().trim();
    const list = s ? TOOLS.filter(t => t.name.toLowerCase().includes(s) || t.keywords.some(k => k.includes(s))) : TOOLS.slice(0, 12);
    return list.slice(0, 12);
  }, [q]);

  const go = (id: string) => { setOpen(false); navigate(`/tools/${id}`); };

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg focus-visible:ring-2 ring-blue-500 rounded">
          <Wrench className="w-5 h-5 text-blue-600" aria-hidden="true" /> UtilityHub
        </Link>
        <div className="flex items-center gap-2">
          <button onClick={() => setOpen(true)}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm text-slate-500 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-blue-400 focus-visible:ring-2 ring-blue-500"
            aria-label="Open command palette (Ctrl+K)">
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Quick search...</span>
            <kbd className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">⌘K</kbd>
          </button>
          <nav className="hidden sm:flex items-center gap-4 text-sm">
            <Link to="/search" className="hover:text-blue-600 focus-visible:ring-2 ring-blue-500 rounded">Search</Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center pt-[15vh] px-4" role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-3 border-b border-slate-200 dark:border-slate-700">
              <Search className="w-4 h-4 text-slate-400" aria-hidden="true" />
              <input ref={inputRef} value={q} onChange={e => { setQ(e.target.value); setActive(0); }}
                onKeyDown={e => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); setActive(i => Math.min(i + 1, results.length - 1)); }
                  else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(i => Math.max(i - 1, 0)); }
                  else if (e.key === 'Enter' && results[active]) go(results[active].id);
                }}
                placeholder="Type a tool name..." aria-label="Search tools"
                className="w-full py-3 bg-transparent outline-none text-sm" />
              <button onClick={() => setOpen(false)} className="text-xs text-slate-400 px-1 focus-visible:ring-2 ring-blue-500 rounded" aria-label="Close">Esc</button>
            </div>
            <ul className="max-h-72 overflow-y-auto py-1" role="listbox">
              {results.map((t, i) => (
                <li key={t.id}>
                  <button onClick={() => go(t.id)} role="option" aria-selected={i === active}
                    className={`w-full text-left px-4 py-2.5 text-sm ${i === active ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs text-slate-500 truncate">{t.description}</div>
                  </button>
                </li>
              ))}
              {results.length === 0 && <li className="px-4 py-6 text-sm text-slate-500 text-center">No tools found</li>}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
