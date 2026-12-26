import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, Star } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ToolCard from '../components/ToolCard';
import { TOOLS } from '../registry/tools';
import { CATEGORIES } from '../registry/categories';
import { AUDIENCES } from '../registry/audiences';
import { TOOL_TYPES } from '../registry/toolTypes';
import { toolsInAudience, toolsOfType } from '../registry/toolMeta';
import { getRecents, getFavorites } from '../hooks/useRecents';
import { useSEO } from '../hooks/useSEO';

export default function Home() {
  useSEO('UtilityHub — Free Online Tools', 'Free, private, browser-based utilities for images, PDFs, developers, calculations and more.');
  const [q, setQ] = useState('');
  const [recents, setRecents] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  useEffect(() => { setRecents(getRecents()); setFavorites(getFavorites()); }, []);
  const popular = TOOLS.filter(t => t.popular).slice(0, 6);
  const recentTools = recents.map(id => TOOLS.find(t => t.id === id)).filter(Boolean) as typeof TOOLS;
  const favTools = favorites.map(id => TOOLS.find(t => t.id === id)).filter(Boolean) as typeof TOOLS;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="border-b border-slate-200 dark:border-slate-800 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Free tools that run in your browser</h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              No uploads. No accounts. No tracking. Just fast, private utilities.
            </p>
            <form action="/search" className="mt-8 max-w-xl mx-auto relative" role="search">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" aria-hidden="true" />
              <label htmlFor="home-search" className="sr-only">Search tools</label>
              <input id="home-search" name="q" value={q} onChange={e => setQ(e.target.value)}
                placeholder="Search tools... (e.g. resize image, merge pdf, JSON)"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </form>
            <p className="mt-3 text-sm text-slate-500">Tip: press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">Ctrl/⌘ K</kbd> anywhere to jump to a tool.</p>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
          {favTools.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><Star className="w-5 h-5 text-amber-500" aria-hidden="true" /> Favorites</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {favTools.map(t => <ToolCard key={t.id} tool={t} />)}
              </div>
            </section>
          )}

          {recentTools.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-slate-500" aria-hidden="true" /> Recently used</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {recentTools.map(t => <ToolCard key={t.id} tool={t} />)}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-xl font-semibold mb-4">Popular tools</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {popular.map(t => <ToolCard key={t.id} tool={t} />)}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">Browse by category</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map(c => {
                const count = TOOLS.filter(t => t.category === c.id).length;
                return (
                  <Link key={c.id} to={`/category/${c.id}`}
                    className="group block p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 focus-visible:ring-2 ring-blue-500">
                    <div className="text-2xl mb-2" aria-hidden="true">{c.icon}</div>
                    <h3 className="font-semibold group-hover:text-blue-600">{c.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{c.description}</p>
                    <div className="text-xs text-slate-500 mt-2">{count} tools</div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* NEW: For you (audience divider) */}
          <section>
            <h2 className="text-xl font-semibold mb-1">👥 Who is this for?</h2>
            <p className="text-sm text-slate-500 mb-4">Browse tools tailored to your profession or study level</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {AUDIENCES.map(a => {
                const count = toolsInAudience(a.id).length;
                return (
                  <Link key={a.id} to={`/for/${a.id}`}
                    className="group block p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 focus-visible:ring-2 ring-blue-500">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl" aria-hidden="true">{a.emoji}</span>
                      <div className="flex-1">
                        <div className="font-semibold group-hover:text-blue-600">{a.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{a.tagline}</div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{a.description}</p>
                        <div className="text-xs text-slate-500 mt-2">{count} tool{count !== 1 ? 's' : ''}</div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* NEW: Browse by type (type divider) */}
          <section>
            <h2 className="text-xl font-semibold mb-1">⚡ Browse by type</h2>
            <p className="text-sm text-slate-500 mb-4">Filter tools by what they do</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {TOOL_TYPES.map(t => {
                const count = toolsOfType(t.id).length;
                return (
                  <Link key={t.id} to={`/type/${t.id}`}
                    className="group flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 focus-visible:ring-2 ring-blue-500">
                    <span className="text-2xl" aria-hidden="true">{t.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium group-hover:text-blue-600 truncate">{t.name}</div>
                      <div className="text-xs text-slate-500">{count} tool{count !== 1 ? 's' : ''}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">All tools</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TOOLS.map(t => <ToolCard key={t.id} tool={t} />)}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
