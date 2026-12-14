import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  PROJECT_PRIORITY_VALUES,
  PROJECT_STATUS_VALUES,
  projectFormSchema,
  type ProjectFormValues,
} from '../../schemas/projectSchema';
import type { ProjectItem } from '../../types/project';
import { cn } from '../../utils/cn';
import { PRIORITY_META, STATUS_META } from '../../utils/formatters';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface ProjectFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitProject: (values: ProjectFormValues) => void;
  editingProject: ProjectItem | null;
}

const DEFAULT_VALUES: ProjectFormValues = {
  name: '',
  client: '',
  ownerName: '',
  ownerEmail: '',
  status: 'planning',
  priority: 'medium',
  budget: 25000,
  progress: 0,
  dueDate: '2027-01-15',
  description: '',
};

const INPUT_BASE_CLASS =
  'w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2';

function getFieldClass(hasError: boolean): string {
  return cn(
    INPUT_BASE_CLASS,
    hasError
      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
      : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20',
  );
}

/**
 * Modal form backed by React Hook Form + Zod for creating or updating project records.
 */
export function ProjectFormModal({
  isOpen,
  onClose,
  onSubmitProject,
  editingProject,
}: ProjectFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onTouched',
  });

  useEffect(() => {
    if (!isOpen) return;

    if (editingProject) {
      reset({
        name: editingProject.name,
        client: editingProject.client,
        ownerName: editingProject.ownerName,
        ownerEmail: editingProject.ownerEmail,
        status: editingProject.status,
        priority: editingProject.priority,
        budget: editingProject.budget,
        progress: editingProject.progress,
        dueDate: editingProject.dueDate,
        description: editingProject.description ?? '',
      });
    } else {
      reset(DEFAULT_VALUES);
    }
  }, [editingProject, isOpen, reset]);

  const descriptionValue = watch('description') ?? '';

  const onValidSubmit = (values: ProjectFormValues) => {
    onSubmitProject(values);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingProject ? 'Edit Project Deliverable' : 'Create New Project'}
      description={
        editingProject
          ? `Update metadata and schedule for ${editingProject.id}.`
          : 'All fields are validated with Zod before saving to the dashboard.'
      }
    >
      <form
        onSubmit={handleSubmit(onValidSubmit)}
        noValidate
        className="space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="project-name"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Project Name *
            </label>
            <input
              id="project-name"
              type="text"
              placeholder="e.g., Billing Self-Service Revamp"
              className={getFieldClass(Boolean(errors.name))}
              {...register('name')}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-client"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Client / Department *
            </label>
            <input
              id="project-client"
              type="text"
              placeholder="e.g., Northstar FinTech"
              className={getFieldClass(Boolean(errors.client))}
              {...register('client')}
            />
            {errors.client && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.client.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-due-date"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Target Due Date *
            </label>
            <input
              id="project-due-date"
              type="date"
              className={getFieldClass(Boolean(errors.dueDate))}
              {...register('dueDate')}
            />
            {errors.dueDate && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.dueDate.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="owner-name"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Lead Owner *
            </label>
            <input
              id="owner-name"
              type="text"
              placeholder="e.g., Maya Lin"
              className={getFieldClass(Boolean(errors.ownerName))}
              {...register('ownerName')}
            />
            {errors.ownerName && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.ownerName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="owner-email"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Owner Email *
            </label>
            <input
              id="owner-email"
              type="email"
              placeholder="maya.lin@pulseboard.io"
              className={getFieldClass(Boolean(errors.ownerEmail))}
              {...register('ownerEmail')}
            />
            {errors.ownerEmail && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.ownerEmail.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-status"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Status *
            </label>
            <select
              id="project-status"
              className={getFieldClass(Boolean(errors.status))}
              {...register('status')}
            >
              {PROJECT_STATUS_VALUES.map((status) => (
                <option key={status} value={status}>
                  {STATUS_META[status].label}
                </option>
              ))}
            </select>
            {errors.status && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.status.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-priority"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Priority *
            </label>
            <select
              id="project-priority"
              className={getFieldClass(Boolean(errors.priority))}
              {...register('priority')}
            >
              {PROJECT_PRIORITY_VALUES.map((priority) => (
                <option key={priority} value={priority}>
                  {PRIORITY_META[priority].label}
                </option>
              ))}
            </select>
            {errors.priority && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.priority.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-budget"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Budget (USD) *
            </label>
            <input
              id="project-budget"
              type="number"
              min={500}
              step={500}
              className={getFieldClass(Boolean(errors.budget))}
              {...register('budget')}
            />
            {errors.budget && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.budget.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-progress"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Completion (%) *
            </label>
            <input
              id="project-progress"
              type="number"
              min={0}
              max={100}
              className={getFieldClass(Boolean(errors.progress))}
              {...register('progress')}
            />
            {errors.progress && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.progress.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="project-description"
                className="block text-xs font-semibold text-slate-700"
              >
                Scope Notes
              </label>
              <span className="text-[11px] text-slate-400">
                {descriptionValue.length}/300
              </span>
            </div>
            <textarea
              id="project-description"
              rows={3}
              placeholder="Optional summary of milestones, dependencies, or risks..."
              className={getFieldClass(Boolean(errors.description))}
              {...register('description')}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.description.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {editingProject ? 'Save Changes' : 'Create Project'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
