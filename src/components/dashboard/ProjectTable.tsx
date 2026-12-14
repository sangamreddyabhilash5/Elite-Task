import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Pencil,
  Search,
  SearchX,
  Trash2,
  X,
} from 'lucide-react';
import type {
  ProjectItem,
  ProjectPriority,
  ProjectStatus,
  SortDirection,
  SortField,
} from '../../types/project';
import {
  PRIORITY_META,
  STATUS_META,
  formatCurrency,
  formatShortDate,
} from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card, CardHeader } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import { TableSkeleton } from '../ui/LoadingSkeleton';

interface ProjectTableProps {
  projects: ProjectItem[];
  totalProjectsCount: number;
  isLoading: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: ProjectStatus | 'all';
  onStatusFilterChange: (value: ProjectStatus | 'all') => void;
  priorityFilter: ProjectPriority | 'all';
  onPriorityFilterChange: (value: ProjectPriority | 'all') => void;
  sortField: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField) => void;
  onResetFilters: () => void;
  onCreateProject: () => void;
  onEditProject: (project: ProjectItem) => void;
  onDeleteProject: (project: ProjectItem) => void;
}

const SORTABLE_COLUMNS: Array<{ field: SortField; label: string }> = [
  { field: 'name', label: 'Project' },
  { field: 'status', label: 'Status' },
  { field: 'priority', label: 'Priority' },
  { field: 'budget', label: 'Budget' },
  { field: 'dueDate', label: 'Due Date' },
];

/**
 * Searchable, filterable, and sortable project table with responsive mobile cards.
 */
export function ProjectTable({
  projects,
  totalProjectsCount,
  isLoading,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  sortField,
  sortDirection,
  onSortChange,
  onResetFilters,
  onCreateProject,
  onEditProject,
  onDeleteProject,
}: ProjectTableProps) {
  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    statusFilter !== 'all' ||
    priorityFilter !== 'all';

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-indigo-600" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-indigo-600" />
    );
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Active Deliverables
            </h2>
            <p className="text-xs text-slate-500">
              Showing {projects.length} of {totalProjectsCount} tracked projects
            </p>
          </div>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<X className="h-3.5 w-3.5" />}
              onClick={onResetFilters}
            >
              Reset filters
            </Button>
          )}
        </div>

        {/* Search & filter controls */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by project, client, owner, or ID..."
              aria-label="Search projects"
              className="h-9 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={statusFilter}
              onChange={(event) =>
                onStatusFilterChange(
                  event.target.value as ProjectStatus | 'all',
                )
              }
              aria-label="Filter by status"
              className="h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="all">All Statuses</option>
              {Object.entries(STATUS_META).map(([value, meta]) => (
                <option key={value} value={value}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={priorityFilter}
              onChange={(event) =>
                onPriorityFilterChange(
                  event.target.value as ProjectPriority | 'all',
                )
              }
              aria-label="Filter by priority"
              className="h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="all">All Priorities</option>
              {Object.entries(PRIORITY_META).map(([value, meta]) => (
                <option key={value} value={value}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </CardHeader>

      {isLoading ? (
        <TableSkeleton />
      ) : projects.length === 0 ? (
        hasActiveFilters ? (
          <EmptyState
            icon={<SearchX className="h-6 w-6" />}
            title="No matching projects"
            description="No records matched your current search or filter criteria. Clear filters to view all deliverables."
            actionLabel="Clear Filters"
            onAction={onResetFilters}
          />
        ) : (
          <EmptyState
            title="No projects tracked yet"
            description="Create your first project deliverable to monitor budgets, timelines, and delivery health."
            actionLabel="Create Project"
            onAction={onCreateProject}
          />
        )
      ) : (
        <>
          {/* Mobile card list view */}
          <div className="divide-y divide-slate-100 md:hidden">
            {projects.map((project) => {
              const statusMeta = STATUS_META[project.status];
              const priorityMeta = PRIORITY_META[project.priority];

              return (
                <div key={project.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                        {project.id}
                      </span>
                      <h3 className="truncate text-sm font-semibold text-slate-900">
                        {project.name}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {project.client} · {project.ownerName}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEditProject(project)}
                        aria-label={`Edit ${project.name}`}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-indigo-600"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteProject(project)}
                        aria-label={`Delete ${project.name}`}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={statusMeta.badgeTone} dot>
                      {statusMeta.label}
                    </Badge>
                    <Badge tone={priorityMeta.badgeTone}>
                      {priorityMeta.label}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>Budget: {formatCurrency(project.budget)}</span>
                    <span>Due: {formatShortDate(project.dueDate)}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop data table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {SORTABLE_COLUMNS.map((column) => (
                    <th key={column.field} className="px-5 py-3">
                      <button
                        type="button"
                        onClick={() => onSortChange(column.field)}
                        className="inline-flex items-center gap-1.5 hover:text-slate-900"
                      >
                        {column.label}
                        {renderSortIcon(column.field)}
                      </button>
                    </th>
                  ))}
                  <th className="px-5 py-3">Progress</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {projects.map((project) => {
                  const statusMeta = STATUS_META[project.status];
                  const priorityMeta = PRIORITY_META[project.priority];

                  return (
                    <tr
                      key={project.id}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-slate-900">
                              {project.name}
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-500">
                              {project.id}
                            </span>
                          </div>
                          <span className="mt-0.5 text-xs text-slate-500">
                            {project.client} · {project.ownerName}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <Badge tone={statusMeta.badgeTone} dot>
                          {statusMeta.label}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <Badge tone={priorityMeta.badgeTone}>
                          {priorityMeta.label}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5 font-medium text-slate-900 whitespace-nowrap">
                        {formatCurrency(project.budget)}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">
                        {formatShortDate(project.dueDate)}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200">
                            <div
                              className="h-full rounded-full bg-indigo-600 transition-all"
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-slate-600">
                            {project.progress}%
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onEditProject(project)}
                            aria-label={`Edit ${project.name}`}
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-indigo-600"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteProject(project)}
                            aria-label={`Delete ${project.name}`}
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Card>
  );
}
