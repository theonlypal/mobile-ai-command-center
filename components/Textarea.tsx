'use client';

import React from 'react';
import { twMerge } from 'tailwind-merge';

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string };

export function Textarea({ label, className, ...props }: Props) {
  return (
    <label className="w-full space-y-2 text-sm font-medium text-slate-700">
      {label && <span className="block">{label}</span>}
      <textarea
        className={twMerge(
          'w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-base shadow-inner shadow-slate-100 focus:border-emerald-400 min-h-[140px] resize-y',
          className
        )}
        {...props}
      />
    </label>
  );
}
