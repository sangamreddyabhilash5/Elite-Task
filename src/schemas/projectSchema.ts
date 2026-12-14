import { z } from 'zod';

export const PROJECT_STATUS_VALUES = [
  'planning',
  'in_progress',
  'in_review',
  'completed',
  'blocked',
] as const;

export const PROJECT_PRIORITY_VALUES = [
  'low',
  'medium',
  'high',
  'critical',
] as const;

/**
 * Zod validation schema for creating or editing a project record.
 */
export const projectFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Project name must be at least 3 characters.')
    .max(80, 'Project name cannot exceed 80 characters.'),
  client: z
    .string()
    .trim()
    .min(2, 'Client or department must be at least 2 characters.')
    .max(60, 'Client or department cannot exceed 60 characters.'),
  ownerName: z
    .string()
    .trim()
    .min(2, 'Owner name must be at least 2 characters.')
    .max(50, 'Owner name cannot exceed 50 characters.'),
  ownerEmail: z
    .string()
    .trim()
    .email('Please enter a valid owner email address.'),
  status: z.enum(PROJECT_STATUS_VALUES, {
    required_error: 'Please select a project status.',
  }),
  priority: z.enum(PROJECT_PRIORITY_VALUES, {
    required_error: 'Please select a priority level.',
  }),
  budget: z.coerce
    .number({
      invalid_type_error: 'Budget must be a valid number.',
    })
    .min(500, 'Minimum budget is $500.')
    .max(10_000_000, 'Maximum budget is $10,000,000.'),
  progress: z.coerce
    .number({
      invalid_type_error: 'Progress must be a number between 0 and 100.',
    })
    .min(0, 'Progress cannot be less than 0%.')
    .max(100, 'Progress cannot exceed 100%.'),
  dueDate: z
    .string()
    .min(1, 'Due date is required.')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD date format.'),
  description: z
    .string()
    .trim()
    .max(300, 'Notes cannot exceed 300 characters.')
    .optional()
    .or(z.literal('')),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;

/**
 * Zod validation schema for inviting a team member via modal form.
 */
export const inviteMemberSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters.')
    .max(50, 'Full name cannot exceed 50 characters.'),
  email: z.string().trim().email('Enter a valid work email address.'),
  role: z
    .string()
    .trim()
    .min(2, 'Role title is required.')
    .max(40, 'Role title cannot exceed 40 characters.'),
  department: z.enum(['Engineering', 'Design', 'Product', 'Operations'], {
    required_error: 'Select a department.',
  }),
});

export type InviteMemberValues = z.infer<typeof inviteMemberSchema>;
