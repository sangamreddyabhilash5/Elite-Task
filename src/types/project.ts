export type ProjectStatus =
  | 'planning'
  | 'in_progress'
  | 'in_review'
  | 'completed'
  | 'blocked';

export type ProjectPriority = 'low' | 'medium' | 'high' | 'critical';

export type NavSection = 'overview' | 'projects' | 'team' | 'settings';

export type AsyncViewMode = 'live' | 'loading' | 'empty' | 'error';

export type SortField = 'name' | 'status' | 'priority' | 'budget' | 'dueDate';

export type SortDirection = 'asc' | 'desc';

export interface ProjectItem {
  id: string;
  name: string;
  client: string;
  ownerName: string;
  ownerEmail: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  budget: number;
  progress: number;
  dueDate: string;
  description?: string;
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  activeProjects: number;
  availability: 'available' | 'busy' | 'away';
}
