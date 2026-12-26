import { createContext, useContext, useState, ReactNode, useCallback } from 'react';

type ToastType = 'ok' | 'err';
type Push = (msg: string, type?: ToastType) => void;
const Ctx = createContext<Push>(() => {});

export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: ToastType }[]>([]);
  const push = useCallback((msg: string, type: ToastType = 'ok') => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, []);
  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="fixed bottom-4 right-4 space-y-2 z-50" aria-live="polite" aria-atomic="true">
        {toasts.map(t => (
          <div key={t.id} role={t.type === 'err' ? 'alert' : 'status'}
            className={`px-4 py-2 rounded-lg shadow-lg text-sm ${t.type === 'err' ? 'bg-red-600 text-white' : 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'}`}>
            {t.msg}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
