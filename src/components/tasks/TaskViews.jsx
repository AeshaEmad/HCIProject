import { Calendar, Check, Clock, Edit2, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getDueDateMeta, TASK_STATUSES } from '../../utils/taskHelpers';
import { CourseBadge, PriorityBadge, StatusBadge } from '../common/Badges';

function StatusCycleButton({ status, onToggle }) {
  const isCompleted = status === 'Completed';
  const isProgress = status === 'In Progress';

  const nextStatus =
    status === 'To Do' ? 'In Progress' : status === 'In Progress' ? 'Completed' : 'To Do';

  return (
    <button
      type="button"
      className={`task-check-btn ${isCompleted ? 'completed' : isProgress ? 'in-progress' : ''}`}
      onClick={() => onToggle(nextStatus)}
      title={`Mark as ${nextStatus}`}
      aria-label={`Change status from ${status} to ${nextStatus}`}
    >
      {isCompleted && <Check size={13} strokeWidth={3} />}
      {isProgress && <Clock size={12} />}
    </button>
  );
}

export function TaskListView({
  tasks,
  courseMap,
  onStatusChange,
  onEdit,
  onDelete,
  mutating,
}) {
  return (
    <div className="task-list">
      {tasks.map((task) => {
        const course = courseMap.get(task.courseId);
        const dueMeta = getDueDateMeta(task.dueDate, task.status);

        return (
          <article key={task.id} className="task-row">
            <div className="task-row-main">
              <StatusCycleButton
                status={task.status}
                onToggle={(nextStatus) => onStatusChange(task.id, nextStatus)}
              />

              <div style={{ minWidth: 0, flex: 1 }}>
                <Link
                  to={`/tasks/${task.id}`}
                  className={`task-title-link ${task.status === 'Completed' ? 'completed' : ''}`}
                >
                  {task.title}
                </Link>

                {task.description && (
                  <p
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-secondary)',
                      marginTop: 3,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {task.description}
                  </p>
                )}

                <div className="task-meta-row">
                  <Link to={course ? `/courses/${course.id}` : '/courses'}>
                    <CourseBadge course={course} />
                  </Link>
                  <PriorityBadge priority={task.priority} />
                  <span className={`deadline-pill deadline-${dueMeta.tone}`}>
                    <Calendar size={13} />
                    {dueMeta.label}
                  </span>
                </div>
              </div>
            </div>

            <div className="task-row-actions">
              <select
                className="select"
                style={{ width: 'auto', padding: '6px 10px', fontSize: '0.8rem' }}
                value={task.status}
                disabled={mutating}
                aria-label={`Update status for ${task.title}`}
                onChange={(e) => onStatusChange(task.id, e.target.value)}
              >
                {TASK_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="icon-btn"
                onClick={() => onEdit(task)}
                aria-label={`Edit ${task.title}`}
                title="Edit task"
              >
                <Edit2 size={14} />
              </button>

              <button
                type="button"
                className="icon-btn danger"
                onClick={() => onDelete(task)}
                aria-label={`Delete ${task.title}`}
                title="Delete task"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function TaskBoardView({
  tasks,
  courseMap,
  onStatusChange,
  onEdit,
  onDelete,
  mutating,
}) {
  return (
    <div className="kanban-board">
      {TASK_STATUSES.map((columnStatus) => {
        const columnTasks = tasks.filter((t) => t.status === columnStatus);

        return (
          <section key={columnStatus} className="kanban-column">
            <div className="kanban-column-header">
              <StatusBadge status={columnStatus} />
              <span className="nav-count">{columnTasks.length}</span>
            </div>

            <div className="kanban-cards">
              {columnTasks.length === 0 ? (
                <div
                  style={{
                    border: '1px dashed var(--border-strong)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '20px 12px',
                    textAlign: 'center',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  No tasks in {columnStatus}
                </div>
              ) : (
                columnTasks.map((task) => {
                  const course = courseMap.get(task.courseId);
                  const dueMeta = getDueDateMeta(task.dueDate, task.status);

                  return (
                    <article key={task.id} className="kanban-card">
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <CourseBadge course={course} />
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button
                            type="button"
                            className="icon-btn"
                            style={{ width: 28, height: 28 }}
                            onClick={() => onEdit(task)}
                            aria-label={`Edit ${task.title}`}
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn danger"
                            style={{ width: 28, height: 28 }}
                            onClick={() => onDelete(task)}
                            aria-label={`Delete ${task.title}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      <Link
                        to={`/tasks/${task.id}`}
                        className={`task-title-link ${
                          task.status === 'Completed' ? 'completed' : ''
                        }`}
                      >
                        {task.title}
                      </Link>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          flexWrap: 'wrap',
                        }}
                      >
                        <PriorityBadge priority={task.priority} />
                        <span className={`deadline-pill deadline-${dueMeta.tone}`}>
                          <Calendar size={12} />
                          {dueMeta.label}
                        </span>
                      </div>

                      <select
                        className="select"
                        style={{ padding: '6px 9px', fontSize: '0.78rem' }}
                        value={task.status}
                        disabled={mutating}
                        aria-label={`Move ${task.title} to status`}
                        onChange={(e) => onStatusChange(task.id, e.target.value)}
                      >
                        {TASK_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            Move to: {status}
                          </option>
                        ))}
                      </select>
                    </article>
                  );
                })
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
