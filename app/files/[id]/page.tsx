'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TopBar } from '@/components/TopBar';
import { Item } from '@/lib/types';
import { getItem, saveItem, deleteItem } from '@/lib/storage';
import { Button } from '@/components/Button';
import { Textarea } from '@/components/Textarea';
import { Input } from '@/components/Input';
import { workflows } from '@/utils/workflows';
import { useToast } from '@/components/Toast';
import { formatDate } from '@/utils/format';
import { jsPDF } from 'jspdf';

export default function FileDetail({ params }: { params: Promise<{ id: string }> }) {
  const [item, setItem] = useState<Item | null>(null);
  const [loadingItem, setLoadingItem] = useState(true);
  const [selectedWorkflow, setSelectedWorkflow] = useState('summarize');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { notify } = useToast();

  useEffect(() => {
    const load = async () => {
      const resolved = await Promise.resolve(params);
      const fetched = await getItem(resolved.id);
      setItem(fetched);
      setLoadingItem(false);
    };
    load();
  }, [params]);

  const artifacts = item?.artifacts || [];

  const updateItem = async (updated: Item) => {
    await saveItem(updated);
    setItem(updated);
  };

  const handleRunWorkflow = async () => {
    if (!item) return;
    setLoading(true);
    try {
      const wf = workflows.find((w) => w.id === selectedWorkflow)!;
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: wf.task, inputText: item.content }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed');
      const artifactKind =
        wf.id === 'createPdf'
          ? 'pdf'
          : wf.id === 'email'
          ? 'emailDraft'
          : wf.id === 'rewrite'
          ? 'rewrite'
          : wf.id === 'tasks'
          ? 'tasks'
          : 'summary';
      const updated: Item = {
        ...item,
        updatedAt: new Date().toISOString(),
        artifacts: [
          ...(item.artifacts || []),
          { id: crypto.randomUUID(), kind: artifactKind, label: wf.name, content: data.result },
        ],
        content: artifactKind === 'rewrite' ? data.result : item.content,
      };
      await updateItem(updated);
      notify('Workflow added');
    } catch (err: any) {
      notify(err.message || 'Workflow failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!item) return;
    await navigator.clipboard.writeText(item.content);
    notify('Copied to clipboard');
  };

  const handleDownloadPdf = async (content: string) => {
    const doc = new jsPDF();
    doc.text(content, 10, 10, { maxWidth: 180 });
    doc.save(`${item?.title || 'output'}.pdf`);
  };

  const handleDelete = async () => {
    if (!item) return;
    await deleteItem(item.id);
    notify('Item deleted');
    router.push('/files');
  };

  if (loadingItem) {
    return (
      <div className="flex-1 pb-16">
        <TopBar title="Item" hrefBack="/files" />
        <div className="px-4 py-8 text-sm text-slate-600">Loading…</div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex-1 pb-16">
        <TopBar title="Item" hrefBack="/files" />
        <div className="px-4 py-8 text-sm text-slate-600">Item not found.</div>
      </div>
    );
  }

  return (
    <div className="flex-1 pb-16">
      <TopBar title={item.title} hrefBack="/files" />
      <main className="space-y-4 px-4 pb-8">
        <div className="space-y-2">
          <Input
            label="Title"
            value={item.title}
            onChange={(e) => updateItem({ ...item, title: e.target.value, updatedAt: new Date().toISOString() })}
          />
          <p className="text-xs text-slate-500">Created {formatDate(item.createdAt)}</p>
        </div>
        <Textarea
          label="Content"
          value={item.content}
          onChange={(e) => updateItem({ ...item, content: e.target.value, updatedAt: new Date().toISOString() })}
        />
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={handleCopy}>
            Copy text
          </Button>
          {artifacts.find((a) => a.kind === 'pdf') && (
            <Button
              variant="secondary"
              onClick={() => handleDownloadPdf(artifacts.find((a) => a.kind === 'pdf')!.content)}
            >
              Download PDF
            </Button>
          )}
          <Button variant="ghost" onClick={handleDelete}>
            Delete
          </Button>
        </div>

        <div className="space-y-2 rounded-2xl border border-slate-100 bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Run another workflow</h3>
              <p className="text-sm text-slate-500">Reuse the content to generate more artifacts.</p>
            </div>
          </div>
          <select
            className="w-full rounded-xl border border-slate-200 px-3 py-3 text-base"
            value={selectedWorkflow}
            onChange={(e) => setSelectedWorkflow(e.target.value)}
          >
            {workflows.map((wf) => (
              <option key={wf.id} value={wf.id}>
                {wf.name}
              </option>
            ))}
          </select>
          <Button onClick={handleRunWorkflow} disabled={loading}>
            {loading ? 'Running…' : 'Run workflow'}
          </Button>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-semibold text-slate-900">Artifacts</h3>
          {artifacts.length === 0 && <p className="text-sm text-slate-500">No outputs yet.</p>}
          {artifacts.map((artifact) => (
            <div key={artifact.id} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-slate-800">{artifact.label}</div>
                <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold capitalize text-emerald-700">
                  {artifact.kind}
                </span>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{artifact.content}</p>
              {artifact.kind === 'pdf' && (
                <Button className="mt-2" variant="secondary" onClick={() => handleDownloadPdf(artifact.content)}>
                  Download artifact
                </Button>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
