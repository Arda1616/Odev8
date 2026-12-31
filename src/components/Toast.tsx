"use client";

import { createContext, useCallback, useContext, useState } from "react";

type Toast = { id: number; text: string; ok: boolean };

const ToastContext = createContext<(text: string, ok?: boolean) => void>(() => {});
export const useToast = () => useContext(ToastContext);

let nextId = 0;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback((text: string, ok = true) => {
    const id = ++nextId;
    setToasts((list) => [...list, { id, text, ok }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3500);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" className="fixed bottom-4 right-4 z-30 space-y-2">
        {toasts.map((t) => (
          <div key={t.id} className={`rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg ${t.ok ? "bg-slate-900" : "bg-rose-600"}`}>
            {t.text}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
