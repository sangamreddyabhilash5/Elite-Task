import { Mail, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { TeamMember } from '../../types/project';
import { Badge } from '../ui/Badge';
import { Card, CardContent } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';

interface TeamDirectoryProps {
  members: TeamMember[];
  onOpenInvite: () => void;
}

const AVAILABILITY_META: Record<
  TeamMember['availability'],
  { label: string; tone: 'emerald' | 'amber' | 'slate' }
> = {
  available: { label: 'Available', tone: 'emerald' },
  busy: { label: 'At Capacity', tone: 'amber' },
  away: { label: 'Out of Office', tone: 'slate' },
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Searchable grid of reusable team member cards.
 */
export function TeamDirectory({ members, onOpenInvite }: TeamDirectoryProps) {
  const [query, setQuery] = useState('');

  const filteredMembers = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return members;
    return members.filter((member) =>
      [member.name, member.role, member.department, member.email].some((field) =>
        field.toLowerCase().includes(normalized),
      ),
    );
  }, [members, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter team members..."
            aria-label="Filter team members"
            className="h-9 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
        <span className="text-xs font-medium text-slate-500">
          {filteredMembers.length} of {members.length} contributors
        </span>
      </div>

      {filteredMembers.length === 0 ? (
        <Card>
          <EmptyState
            title="No team members found"
            description="Adjust your search term or invite a new member to the workspace."
            actionLabel="Invite Member"
            onAction={onOpenInvite}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredMembers.map((member) => {
            const availability = AVAILABILITY_META[member.availability];

            return (
              <Card key={member.id} className="transition-shadow hover:shadow-md">
                <CardContent className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-700">
                        {getInitials(member.name)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-slate-900">
                          {member.name}
                        </h3>
                        <p className="truncate text-xs text-slate-500">
                          {member.role}
                        </p>
                      </div>
                    </div>
                    <Badge tone={availability.tone} dot>
                      {availability.label}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="truncate">{member.email}</span>
                    </span>
                    <Badge tone="indigo">{member.department}</Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
