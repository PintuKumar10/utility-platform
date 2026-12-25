export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-slate-600 dark:text-slate-400">
        <p>All tools run entirely in your browser. Your files are never uploaded.</p>
        <p className="mt-2">© {new Date().getFullYear()} UtilityHub</p>
      </div>
    </footer>
  );
}
