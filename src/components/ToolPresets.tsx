interface Preset { label: string; values: Record<string, any>; }
export default function ToolPresets({ presets, onSelect, label = 'Presets' }: { presets: Preset[]; onSelect: (values: Record<string, any>) => void; label?: string; }) {
  if (!presets.length) return null;
  return (
    <div>
      <div className="text-sm font-medium mb-2">{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {presets.map(p => (
          <button key={p.label} type="button" onClick={() => onSelect(p.values)}
            className="px-2.5 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600">
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
