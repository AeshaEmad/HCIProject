export const TASK_STATUSES = ['To Do', 'In Progress', 'Completed'];
export const TASK_PRIORITIES = ['Low', 'Medium', 'High'];

export const PRIORITY_WEIGHT = {
  High: 3,
  Medium: 2,
  Low: 1,
};

export const COURSE_COLORS = [
  '#6f8f72',
  '#765548',
  '#a7b88a',
  '#b59a6a',
  '#4e6b51',
  '#967465',
  '#c7b387',
  '#f2e6c9',
];

export function formatDisplayDate(dateString) {
  if (!dateString) return 'No due date';
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatRelativeTimestamp(isoString) {
  if (!isoString) return 'Just now';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;

  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function getDueDateMeta(dueDate, status) {
  if (!dueDate) {
    return { label: 'No deadline', tone: 'neutral', diffDays: Infinity };
  }
  if (status === 'Completed') {
    return { label: formatDisplayDate(dueDate), tone: 'completed', diffDays: Infinity };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${dueDate}T00:00:00`);
  const diffDays = Math.round((due.getTime() - today.getTime()) / 86400000);

  if (diffDays < 0) {
    return {
      label: `${Math.abs(diffDays)}d overdue`,
      tone: 'overdue',
      diffDays,
    };
  }
  if (diffDays === 0) {
    return { label: 'Due today', tone: 'soon', diffDays };
  }
  if (diffDays <= 3) {
    return {
      label: diffDays === 1 ? 'Due tomorrow' : `In ${diffDays} days`,
      tone: 'soon',
      diffDays,
    };
  }
  return { label: formatDisplayDate(dueDate), tone: 'normal', diffDays };
}

export function filterAndSortTasks(tasks, filters) {
  const {
    search = '',
    status = 'all',
    priority = 'all',
    courseId = 'all',
    sortBy = 'dueDate-asc',
  } = filters;

  const query = search.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    if (query && !task.title.toLowerCase().includes(query)) {
      return false;
    }
    if (status !== 'all' && task.status !== status) {
      return false;
    }
    if (priority !== 'all' && task.priority !== priority) {
      return false;
    }
    if (courseId !== 'all' && task.courseId !== courseId) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'dueDate-desc':
        return (b.dueDate || '').localeCompare(a.dueDate || '');
      case 'priority-desc':
        return (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0);
      case 'priority-asc':
        return (PRIORITY_WEIGHT[a.priority] || 0) - (PRIORITY_WEIGHT[b.priority] || 0);
      case 'dueDate-asc':
      default:
        return (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31');
    }
  });

  return sorted;
}
