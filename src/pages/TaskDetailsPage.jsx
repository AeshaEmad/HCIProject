import { ArrowLeft, Calendar, CheckSquare, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CourseBadge, PriorityBadge, StatusBadge } from '../components/common/Badges';
import ConfirmModal from '../components/common/ConfirmModal';
import { EmptyState } from '../components/common/FeedbackStates';
import TaskFormModal from '../components/tasks/TaskFormModal';
import { useApp } from '../hooks/useApp';
import {
  formatDisplayDate,
  formatRelativeTimestamp,
  getDueDateMeta,
  TASK_STATUSES,
} from '../utils/taskHelpers';

export default function TaskDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, courseMap, updateTaskStatus, deleteTask, mutating } = useApp();

  const [editOpen, setEditOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <div>
        <Link to="/tasks" className="breadcrumb">
          <ArrowLeft size={15} />
          Back to Tasks
        </Link>
        <EmptyState
          icon={CheckSquare}
          title="Task not found"
          description="This task may have been deleted or the URL is incorrect."
          action={
            <Link to="/tasks" className="btn btn-primary">
              Return to Tasks
            </Link>
          }
        />
      </div>
    );
  }

  const course = courseMap.get(task.courseId);
  const dueMeta = getDueDateMeta(task.dueDate, task.status);

  const handleConfirmDelete = async () => {
    try {
      await deleteTask(task.id);
      navigate('/tasks', { replace: true });
    } catch {
      // Handled by AppContext
    }
  };

  return (
    <div>
      <Link to="/tasks" className="breadcrumb">
        <ArrowLeft size={15} />
        Back to Tasks
      </Link>

      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
            <Link to={course ? `/courses/${course.id}` : '/courses'}>
              <CourseBadge course={course} />
            </Link>
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
          </div>
          <h1 className="page-title">{task.title}</h1>
          <p className="page-subtitle">
            Last updated {formatRelativeTimestamp(task.updatedAt)}
          </p>
        </div>

        <div className="header-actions">
          <button type="button" className="btn btn-secondary" onClick={() => setEditOpen(true)}>
            <Edit2 size={15} />
            Edit Task
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setConfirmDeleteOpen(true)}
          >
            <Trash2 size={15} />
            Delete
          </button>
        </div>
      </div>

      <div className="detail-layout">
        <section className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>
            Task Description &amp; Notes
          </h2>
          {task.description ? (
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.95rem',
                lineHeight: 1.7,
                whiteSpace: 'pre-line',
              }}
            >
              {task.description}
            </p>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
              No description provided for this task. Click &ldquo;Edit Task&rdquo; to add details.
            </p>
          )}
        </section>

        <aside className="card">
          <h2 className="card-title" style={{ marginBottom: 16 }}>
            Task Properties
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label className="field-label" htmlFor="detail-status-select">
                Status
              </label>
              <select
                id="detail-status-select"
                className="select"
                value={task.status}
                disabled={mutating}
                onChange={(e) => updateTaskStatus(task.id, e.target.value)}
              >
                {TASK_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 11,
                paddingTop: 14,
                borderTop: '1px solid var(--border-color)',
                fontSize: '0.86rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                <span style={{ color: 'var(--text-muted)' }}>Associated Course</span>
                {course ? (
                  <Link
                    to={`/courses/${course.id}`}
                    style={{ fontWeight: 600, color: 'var(--accent)', textAlign: 'right' }}
                  >
                    {course.code} · {course.name}
                  </Link>
                ) : (
                  <span>Unassigned</span>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                <span style={{ color: 'var(--text-muted)' }}>Due Date</span>
                <span className={`deadline-pill deadline-${dueMeta.tone}`}>
                  <Calendar size={13} />
                  {formatDisplayDate(task.dueDate)} ({dueMeta.label})
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                <span style={{ color: 'var(--text-muted)' }}>Priority</span>
                <PriorityBadge priority={task.priority} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                <span style={{ color: 'var(--text-muted)' }}>Created</span>
                <span style={{ fontWeight: 500 }}>
                  {formatDisplayDate(task.createdAt?.slice(0, 10))}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <TaskFormModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        taskToEdit={task}
      />

      <ConfirmModal
        isOpen={confirmDeleteOpen}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmLabel="Delete Task"
        loading={mutating}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </div>
  );
}
