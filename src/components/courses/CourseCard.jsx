import { ArrowRight, Edit2, Trash2, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CourseBadge } from '../common/Badges';

export default function CourseCard({ course, tasks = [], onEdit, onDelete }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
  const progressPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const color = course.color || '#6f8f72';

  return (
    <article className="course-card">
      <div className="course-accent-bar" style={{ backgroundColor: color }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <CourseBadge course={course} />
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className="icon-btn"
            onClick={() => onEdit(course)}
            aria-label={`Edit ${course.name}`}
            title="Edit course"
          >
            <Edit2 size={14} />
          </button>
          <button
            type="button"
            className="icon-btn danger"
            onClick={() => onDelete(course)}
            aria-label={`Delete ${course.name}`}
            title="Delete course"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div>
        <Link to={`/courses/${course.id}`}>
          <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 6 }}>
            {course.name}
          </h3>
        </Link>
        <p
          style={{
            fontSize: '0.86rem',
            color: 'var(--text-secondary)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '2.5em',
          }}
        >
          {course.description}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
        <User size={14} />
        <span>{course.instructor}</span>
      </div>

      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            marginBottom: 6,
          }}
        >
          <span>
            {completedTasks} / {totalTasks} tasks completed
          </span>
          <span style={{ fontWeight: 600 }}>{progressPct}%</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progressPct}%`, backgroundColor: color }}
          />
        </div>
      </div>

      <div style={{ paddingTop: 4, borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end' }}>
        <Link
          to={`/courses/${course.id}`}
          className="btn btn-ghost btn-sm"
          style={{ color: 'var(--accent)' }}
        >
          View Course Details
          <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
