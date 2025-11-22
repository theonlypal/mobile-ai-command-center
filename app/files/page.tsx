'use client';

import { useEffect, useMemo, useState } from 'react';
import { TopBar } from '@/components/TopBar';
import { Item } from '@/lib/types';
import { getAllItems, saveItem } from '@/lib/storage';
import { TagPill } from '@/components/TagPill';
import { ItemList } from '@/components/ItemList';
import { Input } from '@/components/Input';

const filters = ['all', 'text', 'pdf', 'image'] as const;

type Filter = (typeof filters)[number];

export default function FilesPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    getAllItems().then(setItems);
  }, []);

  const filtered = useMemo(() => {
    return items
      .filter((item) => (filter === 'all' ? true : item.type === filter))
      .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()));
  }, [items, filter, search]);

  const toggleStar = async (item: Item) => {
    const updated = { ...item, starred: !item.starred, updatedAt: new Date().toISOString() };
    await saveItem(updated);
    setItems((prev) => prev.map((i) => (i.id === item.id ? updated : i)));
  };

  return (
    <div className="flex-1 pb-16">
      <TopBar title="Files" />
      <main className="space-y-4 px-4 pb-8">
        <Input
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <TagPill key={f} label={f === 'all' ? 'All' : f.toUpperCase()} active={filter === f} onClick={() => setFilter(f)} />
          ))}
        </div>
        <ItemList items={filtered} onToggleStar={toggleStar} />
      </main>
    </div>
  );
}
