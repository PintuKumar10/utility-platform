import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ToolCard from '../components/ToolCard';
import { TOOLS } from '../registry/tools';
import { getCategory } from '../registry/categories';
import { useSEO } from '../hooks/useSEO';
import NotFound from './NotFound';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const cat = getCategory(categoryId || '');
  useSEO(`${cat?.name || 'Category'} — UtilityHub`, cat?.description || '');
  if (!cat) return <NotFound />;
  const tools = TOOLS.filter(t => t.category === cat.id);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <Link to="/" className="text-sm text-slate-500 hover:text-blue-600">← Home</Link>
        <h1 className="text-3xl font-bold mt-2">{cat.name}</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">{cat.description}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {tools.map(t => <ToolCard key={t.id} tool={t} />)}
        </div>
      </main>
      <Footer />
    </div>
  );
}
