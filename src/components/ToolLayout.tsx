import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Shield } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import { ToolMeta, TOOLS } from '../registry/tools';
import { getCategory } from '../registry/categories';
import { useSEO } from '../hooks/useSEO';

export default function ToolLayout({ meta, children }: { meta: ToolMeta; children: ReactNode }) {
  useSEO(`${meta.name} — UtilityHub`, meta.description);
  const cat = getCategory(meta.category);
  const related = TOOLS.filter(t => t.category === meta.category && t.id !== meta.id).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <nav className="text-sm text-slate-500 flex items-center gap-1 mb-4">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight className="w-3 h-3" />
          {cat && <Link to={`/category/${cat.id}`} className="hover:text-blue-600">{cat.name}</Link>}
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-800 dark:text-slate-200">{meta.name}</span>
        </nav>
        <h1 className="text-3xl font-bold">{meta.name}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{meta.description}</p>
        <div className="mt-4 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-lg px-3 py-2">
          <Shield className="w-4 h-4" /> Your files are processed locally in your browser and are not uploaded to our servers.
        </div>

        <section className="mt-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6">
          {children}
        </section>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold mb-3">Related tools</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {related.map(t => (
                <Link key={t.id} to={`/tools/${t.id}`}
                  className="block p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.description}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
