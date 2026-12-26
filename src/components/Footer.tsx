import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-slate-600 dark:text-slate-400">
        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-4">
          <Link to="/about" className="hover:text-blue-600 focus-visible:ring-2 ring-blue-500 rounded">About</Link>
          <Link to="/privacy" className="hover:text-blue-600 focus-visible:ring-2 ring-blue-500 rounded">Privacy</Link>
          <Link to="/terms" className="hover:text-blue-600 focus-visible:ring-2 ring-blue-500 rounded">Terms</Link>
          <Link to="/contact" className="hover:text-blue-600 focus-visible:ring-2 ring-blue-500 rounded">Contact</Link>
          <a href="https://github.com/PintuKumar10/utility-platform" target="_blank" rel="noreferrer" className="hover:text-blue-600 focus-visible:ring-2 ring-blue-500 rounded">GitHub</a>
        </div>
        <p>UtilityHub — free browser-based utilities. Your files stay on your device for most tools; tools with exceptions show a notice.</p>
        <p className="mt-2">© {new Date().getFullYear()} UtilityHub</p>
      </div>
    </footer>
  );
}
