import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { ConfirmDeleteModal } from '../components/dashboard/ConfirmDeleteModal';
import { InviteMemberModal } from '../components/dashboard/InviteMemberModal';
import { ProjectFormModal } from '../components/dashboard/ProjectFormModal';
import { ProjectTable } from '../components/dashboard/ProjectTable';
import { SettingsPanel } from '../components/dashboard/SettingsPanel';
import { StatsOverview } from '../components/dashboard/StatsOverview';
import { TeamDirectory } from '../components/dashboard/TeamDirectory';
import { AppShell } from '../components/layout/AppShell';
import { ErrorState } from '../components/ui/ErrorState';
import { StatsSkeletonRow } from '../components/ui/LoadingSkeleton';
import { INITIAL_PROJECTS, INITIAL_TEAM } from '../data/mockProjects';
import type {
  InviteMemberValues,
  ProjectFormValues,
} from '../schemas/projectSchema';
import type {
  AsyncViewMode,
  NavSection,
  ProjectItem,
  ProjectPriority,
  ProjectStatus,
  SortDirection,
  SortField,
  TeamMember,
} from '../types/project';
import { PRIORITY_META, STATUS_META } from '../utils/formatters';

function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Main dashboard page coordinating navigation sections, async states, filters, and modal forms.
 */
export function DashboardPage() {
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(INITIAL_TEAM);
  const [viewMode, setViewMode] = useState<AsyncViewMode>('loading');

  // Table search, filter, and sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<ProjectPriority | 'all'>(
    'all',
  );
  const [sortField, setSortField] = useState<SortField>('dueDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Modal state
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null,
  );
  const [deletingProject, setDeletingProject] = useState<ProjectItem | null>(
    null,
  );
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  // Brief feedback banner
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Simulate initial network fetch on mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setViewMode((current) => (current === 'loading' ? 'live' : current));
    }, 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const activeDataset = useMemo(
    () => (viewMode === 'empty' ? [] : projects),
    [projects, viewMode],
  );

  const filteredAndSortedProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = activeDataset.filter((project) => {
      if (statusFilter !== 'all' && project.status !== statusFilter) {
        return false;
      }
      if (priorityFilter !== 'all' && project.priority !== priorityFilter) {
        return false;
      }
      if (!query) return true;

      return [
        project.id,
        project.name,
        project.client,
        project.ownerName,
        project.ownerEmail,
      ].some((value) => value.toLowerCase().includes(query));
    });

    return [...filtered].sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'status':
          comparison = STATUS_META[a.status].label.localeCompare(
            STATUS_META[b.status].label,
          );
          break;
        case 'priority':
          comparison =
            PRIORITY_META[a.priority].rank - PRIORITY_META[b.priority].rank;
          break;
        case 'budget':
          comparison = a.budget - b.budget;
          break;
        case 'dueDate':
          comparison = a.dueDate.localeCompare(b.dueDate);
          break;
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [
    activeDataset,
    searchQuery,
    statusFilter,
    priorityFilter,
    sortField,
    sortDirection,
  ]);

  const handleSortChange = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('all');
  };

  const handleRefresh = () => {
    setViewMode('loading');
    window.setTimeout(() => {
      setViewMode('live');
      setToastMessage('Dashboard data refreshed.');
    }, 550);
  };

  const handleOpenCreateProject = () => {
    setEditingProject(null);
    setIsProjectModalOpen(true);
  };

  const handleOpenEditProject = (project: ProjectItem) => {
    setEditingProject(project);
    setIsProjectModalOpen(true);
  };

  const handleSubmitProject = (values: ProjectFormValues) => {
    if (editingProject) {
      setProjects((prev) =>
        prev.map((item) =>
          item.id === editingProject.id
            ? {
                ...item,
                ...values,
                description: values.description || undefined,
                updatedAt: getTodayIsoDate(),
              }
            : item,
        ),
      );
      setToastMessage(`Updated "${values.name}".`);
    } else {
      const nextNum = 101 + projects.length;
      const newProject: ProjectItem = {
        id: `PRJ-${nextNum}`,
        ...values,
        description: values.description || undefined,
        updatedAt: getTodayIsoDate(),
      };
      setProjects((prev) => [newProject, ...prev]);
      if (viewMode === 'empty') {
        setViewMode('live');
      }
      setToastMessage(`Created "${values.name}".`);
    }
  };

  const handleDeleteProject = (projectId: string) => {
    const target = projects.find((item) => item.id === projectId);
    setProjects((prev) => prev.filter((item) => item.id !== projectId));
    if (target) {
      setToastMessage(`Deleted "${target.name}".`);
    }
  };

  const handleInviteMember = (values: InviteMemberValues) => {
    const nextNum = String(teamMembers.length + 1).padStart(2, '0');
    const newMember: TeamMember = {
      id: `USR-${nextNum}`,
      name: values.name,
      email: values.email,
      role: values.role,
      department: values.department,
      activeProjects: 0,
      availability: 'available',
    };
    setTeamMembers((prev) => [newMember, ...prev]);
    setToastMessage(`Invitation sent to ${values.name}.`);
  };

  const handlePrimaryAction = () => {
    if (activeSection === 'team') {
      setIsInviteModalOpen(true);
    } else {
      handleOpenCreateProject();
    }
  };

  const renderProjectViews = (showKpis: boolean) => {
    if (viewMode === 'error') {
      return (
        <ErrorState
          message="The simulated API request timed out while fetching workspace deliverables. Retry to restore live records."
          onRetry={handleRefresh}
        />
      );
    }

    return (
      <div className="space-y-6">
        {showKpis &&
          (viewMode === 'loading' ? (
            <StatsSkeletonRow />
          ) : (
            <StatsOverview projects={activeDataset} />
          ))}

        <ProjectTable
          projects={filteredAndSortedProjects}
          totalProjectsCount={activeDataset.length}
          isLoading={viewMode === 'loading'}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          priorityFilter={priorityFilter}
          onPriorityFilterChange={setPriorityFilter}
          sortField={sortField}
          sortDirection={sortDirection}
          onSortChange={handleSortChange}
          onResetFilters={handleResetFilters}
          onCreateProject={handleOpenCreateProject}
          onEditProject={handleOpenEditProject}
          onDeleteProject={setDeletingProject}
        />
      </div>
    );
  };

  return (
    <AppShell
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      projectCount={activeDataset.length}
      teamCount={teamMembers.length}
      viewMode={viewMode}
      onChangeViewMode={setViewMode}
      onRefresh={handleRefresh}
      onPrimaryAction={handlePrimaryAction}
    >
      {toastMessage && (
        <div
          role="status"
          className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800 shadow-sm"
        >
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {toastMessage}
          </span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="rounded p-1 text-emerald-600 hover:bg-emerald-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {activeSection === 'overview' && renderProjectViews(true)}
      {activeSection === 'projects' && renderProjectViews(false)}
      {activeSection === 'team' && (
        <TeamDirectory
          members={teamMembers}
          onOpenInvite={() => setIsInviteModalOpen(true)}
        />
      )}
      {activeSection === 'settings' && <SettingsPanel />}

      <ProjectFormModal
        isOpen={isProjectModalOpen}
        onClose={() => {
          setIsProjectModalOpen(false);
          setEditingProject(null);
        }}
        onSubmitProject={handleSubmitProject}
        editingProject={editingProject}
      />

      <ConfirmDeleteModal
        project={deletingProject}
        onClose={() => setDeletingProject(null)}
        onConfirm={handleDeleteProject}
      />

      <InviteMemberModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onInvite={handleInviteMember}
      />
    </AppShell>
  );
}
