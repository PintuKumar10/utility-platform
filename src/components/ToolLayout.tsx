import { ReactNode, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Shield, Star } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import { ToolMeta, TOOLS } from '../registry/tools';
import { getCategory } from '../registry/categories';
import { useSEO } from '../hooks/useSEO';
import { pushRecent, isFavorite, toggleFavorite } from '../hooks/useRecents';

export default function ToolLayout({ meta, children }: { meta: ToolMeta; children: ReactNode }) {
  useSEO(`${meta.name} — UtilityHub`, meta.description);
  const cat = getCategory(meta.category);
  const related = TOOLS.filter(t => t.category === meta.category && t.id !== meta.id).slice(0, 4);
  const [fav, setFav] = useState(false);

  useEffect(() => { pushRecent(meta.id); setFav(isFavorite(meta.id)); }, [meta.id]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: meta.name,
    description: meta.description,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0' },
    url: `https://utility-platform-7ng.pages.dev/tools/${meta.id}`,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <nav className="text-sm text-slate-500 flex items-center gap-1 mb-4" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-blue-600 focus-visible:ring-2 ring-blue-500 rounded">Home</Link>
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
          {cat && <Link to={`/category/${cat.id}`} className="hover:text-blue-600 focus-visible:ring-2 ring-blue-500 rounded">{cat.name}</Link>}
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
          <span className="text-slate-800 dark:text-slate-200" aria-current="page">{meta.name}</span>
        </nav>
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-3xl font-bold">{meta.name}</h1>
          <button
            onClick={() => { toggleFavorite(meta.id); setFav(v => !v); }}
            className={`shrink-0 p-2 rounded-lg border focus-visible:ring-2 ring-blue-500 ${fav ? 'text-amber-500 border-amber-300 bg-amber-50 dark:bg-amber-950/30' : 'text-slate-400 border-slate-200 dark:border-slate-700 hover:text-amber-500'}`}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            aria-pressed={fav}
            title={fav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Star className="w-5 h-5" fill={fav ? 'currentColor' : 'none'} />
          </button>
        </div>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{meta.description}</p>
        {meta.privacyNote ? (
          <div className="mt-4 flex items-start gap-2 text-sm text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg px-3 py-2" role="note">
            <Shield className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{meta.privacyNote}</span>
          </div>
        ) : (
          <div className="mt-4 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-lg px-3 py-2">
            <Shield className="w-4 h-4" aria-hidden="true" /> Your files are processed locally in your browser and are not uploaded to our servers.
          </div>
        )}

        {meta.howTo && meta.howTo.length > 0 && (
          <section className="mt-6 p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <h2 className="font-semibold text-sm mb-2">How to use</h2>
            <ol className="list-decimal pl-5 text-sm space-y-1 text-slate-700 dark:text-slate-300">
              {meta.howTo.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
          </section>
        )}

        <section className="mt-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6" aria-label="Tool">
          {children}
        </section>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold mb-3">Related tools</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {related.map(t => (
                <Link key={t.id} to={`/tools/${t.id}`}
                  className="block p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 focus-visible:ring-2 ring-blue-500">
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
