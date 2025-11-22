import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface Props {
  title: string;
  hrefBack?: string;
  actions?: React.ReactNode;
}

export function TopBar({ title, hrefBack, actions }: Props) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between bg-gradient-to-b from-white to-white/70 px-4 py-4 backdrop-blur">
      <div className="flex items-center gap-3">
        {hrefBack && (
          <Link href={hrefBack} className="rounded-full border border-slate-200 bg-white p-2">
            <ArrowLeft size={18} />
          </Link>
        )}
        <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
      </div>
      {actions}
    </header>
  );
}
