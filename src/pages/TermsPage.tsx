import Header from '../components/Header';
import Footer from '../components/Footer';
import { useSEO } from '../hooks/useSEO';

export default function TermsPage() {
  useSEO('Terms of Use — UtilityHub', 'Terms and conditions for using UtilityHub.');
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold">Terms of Use</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: 2026-12-26</p>
        <div className="mt-6 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-6">
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Use at your own risk</h2>
            <p className="mt-2">UtilityHub is provided “as is” without warranties. Verify important outputs before using them for legal, financial, medical, tax, or production decisions.</p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Your responsibility</h2>
            <p className="mt-2">You are responsible for the files and content you process and for ensuring you have the right to use them.</p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Availability and changes</h2>
            <p className="mt-2">Tools may change, be removed, or have limitations depending on browser support and device resources.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
