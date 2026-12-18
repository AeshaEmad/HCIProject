import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useApp } from '../../hooks/useApp';

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return createPortal(
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type === 'error' ? 'error' : ''}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            {toast.type === 'error' ? (
              <AlertCircle size={17} color="var(--danger)" />
            ) : (
              <CheckCircle2 size={17} color="var(--success)" />
            )}
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            className="btn-ghost"
            style={{ border: 'none', background: 'transparent', padding: 4, display: 'flex' }}
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>,
    document.body
  );
}
