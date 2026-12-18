import { AlertTriangle, RefreshCw } from 'lucide-react';

export function LoadingState({ message = 'Loading Campus Flow workspace...' }) {
  return (
    <div className="loading-state" role="status">
      <div className="spinner" />
      <p style={{ fontSize: '0.92rem', fontWeight: 500 }}>{message}</p>
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  if (!message) return null;

  return (
    <div className="error-banner" role="alert">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <AlertTriangle size={18} />
        <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{message}</span>
      </div>
      {onRetry && (
        <button type="button" className="btn btn-secondary btn-sm" onClick={onRetry}>
          <RefreshCw size={14} />
          Retry
        </button>
      )}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty-state">
      {Icon && (
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 12,
            backgroundColor: 'var(--accent-soft)',
            color: 'var(--accent)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <Icon size={22} />
        </div>
      )}
      <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{title}</h3>
      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: 400 }}>
        {description}
      </p>
      {action && <div style={{ marginTop: 6 }}>{action}</div>}
    </div>
  );
}
