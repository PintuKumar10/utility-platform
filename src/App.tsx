import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import { Suspense, useEffect } from 'react';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import SearchPage from './pages/SearchPage';
import NotFound from './pages/NotFound';
import AudiencePage from './pages/AudiencePage';
import TypePage from './pages/TypePage';
import PrivacyPage from './pages/PrivacyPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import ToolLayout from './components/ToolLayout';
import { ToastProvider } from './components/Toast';
import { ToolErrorBoundary } from './components/ToolErrorBoundary';
import { getTool } from './registry/tools';
import { toolComponents } from './registry/toolLoaders';

function ToolLoading() {
  return (
    <div className="space-y-3 animate-pulse" aria-busy="true" aria-label="Loading tool">
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
      <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded" />
      <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded" />
    </div>
  );
}

function ToolPage() {
  const { toolId } = useParams();
  const meta = getTool(toolId || '');
  const Comp = toolComponents[toolId || ''];
  if (!meta || !Comp) return <NotFound />;
  return (
    <ToolLayout meta={meta}>
      <ToolErrorBoundary>
        <Suspense fallback={<ToolLoading />}>
          <Comp />
        </Suspense>
      </ToolErrorBoundary>
    </ToolLayout>
  );
}

export default function App() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/for/:audienceId" element={<AudiencePage />} />
          <Route path="/type/:typeId" element={<TypePage />} />
          <Route path="/search" element={<SearchPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/terms" element={<TermsPage />} />
          <Route path="/tools/:toolId" element={<ToolPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
