import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ToolCard from '../components/ToolCard';
import { TOOLS } from '../registry/tools';
import { CATEGORIES } from '../registry/categories';
import { useSEO } from '../hooks/useSEO';

export default function Home() {
  useSEO('UtilityHub — Free Online Tools', 'Free, private, browser-based utilities for images, PDFs, developers, calculations and more.');
  const [q, setQ] = useState('');
  const popular = TOOLS.filter(t => t.popular).slice(0, 6);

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
            <form onSubmit={e => { e.preventDefault(); if (q.trim()) window.location.href = `/search?q=${encodeURIComponent(q)}`; }}
              className="mt-8 flex max-w-xl mx-auto gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={q} onChange={e => setQ(e.target.value)}
                  placeholder="Search tools (e.g. resize, json, pdf)..."
                  className="w-full pl-9 pr-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </form>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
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
                    className="block p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500">
                    <div className="font-semibold">{c.name}</div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{c.description}</p>
                    <div className="text-xs text-slate-500 mt-2">{count} tool{count !== 1 ? 's' : ''}</div>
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
