import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 grid place-items-center py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold">404</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Page not found.</p>
          <Link to="/" className="inline-block mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg">Back to home</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
