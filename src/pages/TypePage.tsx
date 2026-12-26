import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ToolCard from '../components/ToolCard';
import { getToolTypeMeta } from '../registry/toolTypes';
import { toolsOfType } from '../registry/toolMeta';
import { useSEO } from '../hooks/useSEO';
import NotFound from './NotFound';

export default function TypePage() {
  const { typeId } = useParams();
  const typeMeta = getToolTypeMeta(typeId || '');
  const [q, setQ] = useState('');
  useSEO(
    `${typeMeta?.name || 'Type'} — UtilityHub`,
    typeMeta?.description || ''
  );
  if (!typeMeta) return <NotFound />;
  const tools = toolsOfType(typeMeta.id);
  const filtered = q ? tools.filter(t => (t.name + ' ' + t.description + ' ' + t.keywords.join(' ')).toLowerCase().includes(q.toLowerCase())) : tools;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <Link to="/" className="text-sm text-slate-500 hover:text-blue-600">← Home</Link>
        <div className="flex items-center gap-3 mt-3">
          <span className="text-4xl">{typeMeta.emoji}</span>
          <div>
            <h1 className="text-3xl font-bold">{typeMeta.name}</h1>
            <div className="text-sm text-slate-500">{typeMeta.description}</div>
          </div>
        </div>
        <div className="text-sm text-slate-500 mt-2">{filtered.length} of {tools.length} tool{tools.length !== 1 ? 's' : ''}</div>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder={`Filter ${tools.length} tools...`}
          aria-label="Filter tools" className="mt-4 w-full max-w-md px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {filtered.map(t => <ToolCard key={t.id} tool={t} />)}
        </div>
        {q && filtered.length === 0 && <p className="text-slate-500 mt-4">No tools match "{q}"</p>}
      </main>
      <Footer />
    </div>
  );
}
