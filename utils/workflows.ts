export type WorkflowTask = 'summarize' | 'rewrite' | 'email' | 'tasks' | 'createPdfSummary';

export interface Workflow {
  id: string;
  name: string;
  description: string;
  task: WorkflowTask;
  icon: string;
  primaryActionLabel: string;
}

export const workflows: Workflow[] = [
  {
    id: 'summarize',
    name: 'Summarize Anything',
    description: 'Turn dense text into a crisp summary.',
    task: 'summarize',
    icon: 'Sparkles',
    primaryActionLabel: 'Summarize',
  },
  {
    id: 'rewrite',
    name: 'Rewrite & Improve',
    description: 'Clarify tone and wording instantly.',
    task: 'rewrite',
    icon: 'Wand2',
    primaryActionLabel: 'Rewrite',
  },
  {
    id: 'email',
    name: 'Email Draft Composer',
    description: 'Generate a thoughtful email draft.',
    task: 'email',
    icon: 'Mail',
    primaryActionLabel: 'Compose',
  },
  {
    id: 'tasks',
    name: 'Task Extractor',
    description: 'Pull actionable tasks out of text.',
    task: 'tasks',
    icon: 'ListChecks',
    primaryActionLabel: 'Extract tasks',
  },
  {
    id: 'createPdf',
    name: 'Create PDF',
    description: 'Package insights into a neat PDF.',
    task: 'createPdfSummary',
    icon: 'FileText',
    primaryActionLabel: 'Create PDF',
  },
];

export const workflowById = (id: string) => workflows.find((w) => w.id === id);
