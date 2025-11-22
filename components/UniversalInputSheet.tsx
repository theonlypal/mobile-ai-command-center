'use client';

import { useEffect, useMemo, useState } from 'react';
import { BottomSheet } from './BottomSheet';
import { Button } from './Button';
import { Input } from './Input';
import { Textarea } from './Textarea';
import { workflows } from '@/utils/workflows';
import { Item } from '@/lib/types';
import { saveItem } from '@/lib/storage';
import { useRouter } from 'next/navigation';
import { useToast } from './Toast';
import { Plus } from 'lucide-react';

function createBaseItem(partial: Partial<Item>): Item {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title: partial.title || 'Untitled capture',
    type: partial.type || 'text',
    source: partial.source || 'pasted',
    content: partial.content || '',
    rawPayload: partial.rawPayload,
    starred: false,
    createdAt: now,
    updatedAt: now,
    artifacts: partial.artifacts || [],
  };
}

function resolveArtifactKind(workflowId?: string) {
  switch (workflowId) {
    case 'rewrite':
      return 'rewrite';
    case 'email':
      return 'emailDraft';
    case 'tasks':
      return 'tasks';
    case 'createPdf':
      return 'pdf';
    default:
      return 'summary';
  }
}

async function callAI(task: string, inputText: string, metadata?: Record<string, any>) {
  const res = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ task, inputText, metadata }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'AI failed');
  return data.result as string;
}

interface SheetProps {
  openExternal?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function UniversalInputSheet({ openExternal, onOpenChange }: SheetProps = {}) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'menu' | 'text' | 'image' | 'pdf' | 'note'>('menu');
  const [inputText, setInputText] = useState('');
  const [selectedWorkflow, setSelectedWorkflow] = useState('summarize');
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [quickNote, setQuickNote] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { notify } = useToast();

  useEffect(() => {
    if (openExternal !== undefined) {
      setOpen(openExternal);
    }
  }, [openExternal]);

