'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { twMerge } from 'tailwind-merge';

type ToastMessage = { id: string; title: string; variant?: 'default' | 'error' };

type ToastContextValue = {
  notify: (title: string, variant?: 'default' | 'error') => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  const remove = useCallback((id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const notify = useCallback((title: string, variant: 'default' | 'error' = 'default') => {
    const id = crypto.randomUUID();
    setMessages((prev) => [...prev, { id, title, variant }]);
    setTimeout(() => remove(id), 2800);
  }, [remove]);

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-24 left-0 right-0 z-50 mx-auto flex max-w-xl flex-col gap-2 px-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={twMerge(
              'rounded-xl border px-4 py-3 text-sm shadow-lg backdrop-blur',
              msg.variant === 'error'
                ? 'border-red-200 bg-red-50 text-red-700'
                : 'border-emerald-100 bg-white text-slate-800'
            )}
          >
            {msg.title}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
