'use client';

import Link from 'next/link';
import { Star } from 'lucide-react';
import { Item } from '@/lib/types';
import { formatDate } from '@/utils/format';

interface Props {
  items: Item[];
  onToggleStar?: (item: Item) => void;
}

export function ItemList({ items, onToggleStar }: Props) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <Link
          key={item.id}
          href={`/files/${item.id}`}
          className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
        >
          <div>
            <div className="text-base font-semibold text-slate-900">{item.title}</div>
            <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
              <span className="rounded-full bg-emerald-50 px-2 py-1 font-medium text-emerald-700">{item.type}</span>
              <span>{formatDate(item.createdAt)}</span>
            </div>
          </div>
          {onToggleStar && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onToggleStar(item);
              }}
              className="text-amber-400"
            >
              <Star fill={item.starred ? '#fbbf24' : 'transparent'} strokeWidth={2} />
            </button>
          )}
        </Link>
      ))}
      {items.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
          No items yet. Capture something new.
        </div>
      )}
    </div>
  );
}
