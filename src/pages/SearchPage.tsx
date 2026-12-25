import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ToolCard from '../components/ToolCard';
import { TOOLS } from '../registry/tools';
import { AUDIENCES, AudienceId } from '../registry/audiences';
import { TOOL_TYPES, ToolType } from '../registry/toolTypes';
import { audiencesOf, typeOf } from '../registry/toolMeta';
import { useSEO } from '../hooks/useSEO';

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').toLowerCase().trim();
  const [audFilter, setAudFilter] = useState<AudienceId | null>(null);
  const [typeFilter, setTypeFilter] = useState<ToolType | null>(null);

  useSEO(`Search: ${q || 'all'} — UtilityHub`, 'Search available tools.');

  const results = TOOLS.filter(t => {
    if (q) {
      const hit = t.name.toLowerCase().includes(q)
        || t.description.toLowerCase().includes(q)
        || t.keywords.some(k => k.includes(q));
      if (!hit) return false;
    }
    if (audFilter && !audiencesOf(t.id).includes(audFilter)) return false;
    if (typeFilter && typeOf(t.id) !== typeFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <h1 className="text-2xl font-bold">Search results</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          {q ? `${results.length} result${results.length !== 1 ? 's' : ''} for "${q}"` : `Showing ${results.length} of ${TOOLS.length} tools`}
        </p>

        {/* Filter chips */}
        <div className="mt-4 space-y-3">
          <div>
            <div className="text-xs uppercase text-slate-500 mb-2">Audience</div>
            <div className="flex flex-wrap gap-1.5">
              {AUDIENCES.map(a => (
                <button key={a.id} onClick={() => setAudFilter(audFilter === a.id ? null : a.id)}
                  className={`px-2.5 py-1 rounded-full text-xs border ${audFilter === a.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-400'}`}>
                  {a.emoji} {a.name.replace('For ', '')}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs uppercase text-slate-500 mb-2">Type</div>
            <div className="flex flex-wrap gap-1.5">
              {TOOL_TYPES.map(t => (
                <button key={t.id} onClick={() => setTypeFilter(typeFilter === t.id ? null : t.id)}
                  className={`px-2.5 py-1 rounded-full text-xs border ${typeFilter === t.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-400'}`}>
                  {t.emoji} {t.name}
                </button>
              ))}
            </div>
          </div>
          {(audFilter || typeFilter) && (
            <button onClick={() => { setAudFilter(null); setTypeFilter(null); }}
              className="text-xs text-blue-600 hover:underline">
              Clear filters
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {results.map(t => <ToolCard key={t.id} tool={t} />)}
        </div>
        {results.length === 0 && (
          <p className="text-center text-slate-500 mt-8">No tools match these filters.</p>
        )}
      </main>
      <Footer />
    </div>
  );
}
