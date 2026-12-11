export function StatusBadge({ status }) {
  const classMap = {
    'To Do': 'badge-status-todo',
    'In Progress': 'badge-status-progress',
    Completed: 'badge-status-completed',
  };

  return <span className={`badge ${classMap[status] || 'badge-status-todo'}`}>{status}</span>;
}

export function PriorityBadge({ priority }) {
  const classMap = {
    Low: 'badge-priority-low',
    Medium: 'badge-priority-medium',
    High: 'badge-priority-high',
  };

  return (
    <span className={`badge ${classMap[priority] || 'badge-priority-low'}`}>
      {priority} Priority
    </span>
  );
}

export function CourseBadge({ course }) {
  if (!course) {
    return (
      <span className="course-code-pill" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        Unassigned
      </span>
    );
  }

  const color = course.color || '#6f8f72';

  return (
    <span
      className="course-code-pill"
      style={{
        backgroundColor: `${color}28`,
        border: `1px solid ${color}55`,
        color: 'var(--text-primary)',
      }}
    >
      <span className="course-dot" style={{ backgroundColor: color }} />
      {course.code}
    </span>
  );
}
