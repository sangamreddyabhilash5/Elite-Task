import { useEffect, useState, type ReactNode } from 'react';
import type { AsyncViewMode, NavSection } from '../../types/project';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface AppShellProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  projectCount: number;
  teamCount: number;
  viewMode: AsyncViewMode;
  onChangeViewMode: (mode: AsyncViewMode) => void;
  onRefresh: () => void;
  onPrimaryAction: () => void;
  children: ReactNode;
}

/**
 * Responsive application shell combining a desktop sidebar, mobile slide-over drawer, and sticky header.
 */
export function AppShell({
  activeSection,
  onSelectSection,
  projectCount,
  teamCount,
  viewMode,
  onChangeViewMode,
  onRefresh,
  onPrimaryAction,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-64 lg:flex-col">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={onSelectSection}
          projectCount={projectCount}
          teamCount={teamCount}
        />
      </aside>

      {/* Mobile slide-over navigation drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw]">
            <Sidebar
              activeSection={activeSection}
              onSelectSection={onSelectSection}
              projectCount={projectCount}
              teamCount={teamCount}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <TopBar
          activeSection={activeSection}
          viewMode={viewMode}
          onChangeViewMode={onChangeViewMode}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onRefresh={onRefresh}
          onPrimaryAction={onPrimaryAction}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
