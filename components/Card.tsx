import React from 'react';
import { twMerge } from 'tailwind-merge';

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={twMerge('rounded-2xl bg-white shadow-soft border border-slate-100 p-4', className)}>
      {children}
    </div>
  );
}
