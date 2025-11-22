'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { TopBar } from '@/components/TopBar';
import { workflowById } from '@/utils/workflows';
import { Textarea } from '@/components/Textarea';
import { Button } from '@/components/Button';
import { saveItem } from '@/lib/storage';
import { Item } from '@/lib/types';
import { useToast } from '@/components/Toast';

export default function WorkflowDetail({ params }: { params: Promise<{ id: string }> }) {
  const [workflowId, setWorkflowId] = useState<string | null>(null);
  const [loadingParams, setLoadingParams] = useState(true);
  useEffect(() => {
    Promise.resolve(params).then((resolved) => {
      setWorkflowId(resolved.id);
      setLoadingParams(false);
    });
  }, [params]);
  const workflow = workflowId ? workflowById(workflowId) : null;
  const router = useRouter();
  const { notify } = useToast();
  const [input, setInput] = useState('');
  const [tone, setTone] = useState('Balanced');
  const [recipient, setRecipient] = useState('Friend');
  const [loading, setLoading] = useState(false);

  if (loadingParams) {
    return (
      <div className="flex-1 pb-16">
        <TopBar title="Workflow" hrefBack="/workflows" />
        <div className="px-4 py-8 text-sm text-slate-600">Loading…</div>
      </div>
    );
  }

  if (!workflow) {
    return (
      <div className="flex-1 pb-16">
        <TopBar title="Workflow" hrefBack="/workflows" />
        <div className="px-4 py-8 text-sm text-slate-600">Workflow not found.</div>
      </div>
    );
  }

  const handleRun = async () => {
    if (!input.trim()) return notify('Add some text first', 'error');
    try {
      setLoading(true);
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          task: workflow.task,
          inputText: input,
          metadata: workflow.id === 'email' ? { tone, recipient } : workflow.id === 'rewrite' ? { tone } : undefined,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed');
      const now = new Date().toISOString();
      const artifactKind =
        workflow.id === 'createPdf'
          ? 'pdf'
          : workflow.id === 'email'
          ? 'emailDraft'
          : workflow.id === 'rewrite'
          ? 'rewrite'
          : workflow.id === 'tasks'
          ? 'tasks'
          : 'summary';
      const item: Item = {
        id: crypto.randomUUID(),
        title: `${workflow.name} result`,
        type: 'text',
        source: 'pasted',
        content: data.result,
        rawPayload: { input },
        starred: false,
        createdAt: now,
        updatedAt: now,
        artifacts: [
          { id: crypto.randomUUID(), kind: artifactKind, label: workflow.name, content: data.result },
        ],
      };
      await saveItem(item);
      notify('Workflow completed');
      router.push(`/files/${item.id}`);
    } catch (err: any) {
      notify(err.message || 'Workflow failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 pb-16">
      <TopBar title={workflow.name} hrefBack="/workflows" />
      <main className="space-y-4 px-4 pb-8">
        <p className="text-sm text-slate-600">{workflow.description}</p>
        <Textarea
          label="Input"
          placeholder="Paste source text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        {workflow.id === 'email' && (
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm font-medium text-slate-700">
              For
              <select
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              >
                {['Friend', 'Boss', 'Client'].map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-slate-700">
              Tone
              <select
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
              >
                {['Formal', 'Casual', 'Apologetic', 'Persuasive'].map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </label>
          </div>
        )}
        {workflow.id === 'rewrite' && (
          <label className="text-sm font-medium text-slate-700">
            Tone
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            >
              {['Balanced', 'Friendly', 'Concise', 'Enthusiastic'].map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </label>
        )}
        <Button onClick={handleRun} disabled={loading}>
          {loading ? 'Running…' : workflow.primaryActionLabel}
        </Button>
      </main>
    </div>
  );
}
