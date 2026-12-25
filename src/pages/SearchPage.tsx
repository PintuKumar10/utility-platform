import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ToolCard from '../components/ToolCard';
import { TOOLS } from '../registry/tools';
import { useSEO } from '../hooks/useSEO';

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').toLowerCase().trim();
  useSEO(`Search: ${q || 'all'} — UtilityHub`, 'Search available tools.');

  const results = q
    ? TOOLS.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.keywords.some(k => k.includes(q))
      )
    : TOOLS;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <h1 className="text-2xl font-bold">Search results</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          {q ? `${results.length} result${results.length !== 1 ? 's' : ''} for "${q}"` : 'Showing all tools'}
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {results.map(t => <ToolCard key={t.id} tool={t} />)}
        </div>
      </main>
      <Footer />
    </div>
  );
}
