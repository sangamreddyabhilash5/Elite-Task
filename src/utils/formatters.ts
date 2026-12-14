import type { ProjectPriority, ProjectStatus } from '../types/project';

export const STATUS_META: Record<
  ProjectStatus,
  { label: string; badgeTone: 'slate' | 'blue' | 'amber' | 'emerald' | 'rose' }
> = {
  planning: { label: 'Planning', badgeTone: 'slate' },
  in_progress: { label: 'In Progress', badgeTone: 'blue' },
  in_review: { label: 'In Review', badgeTone: 'amber' },
  completed: { label: 'Completed', badgeTone: 'emerald' },
  blocked: { label: 'Blocked', badgeTone: 'rose' },
};

export const PRIORITY_META: Record<
  ProjectPriority,
  {
    label: string;
    rank: number;
    badgeTone: 'slate' | 'blue' | 'amber' | 'rose';
  }
> = {
  low: { label: 'Low', rank: 1, badgeTone: 'slate' },
  medium: { label: 'Medium', rank: 2, badgeTone: 'blue' },
  high: { label: 'High', rank: 3, badgeTone: 'amber' },
  critical: { label: 'Critical', rank: 4, badgeTone: 'rose' },
};

/**
 * Formats a numeric USD amount without cents for dashboard summaries.
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats an ISO YYYY-MM-DD date string into a concise readable date.
 */
export function formatShortDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}
