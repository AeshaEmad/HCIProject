import { Menu, Moon, Plus, Sun } from 'lucide-react';
import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../../hooks/useApp';
import { useTheme } from '../../hooks/useTheme';
import { ErrorBanner, LoadingState } from '../common/FeedbackStates';
import ToastContainer from '../common/ToastContainer';
import TaskFormModal from '../tasks/TaskFormModal';
import Sidebar from './Sidebar';

function getPageLabel(pathname) {
  if (pathname === '/') return 'Dashboard Overview';
  if (pathname.startsWith('/courses/')) return 'Course Details';
  if (pathname === '/courses') return 'Courses Management';
  if (pathname.startsWith('/tasks/')) return 'Task Details';
  if (pathname === '/tasks') return 'Tasks & Deadlines';
  if (pathname === '/profile') return 'Profile & Preferences';
  return 'Campus Flow';
}

export default function AppLayout() {
  const location = useLocation();
  const { loading, error, refreshData, courses } = useApp();
  const { theme, toggleTheme } = useTheme();
  const { switchThemeWithSync } = useApp();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quickTaskOpen, setQuickTaskOpen] = useState(false);

  const handleThemeToggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    if (switchThemeWithSync) {
      switchThemeWithSync(next);
    } else {
      toggleTheme();
    }
  };

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={18} />
            </button>
            <span className="topbar-title">{getPageLabel(location.pathname)}</span>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={handleThemeToggle}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setQuickTaskOpen(true)}
              disabled={courses.length === 0}
              title={courses.length === 0 ? 'Add a course first before creating a task' : 'Quick Add Task'}
            >
              <Plus size={15} />
              Quick Task
            </button>
          </div>
        </header>

        <main className="page-container">
          <ErrorBanner message={error} onRetry={refreshData} />
          {loading ? <LoadingState /> : <Outlet />}
        </main>
      </div>

      <TaskFormModal
        isOpen={quickTaskOpen}
        onClose={() => setQuickTaskOpen(false)}
      />

      <ToastContainer />
    </div>
  );
}
