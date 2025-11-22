'use client';

import { useEffect, useState } from 'react';
import { TopBar } from '@/components/TopBar';
import { Button } from '@/components/Button';
import { Item } from '@/lib/types';
import { getAllItems } from '@/lib/storage';
import { ItemList } from '@/components/ItemList';
import { workflows } from '@/utils/workflows';
import { UniversalInputSheet } from '@/components/UniversalInputSheet';
import { useToast } from '@/components/Toast';

export default function HomePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const { notify } = useToast();

  useEffect(() => {
    getAllItems().then((res) => setItems(res.slice(0, 5)));
  }, [sheetOpen]);

  const shortcuts = workflows.slice(0, 4);

  return (
    <div className="flex-1 pb-16">
      <TopBar title="Command Center" />
      <main className="space-y-6 px-4 pb-6">
        <div className="rounded-2xl bg-gradient-to-r from-emerald-100 via-white to-emerald-50 p-4 shadow-inner shadow-emerald-100">
          <h2 className="text-lg font-semibold text-slate-900">Capture instantly</h2>
          <p className="text-sm text-slate-600">Drop in text, images, or PDFs and let workflows do the work.</p>
          <Button className="mt-4" fullWidth onClick={() => setSheetOpen(true)}>
            New Capture
          </Button>
        </div>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">Shortcuts</h3>
            <span className="text-xs text-slate-500">AI workflows</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {shortcuts.map((wf) => (
              <div key={wf.id} className="rounded-xl border border-slate-100 bg-white p-3 text-sm font-semibold text-slate-800">
                {wf.name}
                <p className="text-xs font-normal text-slate-500">{wf.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">Recent items</h3>
            <button
              className="text-sm text-primary"
              onClick={async () => {
                const all = await getAllItems();
                setItems(all.slice(0, 5));
                notify('Refreshed');
              }}
            >
              Refresh
            </button>
          </div>
          <ItemList items={items} />
        </section>
      </main>
      <UniversalInputSheet openExternal={sheetOpen} onOpenChange={setSheetOpen} />
    </div>
  );
}
