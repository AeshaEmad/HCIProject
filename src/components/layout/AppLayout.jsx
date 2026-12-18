import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../../hooks/useApp';
import { useTheme } from '../../hooks/useTheme';
import { ErrorBanner, LoadingState } from '../common/FeedbackStates';
import ToastContainer from '../common/ToastContainer';
import TaskFormModal from '../tasks/TaskFormModal';
import Navbar from './Navbar';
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
        <Navbar
          title={getPageLabel(location.pathname)}
          theme={theme}
          onToggleTheme={handleThemeToggle}
          onOpenSidebar={() => setSidebarOpen(true)}
          onQuickAdd={() => setQuickTaskOpen(true)}
          canQuickAdd={courses.length > 0}
        />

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
