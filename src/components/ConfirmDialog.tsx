import { useEffect, useRef } from 'react';
import { Button } from './Button';

interface ConfirmDialogProps {
  title: string;
  message: string;
  isBusy: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** A native modal dialog, so focus is trapped and Escape cancels. */
export function ConfirmDialog({ title, message, isBusy, onConfirm, onCancel }: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="confirm-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!isBusy) onCancel();
      }}
    >
      <h2 id="confirm-title">{title}</h2>
      <p>{message}</p>
      <div className="actions">
        <Button variant="secondary" onClick={onCancel} disabled={isBusy}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={isBusy}>
          {isBusy ? 'Deleting…' : 'Delete'}
        </Button>
      </div>
    </dialog>
  );
}
