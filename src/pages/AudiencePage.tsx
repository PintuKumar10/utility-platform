import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ToolCard from '../components/ToolCard';
import { getAudience } from '../registry/audiences';
import { toolsInAudience } from '../registry/toolMeta';
import { useSEO } from '../hooks/useSEO';
import NotFound from './NotFound';

export default function AudiencePage() {
  const { audienceId } = useParams();
  const audience = getAudience(audienceId || '');
  const [q, setQ] = useState('');
  useSEO(
    `${audience?.name || 'Audience'} — UtilityHub`,
    audience?.description || ''
  );
  if (!audience) return <NotFound />;
  const tools = toolsInAudience(audience.id);
  const filtered = q ? tools.filter(t => (t.name + ' ' + t.description + ' ' + t.keywords.join(' ')).toLowerCase().includes(q.toLowerCase())) : tools;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <Link to="/" className="text-sm text-slate-500 hover:text-blue-600">← Home</Link>
        <div className="flex items-center gap-3 mt-3">
          <span className="text-4xl">{audience.emoji}</span>
          <div>
            <h1 className="text-3xl font-bold">{audience.name}</h1>
            <div className="text-sm text-slate-500">{audience.tagline}</div>
          </div>
        </div>
        <p className="text-slate-600 dark:text-slate-400 mt-2">{audience.description}</p>
        <div className="text-sm text-slate-500 mt-1">{filtered.length} of {tools.length} tool{tools.length !== 1 ? 's' : ''}</div>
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
