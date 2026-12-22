import { useEffect } from 'react';
import { useToastStore } from '../store/toastStore';

export function Toaster() {
  const { message, clear } = useToastStore();

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(clear, 4000);
    return () => clearTimeout(timer);
  }, [message, clear]);

  // The live region stays mounted so screen readers announce new messages.
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {message && <p className="toast">{message}</p>}
    </div>
  );
}
