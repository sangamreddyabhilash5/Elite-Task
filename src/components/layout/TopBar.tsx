import { Menu, Plus, RefreshCw } from 'lucide-react';
import type { AsyncViewMode, NavSection } from '../../types/project';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';

interface TopBarProps {
  activeSection: NavSection;
  viewMode: AsyncViewMode;
  onChangeViewMode: (mode: AsyncViewMode) => void;
  onOpenMobileMenu: () => void;
  onRefresh: () => void;
  onPrimaryAction: () => void;
}

const SECTION_TITLES: Record<NavSection, { title: string; subtitle: string }> = {
  overview: {
    title: 'Operations Overview',
    subtitle: 'Track active deliverables, budgets, and delivery risks.',
  },
  projects: {
    title: 'Project Directory',
    subtitle: 'Search, filter, and manage validated project records.',
  },
  team: {
    title: 'Team Capacity',
    subtitle: 'Review contributor bandwidth and invite new members.',
  },
  settings: {
    title: 'Workspace Settings',
    subtitle: 'Configure notification defaults and validation rules.',
  },
};

const VIEW_MODE_OPTIONS: Array<{ id: AsyncViewMode; label: string }> = [
  { id: 'live', label: 'Live' },
  { id: 'loading', label: 'Loading' },
  { id: 'empty', label: 'Empty' },
  { id: 'error', label: 'Error' },
];

/**
 * Sticky application header with mobile drawer toggle, state preview switcher, and primary CTA.
 */
export function TopBar({
  activeSection,
  viewMode,
  onChangeViewMode,
  onOpenMobileMenu,
  onRefresh,
  onPrimaryAction,
}: TopBarProps) {
  const { title, subtitle } = SECTION_TITLES[activeSection];
  const showStatePreview =
    activeSection === 'overview' || activeSection === 'projects';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="flex flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
              {title}
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">{subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {showStatePreview && (
            <div
              className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
              role="group"
              aria-label="Simulate UI state"
            >
              {VIEW_MODE_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onChangeViewMode(option.id)}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                    viewMode === option.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}

          {showStatePreview && (
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
              onClick={onRefresh}
            >
              Reload
            </Button>
          )}

          {activeSection !== 'settings' && (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={onPrimaryAction}
            >
              {activeSection === 'team' ? 'Invite Member' : 'New Project'}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
