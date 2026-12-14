import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  inviteMemberSchema,
  type InviteMemberValues,
} from '../../schemas/projectSchema';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInvite: (values: InviteMemberValues) => void;
}

const DEFAULT_VALUES: InviteMemberValues = {
  name: '',
  email: '',
  role: '',
  department: 'Engineering',
};

/**
 * Validated modal form for adding a contributor to the workspace roster.
 */
export function InviteMemberModal({
  isOpen,
  onClose,
  onInvite,
}: InviteMemberModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InviteMemberValues>({
    resolver: zodResolver(inviteMemberSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onTouched',
  });

  useEffect(() => {
    if (isOpen) {
      reset(DEFAULT_VALUES);
    }
  }, [isOpen, reset]);

  const inputClass = (hasError: boolean) =>
    cn(
      'w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2',
      hasError
        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20',
    );

  const onValidSubmit = (values: InviteMemberValues) => {
    onInvite(values);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Invite Team Member"
      description="Add a collaborator to assign ownership across deliverables."
      maxWidthClass="max-w-md"
    >
      <form
        onSubmit={handleSubmit(onValidSubmit)}
        noValidate
        className="space-y-4"
      >
        <div>
          <label
            htmlFor="member-name"
            className="mb-1 block text-xs font-semibold text-slate-700"
          >
            Full Name *
          </label>
          <input
            id="member-name"
            type="text"
            placeholder="e.g., Jordan Reyes"
            className={inputClass(Boolean(errors.name))}
            {...register('name')}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="member-email"
            className="mb-1 block text-xs font-semibold text-slate-700"
          >
            Work Email *
          </label>
          <input
            id="member-email"
            type="email"
            placeholder="jordan.reyes@pulseboard.io"
            className={inputClass(Boolean(errors.email))}
            {...register('email')}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="member-role"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Role Title *
            </label>
            <input
              id="member-role"
              type="text"
              placeholder="Product Engineer"
              className={inputClass(Boolean(errors.role))}
              {...register('role')}
            />
            {errors.role && (
              <p className="mt-1 text-xs text-rose-600">{errors.role.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="member-dept"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Department *
            </label>
            <select
              id="member-dept"
              className={inputClass(Boolean(errors.department))}
              {...register('department')}
            >
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="Product">Product</option>
              <option value="Operations">Operations</option>
            </select>
            {errors.department && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.department.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2.5 border-t border-slate-100 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            Send Invite
          </Button>
        </div>
      </form>
    </Modal>
  );
}
