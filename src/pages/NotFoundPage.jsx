import { Compass, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="empty-state" style={{ marginTop: 32, padding: '64px 24px' }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          backgroundColor: 'var(--accent-soft)',
          color: 'var(--accent)',
          display: 'grid',
          placeItems: 'center',
          marginBottom: 4,
        }}
      >
        <Compass size={28} />
      </div>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.82rem',
          fontWeight: 700,
          color: 'var(--accent)',
        }}
      >
        404 · PAGE NOT FOUND
      </span>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Lost on Campus?</h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: 440, fontSize: '0.94rem' }}>
        The page you requested does not exist or may have been moved. Jump back to your dashboard
        to view courses and upcoming deadlines.
      </p>
      <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/" className="btn btn-primary">
          <Home size={16} />
          Back to Dashboard
        </Link>
        <Link to="/courses" className="btn btn-secondary">
          Browse Courses
        </Link>
        <Link to="/tasks" className="btn btn-secondary">
          View Tasks
        </Link>
      </div>
    </div>
  );
}
