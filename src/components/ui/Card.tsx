import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * Base surface container for dashboard widgets, forms, and lists.
 */
export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200 bg-white shadow-sm',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn('border-b border-slate-100 px-5 py-4', className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardContent({ className, children, ...props }: CardProps) {
  return (
    <div className={cn('p-5', className)} {...props}>
      {children}
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  helperText: string;
  icon: ReactNode;
  trend?: {
    text: string;
    positive?: boolean;
  };
  accentClass?: string;
}

/**
 * Reusable KPI summary card for top-level dashboard metrics.
 */
export function MetricCard({
  label,
  value,
  helperText,
  icon,
  trend,
  accentClass = 'bg-indigo-50 text-indigo-600',
}: MetricCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {label}
            </p>
            <p className="mt-2 truncate text-2xl font-semibold tracking-tight text-slate-900">
              {value}
            </p>
          </div>
          <div
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
              accentClass,
            )}
          >
            {icon}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 text-xs">
          <span className="truncate text-slate-500">{helperText}</span>
          {trend && (
            <span
              className={cn(
                'shrink-0 rounded-full px-2 py-0.5 font-medium',
                trend.positive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-700',
              )}
            >
              {trend.text}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
