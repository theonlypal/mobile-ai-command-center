'use client';

import React from 'react';
import { twMerge } from 'tailwind-merge';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { size?: 'sm' | 'md' };

export function IconButton({ className, size = 'md', ...props }: Props) {
  const sizing = size === 'sm' ? 'p-2' : 'p-3';
  return (
    <button
      className={twMerge(
        'rounded-full bg-white/80 backdrop-blur border border-emerald-50 text-slate-700 shadow-soft transition active:scale-95',
        sizing,
        className
      )}
      {...props}
    />
  );
}
