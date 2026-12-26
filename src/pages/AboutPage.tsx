import Header from '../components/Header';
import Footer from '../components/Footer';
import { useSEO } from '../hooks/useSEO';
import { TOOLS } from '../registry/tools';

export default function AboutPage() {
  useSEO('About — UtilityHub', 'What UtilityHub is and how it works.');
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold">About UtilityHub</h1>
        <div className="mt-6 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-6">
          <p>
            UtilityHub is a collection of <strong>{TOOLS.length}</strong> free browser-based tools for images, PDFs, developers,
            calculations, text, and everyday tasks.
          </p>
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">How it works</h2>
            <p className="mt-2">
              Most tools run locally in your browser. You select a file or enter text, the tool processes it on your device,
              and you download or copy the result. No account is required.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Why local-first</h2>
            <p className="mt-2">
              Local processing is faster for many tasks and reduces unnecessary file uploads. It also makes the privacy model simpler:
              for most tools, your data stays on your device.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Limitations</h2>
            <p className="mt-2">
              Browser-based tools have limits (memory, large files, browser support). Some features have explicit notes in the UI,
              such as speech recognition and OCR model downloads. See the project report for implementation details.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
