import { TopBar } from '@/components/TopBar';
import { WorkflowCard } from '@/components/WorkflowCard';
import { workflows } from '@/utils/workflows';

export default function WorkflowsPage() {
  return (
    <div className="flex-1 pb-16">
      <TopBar title="Workflows" />
      <main className="space-y-4 px-4 pb-6">
        {workflows.map((workflow) => (
          <WorkflowCard key={workflow.id} workflow={workflow} />
        ))}
      </main>
    </div>
  );
}
