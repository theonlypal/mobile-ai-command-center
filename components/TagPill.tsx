import React from 'react';
import { twMerge } from 'tailwind-merge';

type Props = { label: string; active?: boolean; onClick?: () => void };

export function TagPill({ label, active, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={twMerge(
        'px-3 py-2 rounded-full text-sm border transition',
        active ? 'bg-primary text-white border-primary' : 'bg-white text-slate-700 border-slate-200'
      )}
    >
      {label}
    </button>
  );
}
