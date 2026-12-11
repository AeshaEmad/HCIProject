import {
  BookOpen,
  CheckSquare,
  GraduationCap,
  LayoutDashboard,
  Settings,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../../hooks/useApp';

function getInitials(name = 'Student') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export default function Sidebar({ isOpen, onClose }) {
  const { courses, tasks, profile } = useApp();
  const pendingCount = tasks.filter((t) => t.status !== 'Completed').length;

  return (
    <>
      <div className={`sidebar-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Primary navigation">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <NavLink to="/" className="sidebar-brand" onClick={onClose}>
            <div className="brand-mark">
              <GraduationCap size={20} />
            </div>
            <div>
              <div className="brand-title">Campus Flow</div>
              <div className="brand-subtitle">Student Productivity</div>
            </div>
          </NavLink>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={16} />
          </button>
        </div>

        <div className="sidebar-section-label">Workspace</div>
        <nav className="nav-list">
          <NavLink to="/" end className="nav-link" onClick={onClose}>
            <span className="nav-link-main">
              <LayoutDashboard size={17} />
              <span>Dashboard</span>
            </span>
          </NavLink>

          <NavLink to="/courses" className="nav-link" onClick={onClose}>
            <span className="nav-link-main">
              <BookOpen size={17} />
              <span>Courses</span>
            </span>
            <span className="nav-count">{courses.length}</span>
          </NavLink>

          <NavLink to="/tasks" className="nav-link" onClick={onClose}>
            <span className="nav-link-main">
              <CheckSquare size={17} />
              <span>Tasks</span>
            </span>
            <span className="nav-count">{pendingCount}</span>
          </NavLink>

          <NavLink to="/profile" className="nav-link" onClick={onClose}>
            <span className="nav-link-main">
              <Settings size={17} />
              <span>Profile &amp; Settings</span>
            </span>
          </NavLink>
        </nav>

        <div className="sidebar-section-label">Enrolled Courses</div>
        <div className="sidebar-courses">
          <div className="nav-list">
            {courses.length === 0 ? (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', padding: '6px 10px' }}>
                No courses added yet.
              </p>
            ) : (
              courses.map((course) => (
                <NavLink
                  key={course.id}
                  to={`/courses/${course.id}`}
                  className="nav-link"
                  onClick={onClose}
                >
                  <span className="nav-link-main">
                    <span
                      className="course-dot"
                      style={{ backgroundColor: course.color || '#f2e6c9' }}
                    />
                    <span className="course-nav-label">
                      {course.code} · {course.name}
                    </span>
                  </span>
                </NavLink>
              ))
            )}
          </div>
        </div>

        <div className="sidebar-footer">
          <NavLink to="/profile" className="student-chip" onClick={onClose}>
            <div className="avatar-circle">{getInitials(profile?.name)}</div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {profile?.name || 'Student Profile'}
              </div>
              <div
                style={{
                  fontSize: '0.74rem',
                  color: 'var(--text-muted)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {profile?.major || 'Manage Preferences'}
              </div>
            </div>
          </NavLink>
        </div>
      </aside>
    </>
  );
}
