'use client';

import { useEffect, useState } from 'react';
import { TopBar } from '@/components/TopBar';
import { Button } from '@/components/Button';
import { clearAll } from '@/lib/storage';
import { useToast } from '@/components/Toast';

export default function SettingsPage() {
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const { notify } = useToast();

  useEffect(() => {
    fetch('/api/ai')
      .then((res) => res.json())
      .then((data) => setAiConfigured(Boolean(data.configured)))
      .catch(() => setAiConfigured(false));
  }, []);

  const handleClear = async () => {
    if (!confirm('Clear all local data?')) return;
    await clearAll();
    notify('Data cleared');
  };

  return (
    <div className="flex-1 pb-16">
      <TopBar title="Settings" />
      <main className="space-y-6 px-4 pb-8">
        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">AI Settings</h3>
          <p className="text-sm text-slate-600">Unified key for workflows</p>
          <div className="mt-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
            {aiConfigured === null ? 'Checking…' : aiConfigured ? 'AI_API_KEY detected on server' : 'AI_API_KEY missing'}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">PWA</h3>
          <p className="text-sm text-slate-600">Add to Home Screen for full-screen experience.</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li>iOS Safari: Share → Add to Home Screen.</li>
            <li>Android Chrome: Menu → Add to Home Screen.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm space-y-2">
          <h3 className="text-base font-semibold text-slate-900">Data</h3>
          <p className="text-sm text-slate-600">Local-only storage for captures and artifacts.</p>
          <Button variant="secondary" onClick={handleClear}>
            Clear local data
          </Button>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">About</h3>
          <p className="text-sm text-slate-600">Mobile AI Command Center v1.0.0</p>
        </section>
      </main>
    </div>
  );
}
