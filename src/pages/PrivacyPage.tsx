import Header from '../components/Header';
import Footer from '../components/Footer';
import { useSEO } from '../hooks/useSEO';

export default function PrivacyPage() {
  useSEO('Privacy Policy — UtilityHub', 'How UtilityHub handles your data.');
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: 2026-12-26</p>

        <div className="mt-6 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-6">
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Summary</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>No account is required.</li>
              <li>We do not ask for your name, email address, or personal profile.</li>
              <li>Most tools process files locally in your browser.</li>
              <li>We do not run analytics or ad-tracking scripts in this app.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">How files are handled</h2>
            <p className="mt-2">
              For most tools, files you select are read by your browser, processed locally using JavaScript/Web APIs/WebAssembly,
              and turned into a result you can download. Your original file is not uploaded to a UtilityHub backend because there is no
              file-processing backend.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Local storage</h2>
            <p className="mt-2">The site may store small preferences on your device (localStorage), such as:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Theme preference (light/dark)</li>
              <li>Recently used tools and favorites</li>
              <li>Optional drafts you choose to keep while editing</li>
            </ul>
            <p className="mt-2">This data stays in your browser unless you clear it.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Important exceptions</h2>
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li>
                <strong>Speech to Text:</strong> uses your browser&apos;s built-in speech recognizer. In some browsers (notably Chrome),
                audio may be sent to the browser vendor&apos;s speech service for transcription. This is a browser feature, not a UtilityHub server.
              </li>
              <li>
                <strong>OCR:</strong> your image is processed locally, but the OCR language model may be downloaded on first use
                (e.g. from a model CDN) and then cached by your browser.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Contact</h2>
            <p className="mt-2">For privacy questions, see the <a className="text-blue-600 hover:underline" href="/contact">Contact page</a>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
