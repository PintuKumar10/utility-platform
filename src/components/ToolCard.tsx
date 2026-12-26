import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ToolMeta } from '../registry/tools';
import { prefetchTool } from '../registry/toolLoaders';

export default function ToolCard({ tool }: { tool: ToolMeta }) {
  return (
    <Link to={`/tools/${tool.id}`}
      onMouseEnter={() => prefetchTool(tool.id)}
      onFocus={() => prefetchTool(tool.id)}
      className="group block p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors focus-visible:ring-2 ring-blue-500">
      <h3 className="font-medium group-hover:text-blue-600">{tool.name}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{tool.description}</p>
      <span className="text-xs text-blue-600 mt-3 inline-flex items-center gap-1">
        Open tool <ArrowRight className="w-3 h-3" aria-hidden="true" />
      </span>
    </Link>
  );
}
