import { AlertCircle } from 'lucide-react';
import type { ProjectItem } from '../../types/project';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface ConfirmDeleteModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onConfirm: (projectId: string) => void;
}

/**
 * Confirmation modal preventing accidental deletion of project records.
 */
export function ConfirmDeleteModal({
  project,
  onClose,
  onConfirm,
}: ConfirmDeleteModalProps) {
  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title="Delete Project"
      maxWidthClass="max-w-md"
    >
      {project && (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl bg-rose-50 p-3.5 text-rose-800">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <p className="text-sm">
              You are about to remove{' '}
              <span className="font-semibold">{project.name}</span> ({project.id}
              ). This action cannot be undone.
            </p>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="secondary" onClick={onClose}>
              Keep Project
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                onConfirm(project.id);
                onClose();
              }}
            >
              Delete Project
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
