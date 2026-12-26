import Header from '../components/Header';
import Footer from '../components/Footer';
import { useSEO } from '../hooks/useSEO';

export default function ContactPage() {
  useSEO('Contact — UtilityHub', 'How to report issues or request features.');
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold">Contact</h1>
        <div className="mt-6 space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-6">
          <p>UtilityHub is a static, browser-based tool site. There is no contact form backend.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Bug reports / feature requests:</strong> open an issue on the project&apos;s GitHub repository.</li>
            <li><strong>Privacy questions:</strong> see the <a className="text-blue-600 hover:underline" href="/privacy">Privacy Policy</a>.</li>
            <li><strong>Tool behavior questions:</strong> include the tool name, browser, device, and a sample input/file if possible.</li>
          </ul>
          <p className="text-slate-500">Repository: <a className="text-blue-600 hover:underline" href="https://github.com/PintuKumar10/utility-platform" target="_blank" rel="noreferrer">github.com/PintuKumar10/utility-platform</a></p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
