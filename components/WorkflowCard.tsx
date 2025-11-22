import React from 'react';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { Workflow } from '@/utils/workflows';

export function WorkflowCard({ workflow }: { workflow: Workflow }) {
  const Icon = (Icons as any)[workflow.icon] ?? Icons.Zap;
  return (
    <Link
      href={`/workflows/${workflow.id}`}
      className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-primary">
        <Icon size={24} />
      </div>
      <div className="flex-1">
        <div className="text-base font-semibold text-slate-900">{workflow.name}</div>
        <p className="text-sm text-slate-500">{workflow.description}</p>
      </div>
    </Link>
  );
}
