import { Link } from 'react-router-dom';
import { Wrench } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
          <Wrench className="w-5 h-5 text-blue-600" /> UtilityHub
        </Link>
        <div className="flex items-center gap-2">
          <nav className="hidden sm:flex items-center gap-4 text-sm">
            <Link to="/search" className="hover:text-blue-600">Search</Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
