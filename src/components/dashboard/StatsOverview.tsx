import { CheckCircle2, DollarSign, FolderKanban, ShieldAlert } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { formatCurrency } from '../../utils/formatters';
import { MetricCard } from '../ui/Card';

interface StatsOverviewProps {
  projects: ProjectItem[];
}

/**
 * Computes and renders summary KPI cards from the current project dataset.
 */
export function StatsOverview({ projects }: StatsOverviewProps) {
  const totalCount = projects.length;
  const activeCount = projects.filter(
    (item) => item.status === 'in_progress' || item.status === 'in_review',
  ).length;
  const blockedOrCriticalCount = projects.filter(
    (item) => item.status === 'blocked' || item.priority === 'critical',
  ).length;
  const totalBudget = projects.reduce((sum, item) => sum + item.budget, 0);
  const averageProgress =
    totalCount > 0
      ? Math.round(
          projects.reduce((sum, item) => sum + item.progress, 0) / totalCount,
        )
      : 0;

  return (
    <section
      aria-label="Key project metrics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      <MetricCard
        label="Total Projects"
        value={String(totalCount)}
        helperText={`${activeCount} currently active`}
        icon={<FolderKanban className="h-5 w-5" />}
        trend={{ text: '+2 this sprint', positive: true }}
        accentClass="bg-indigo-50 text-indigo-600"
      />
      <MetricCard
        label="Allocated Budget"
        value={formatCurrency(totalBudget)}
        helperText="Across tracked initiatives"
        icon={<DollarSign className="h-5 w-5" />}
        trend={{ text: 'On target', positive: true }}
        accentClass="bg-emerald-50 text-emerald-600"
      />
      <MetricCard
        label="Avg Completion"
        value={`${averageProgress}%`}
        helperText="Weighted across deliverables"
        icon={<CheckCircle2 className="h-5 w-5" />}
        trend={{ text: '+6% vs last week', positive: true }}
        accentClass="bg-sky-50 text-sky-600"
      />
      <MetricCard
        label="Attention Needed"
        value={String(blockedOrCriticalCount)}
        helperText="Blocked or critical priority"
        icon={<ShieldAlert className="h-5 w-5" />}
        trend={{
          text: blockedOrCriticalCount > 0 ? 'Review required' : 'All clear',
          positive: blockedOrCriticalCount === 0,
        }}
        accentClass="bg-rose-50 text-rose-600"
      />
    </section>
  );
}
