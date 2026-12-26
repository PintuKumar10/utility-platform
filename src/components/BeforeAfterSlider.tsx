import { useRef, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

interface Props {
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  initialPosition?: number;
}

export default function BeforeAfterSlider({ before, after, beforeAlt = 'Before', afterAlt = 'After', initialPosition = 50 }: Props) {
  const [pos, setPos] = useState(initialPosition);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromPointer = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromPointer(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return;
    updateFromPointer(e.clientX);
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') { setPos(p => Math.max(0, p - 5)); e.preventDefault(); }
    if (e.key === 'ArrowRight') { setPos(p => Math.min(100, p + 5)); e.preventDefault(); }
    if (e.key === 'Home') { setPos(0); e.preventDefault(); }
    if (e.key === 'End') { setPos(100); e.preventDefault(); }
  };

  return (
    <div ref={containerRef} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onKeyDown={onKeyDown}
      tabIndex={0} role="slider" aria-label="Comparison slider" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
      className="relative select-none cursor-ew-resize outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded overflow-hidden">
      <img src={after} alt={afterAlt} className="w-full h-auto block pointer-events-none" draggable={false} />
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={beforeAlt} className="w-full h-auto block" draggable={false} />
      </div>
      <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)] pointer-events-none" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center">
          <ChevronsLeftRight className="w-4 h-4 text-slate-700" />
        </div>
      </div>
      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 text-white text-xs font-medium pointer-events-none">{beforeAlt}</span>
      <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/60 text-white text-xs font-medium pointer-events-none">{afterAlt}</span>
    </div>
  );
}
