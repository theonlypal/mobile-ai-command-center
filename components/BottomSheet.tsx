'use client';

import React, { useEffect } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

export function BottomSheet({ open, onClose, children, title }: Props) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className={twMerge('fixed inset-0 z-50 transition', open ? 'pointer-events-auto' : 'pointer-events-none')}>
      <div
        className={twMerge(
          'absolute inset-0 bg-slate-900/40 transition-opacity',
          open ? 'opacity-100' : 'opacity-0'
        )}
        onClick={onClose}
      />
      <div
        className={twMerge(
          'absolute inset-x-0 bottom-0 transform transition-transform duration-300',
          open ? 'translate-y-0' : 'translate-y-full'
        )}
      >
        <div className="mx-auto w-full max-w-xl rounded-t-3xl bg-white p-4 shadow-2xl">
          <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-slate-200" />
          {title && <h3 className="mb-3 text-lg font-semibold text-slate-900">{title}</h3>}
          {children}
        </div>
      </div>
    </div>
  );
}
