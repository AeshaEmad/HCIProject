import { RotateCcw, Search } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { TASK_PRIORITIES, TASK_STATUSES } from '../../utils/taskHelpers';

export default function TaskFilters({ filters, onChange, onReset, courses }) {
  const searchInputRef = useRef(null);

  // Press '/' outside of inputs to quickly focus the task search input
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const hasActiveFilters =
    filters.search !== '' ||
    filters.status !== 'all' ||
    filters.priority !== 'all' ||
    filters.courseId !== 'all' ||
    filters.sortBy !== 'dueDate-asc';

  return (
    <div className="filters-bar">
      <div className="search-input-wrap">
        <Search size={15} className="search-input-icon" />
        <input
          ref={searchInputRef}
          type="text"
          className="input"
          placeholder="Search tasks by title..."
          aria-label="Search tasks by title"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
        />
        <span className="kbd-hint" aria-hidden="true">
          /
        </span>
      </div>

      <select
        className="select filter-select"
        aria-label="Filter by status"
        value={filters.status}
        onChange={(e) => onChange({ status: e.target.value })}
      >
        <option value="all">All Statuses</option>
        {TASK_STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <select
        className="select filter-select"
        aria-label="Filter by priority"
        value={filters.priority}
        onChange={(e) => onChange({ priority: e.target.value })}
      >
        <option value="all">All Priorities</option>
        {TASK_PRIORITIES.map((priority) => (
          <option key={priority} value={priority}>
            {priority}
          </option>
        ))}
      </select>

      <select
        className="select filter-select"
        aria-label="Filter by course"
        value={filters.courseId}
        onChange={(e) => onChange({ courseId: e.target.value })}
      >
        <option value="all">All Courses</option>
        {courses.map((course) => (
          <option key={course.id} value={course.id}>
            {course.code} — {course.name}
          </option>
        ))}
      </select>

      <select
        className="select filter-select"
        aria-label="Sort tasks"
        value={filters.sortBy}
        onChange={(e) => onChange({ sortBy: e.target.value })}
      >
        <option value="dueDate-asc">Due Date (Earliest)</option>
        <option value="dueDate-desc">Due Date (Latest)</option>
        <option value="priority-desc">Priority (High → Low)</option>
        <option value="priority-asc">Priority (Low → High)</option>
      </select>

      {hasActiveFilters && (
        <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
          <RotateCcw size={14} />
          Reset
        </button>
      )}
    </div>
  );
}