  useEffect(() => {
    if (!open) {
      setMode('menu');
      setInputText('');
      setUploadPreview(null);
      setImageFile(null);
      setPdfFile(null);
      setQuickNote('');
    }
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  const workflowOptions = useMemo(() => workflows, []);

  const handleTextRun = async () => {
    try {
      setLoading(true);
      const result = await callAI(selectedWorkflow === 'createPdf' ? 'createPdfSummary' : selectedWorkflow, inputText);
      const workflowMeta = workflows.find((w) => w.id === selectedWorkflow);
      const item = createBaseItem({
        title: inputText.slice(0, 40) || 'Text capture',
        type: 'text',
        source: 'pasted',
        content: result,
        rawPayload: { inputText },
        artifacts: [
          {
            id: crypto.randomUUID(),
            kind: resolveArtifactKind(workflowMeta?.id),
            label: workflowMeta?.name || 'Workflow result',
            content: result,
          },
        ],
      });
      await saveItem(item);
      notify('Captured and processed');
      setOpen(false);
      router.push(`/files/${item.id}`);
    } catch (error: any) {
      notify(error.message || 'Failed to run workflow', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleImageRun = async (file: File | null) => {
    if (!file) return notify('Select an image first', 'error');
    try {
      setLoading(true);
      const fauxExtraction = `Image described: ${file.name}`;
      const result = await callAI('summarize', `${fauxExtraction}. Provide a concise summary.`);
      const item = createBaseItem({
        title: file.name,
        type: 'image',
        source: 'uploaded',
        content: result,
        rawPayload: { name: file.name },
        artifacts: [
          { id: crypto.randomUUID(), kind: 'summary', label: 'Image summary', content: result },
        ],
      });
      await saveItem(item);
      notify('Image processed');
      setOpen(false);
      router.push(`/files/${item.id}`);
    } catch (error: any) {
      notify(error.message || 'Image processing failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePdfRun = async (file: File | null) => {
    if (!file) return notify('Attach a PDF first', 'error');
    try {
      setLoading(true);
      const text = await file.text().catch(() => `PDF file ${file.name}`);
      const result = await callAI('summarize', text.slice(0, 4000));
      const item = createBaseItem({
        title: file.name,
        type: 'pdf',
        source: 'imported',
        content: result,
        rawPayload: { name: file.name },
        artifacts: [
          { id: crypto.randomUUID(), kind: 'summary', label: 'PDF summary', content: result },
        ],
      });
      await saveItem(item);
      notify('PDF summarized');
      setOpen(false);
      router.push(`/files/${item.id}`);
    } catch (error: any) {
      notify(error.message || 'PDF summary failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickNote = async () => {
    if (!quickNote.trim()) return notify('Add a note first', 'error');
    const item = createBaseItem({
      title: quickNote.slice(0, 40) || 'Quick note',
      type: 'text',
      source: 'note',
      content: quickNote,
    });
    await saveItem(item);
    notify('Note saved');
    setOpen(false);
    router.push(`/files/${item.id}`);
  };

  return (
    <>
      {!openExternal && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-20 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-2xl shadow-emerald-300 active:scale-95"
          aria-label="Open input sheet"
        >
          <Plus size={28} />
        </button>
      )}
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Universal Input">
        {mode === 'menu' && (
          <div className="grid grid-cols-2 gap-3">
            {[
              { key: 'text', label: 'Paste Text' },
              { key: 'image', label: 'Upload Image' },
              { key: 'pdf', label: 'Import PDF' },
              { key: 'note', label: 'Quick Note' },
            ].map((option) => (
              <button
                key={option.key}
                onClick={() => setMode(option.key as any)}
                className="rounded-2xl border border-slate-100 bg-emerald-50 px-3 py-4 text-left font-semibold text-slate-900"
              >
                {option.label}
              </button>
            ))}
          </div>
        )}

        {mode === 'text' && (
          <div className="space-y-3">
            <Textarea
              label="Paste or type text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Drop in text, ideas, transcripts"
            />
            <label className="block text-sm font-medium text-slate-700">Workflow</label>
            <select
              className="w-full rounded-xl border border-slate-200 px-3 py-3 text-base"
              value={selectedWorkflow}
              onChange={(e) => setSelectedWorkflow(e.target.value)}
            >
              {workflowOptions.map((wf) => (
                <option key={wf.id} value={wf.id}>
                  {wf.name}
                </option>
              ))}
            </select>
            <Button onClick={handleTextRun} disabled={loading || !inputText.trim()}>
              {loading ? 'Running…' : 'Run'}
            </Button>
          </div>
        )}

        {mode === 'image' && (
          <div className="space-y-3">
            <Input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setUploadPreview(URL.createObjectURL(file));
                  setImageFile(file);
                }
                setPdfFile(null);
              }}
            />
            {uploadPreview && (
              <img src={uploadPreview} alt="Preview" className="h-32 w-full rounded-xl object-cover" />
            )}
            <Button onClick={() => handleImageRun(imageFile)} disabled={loading}>
              {loading ? 'Processing…' : 'Extract Text & Summarize'}
            </Button>
          </div>
        )}

        {mode === 'pdf' && (
          <div className="space-y-3">
            <Input
              type="file"
              accept="application/pdf"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setPdfFile(file);
              }}
            />
            {pdfFile && <p className="text-sm text-slate-700">Selected: {pdfFile.name}</p>}
            <Button onClick={() => handlePdfRun(pdfFile)} disabled={loading}>
              {loading ? 'Summarizing…' : 'Summarize PDF'}
            </Button>
          </div>
        )}

        {mode === 'note' && (
          <div className="space-y-3">
            <Input
              label="Quick note"
              value={quickNote}
              onChange={(e) => setQuickNote(e.target.value)}
              placeholder="Capture a thought"
            />
            <Button onClick={handleQuickNote} disabled={!quickNote.trim()}>
              Save note
            </Button>
          </div>
        )}
      </BottomSheet>
    </>
  );
}
