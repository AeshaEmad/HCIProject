import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Clock,
  FolderKanban,
  Plus,
  UserCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CourseBadge, PriorityBadge, StatusBadge } from '../components/common/Badges';
import CourseFormModal from '../components/courses/CourseFormModal';
import TaskFormModal from '../components/tasks/TaskFormModal';
import { useApp } from '../hooks/useApp';
import { formatRelativeTimestamp, getDueDateMeta } from '../utils/taskHelpers';

export default function DashboardPage() {
  const { courses, tasks, courseMap, profile } = useApp();
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);

  const stats = useMemo(() => {
    const todo = tasks.filter((t) => t.status === 'To Do').length;
    const inProgress = tasks.filter((t) => t.status === 'In Progress').length;
    const completed = tasks.filter((t) => t.status === 'Completed').length;
    const total = tasks.length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { todo, inProgress, completed, total, completionRate };
  }, [tasks]);

  const upcomingDeadlines = useMemo(() => {
    return tasks
      .filter((t) => t.status !== 'Completed')
      .slice()
      .sort((a, b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31'))
      .slice(0, 5);
  }, [tasks]);

  const recentlyUpdated = useMemo(() => {
    return tasks
      .slice()
      .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
      .slice(0, 5);
  }, [tasks]);

  const statusRows = [
    { label: 'To Do', count: stats.todo, color: 'var(--text-secondary)' },
    { label: 'In Progress', count: stats.inProgress, color: 'var(--info)' },
    { label: 'Completed', count: stats.completed, color: 'var(--success)' },
  ];

  const firstName = profile?.name?.split(' ')[0] || 'Student';

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {firstName}</h1>
          <p className="page-subtitle">
            Track your semester courses, upcoming academic deadlines, and task momentum.
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setCourseModalOpen(true)}
          >
            <Plus size={16} />
            Add Course
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setTaskModalOpen(true)}
            disabled={courses.length === 0}
          >
            <Plus size={16} />
            Add Task
          </button>
        </div>
      </div>

      {/* Summary Metric Cards */}
      <section className="stats-grid" aria-label="Overview statistics">
        <div className="stat-card">
          <div>
            <div className="stat-label">Total Courses</div>
            <div className="stat-value">{courses.length}</div>
          </div>
          <div
            className="stat-icon"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <BookOpen size={21} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <div className="stat-label">Total Tasks</div>
            <div className="stat-value">{stats.total}</div>
          </div>
          <div
            className="stat-icon"
            style={{ backgroundColor: 'var(--info-soft)', color: 'var(--info)' }}
          >
            <CheckSquare size={21} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <div className="stat-label">In Progress</div>
            <div className="stat-value">{stats.inProgress}</div>
          </div>
          <div
            className="stat-icon"
            style={{ backgroundColor: 'var(--warning-soft)', color: 'var(--warning)' }}
          >
            <Clock size={21} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <div className="stat-label">Completion Rate</div>
            <div className="stat-value">{stats.completionRate}%</div>
          </div>
          <div
            className="stat-icon"
            style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
          >
            <CheckCircle2 size={21} />
          </div>
        </div>
      </section>

      {/* Task Statistics & Upcoming Deadlines */}
      <section className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Task Statistics by Status</h2>
            <Link to="/tasks" className="btn btn-ghost btn-sm" style={{ color: 'var(--accent)' }}>
              Manage Tasks
              <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {statusRows.map((row) => {
              const pct = stats.total > 0 ? Math.round((row.count / stats.total) * 100) : 0;
              return (
                <div key={row.label}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 7,
                    }}
                  >
                    <StatusBadge status={row.label} />
                    <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                      {row.count} tasks ({pct}%)
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${pct}%`, backgroundColor: row.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 22,
              paddingTop: 16,
              borderTop: '1px solid var(--border-color)',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 10,
            }}
          >
            <Link to="/courses" className="btn btn-secondary btn-sm">
              <BookOpen size={14} />
              Courses
            </Link>
            <Link to="/tasks" className="btn btn-secondary btn-sm">
              <FolderKanban size={14} />
              Tasks
            </Link>
            <Link to="/profile" className="btn btn-secondary btn-sm">
              <UserCircle size={14} />
              Profile
            </Link>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Upcoming Deadlines</h2>
            <Link to="/tasks" className="btn btn-ghost btn-sm" style={{ color: 'var(--accent)' }}>
              View All
              <ArrowRight size={14} />
            </Link>
          </div>

          {upcomingDeadlines.length === 0 ? (
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', padding: '12px 0' }}>
              All caught up! No pending deadlines right now.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {upcomingDeadlines.map((task) => {
                const course = courseMap.get(task.courseId);
                const dueMeta = getDueDateMeta(task.dueDate, task.status);
                return (
                  <Link
                    key={task.id}
                    to={`/tasks/${task.id}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      padding: '11px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-app)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: '0.9rem',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {task.title}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5 }}>
                        <CourseBadge course={course} />
                        <PriorityBadge priority={task.priority} />
                      </div>
                    </div>
                    <span className={`deadline-pill deadline-${dueMeta.tone}`}>
                      <Calendar size={13} />
                      {dueMeta.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Recently Updated Tasks */}
      <section className="card">
        <div className="card-header">
          <h2 className="card-title">Recently Updated Tasks</h2>
          <Link to="/tasks" className="btn btn-ghost btn-sm" style={{ color: 'var(--accent)' }}>
            Open Task Workspace
            <ArrowRight size={14} />
          </Link>
        </div>

        {recentlyUpdated.length === 0 ? (
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            No tasks created yet. Add your first task to start tracking progress.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {recentlyUpdated.map((task) => {
              const course = courseMap.get(task.courseId);
              return (
                <Link
                  key={task.id}
                  to={`/tasks/${task.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '11px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    <CourseBadge course={course} />
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {task.title}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                    <StatusBadge status={task.status} />
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {formatRelativeTimestamp(task.updatedAt)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <CourseFormModal isOpen={courseModalOpen} onClose={() => setCourseModalOpen(false)} />
      <TaskFormModal isOpen={taskModalOpen} onClose={() => setTaskModalOpen(false)} />
    </div>
  );
}
