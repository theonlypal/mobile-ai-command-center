'use client';

import { twMerge } from 'tailwind-merge';
import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
};

export function Button({
  className,
  variant = 'primary',
  fullWidth,
  ...props
}: ButtonProps) {
  const base = 'px-4 py-3 rounded-xl text-sm font-semibold transition active:scale-[0.99] flex items-center justify-center gap-2';
  const styles: Record<typeof variant, string> = {
    primary: 'bg-primary text-white shadow-soft hover:bg-emerald-700',
    secondary: 'bg-white text-primary border border-emerald-100 hover:bg-emerald-50',
    ghost: 'bg-transparent text-primary hover:bg-emerald-50',
  } as const;
  return (
    <button
      className={twMerge(base, styles[variant], fullWidth ? 'w-full' : '', className)}
      {...props}
    />
  );
}
