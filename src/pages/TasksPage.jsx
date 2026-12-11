import { CheckSquare, Columns3, List, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ConfirmModal from '../components/common/ConfirmModal';
import { EmptyState } from '../components/common/FeedbackStates';
import TaskFilters from '../components/tasks/TaskFilters';
import TaskFormModal from '../components/tasks/TaskFormModal';
import { TaskBoardView, TaskListView } from '../components/tasks/TaskViews';
import { useApp } from '../hooks/useApp';
import { filterAndSortTasks } from '../utils/taskHelpers';

const DEFAULT_FILTERS = {
  search: '',
  status: 'all',
  priority: 'all',
  courseId: 'all',
  sortBy: 'dueDate-asc',
};

export default function TasksPage() {
  const {
    courses,
    tasks,
    courseMap,
    profile,
    updateTaskStatus,
    deleteTask,
    mutating,
  } = useApp();

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [viewModeOverride, setViewModeOverride] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const viewMode = viewModeOverride || profile?.preferences?.defaultTaskView || 'list';

  const filteredTasks = useMemo(() => {
    return filterAndSortTasks(tasks, filters);
  }, [tasks, filters]);

  const handleFilterChange = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const handleOpenCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    try {
      await deleteTask(taskToDelete.id);
      setTaskToDelete(null);
    } catch {
      // Handled by AppContext
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">
            Search, filter, prioritize, and update academic tasks across all courses.
          </p>
        </div>

        <div className="header-actions">
          <div className="segmented-control" role="group" aria-label="Task layout view">
            <button
              type="button"
              className={`segmented-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewModeOverride('list')}
            >
              <List size={15} />
              List
            </button>
            <button
              type="button"
              className={`segmented-btn ${viewMode === 'board' ? 'active' : ''}`}
              onClick={() => setViewModeOverride('board')}
            >
              <Columns3 size={15} />
              Board
            </button>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handleOpenCreate}
            disabled={courses.length === 0}
          >
            <Plus size={16} />
            Add Task
          </button>
        </div>
      </div>

      <TaskFilters
        filters={filters}
        onChange={handleFilterChange}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        courses={courses}
      />

      {courses.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="Add a course before creating tasks"
          description="Tasks are linked to university courses. Create your first course to begin tracking deadlines."
          action={
            <Link to="/courses" className="btn btn-primary">
              Go to Courses
            </Link>
          }
        />
      ) : filteredTasks.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title={tasks.length === 0 ? 'No tasks created yet' : 'No tasks match these filters'}
          description={
            tasks.length === 0
              ? 'Create your first task to start organizing assignments, labs, and exam prep.'
              : 'Try combining fewer filters or resetting your search query.'
          }
          action={
            tasks.length === 0 ? (
              <button type="button" className="btn btn-primary" onClick={handleOpenCreate}>
                <Plus size={16} />
                Create First Task
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setFilters(DEFAULT_FILTERS)}
              >
                Reset Filters
              </button>
            )
          }
        />
      ) : viewMode === 'board' ? (
        <TaskBoardView
          tasks={filteredTasks}
          courseMap={courseMap}
          onStatusChange={updateTaskStatus}
          onEdit={handleOpenEdit}
          onDelete={setTaskToDelete}
          mutating={mutating}
        />
      ) : (
        <TaskListView
          tasks={filteredTasks}
          courseMap={courseMap}
          onStatusChange={updateTaskStatus}
          onEdit={handleOpenEdit}
          onDelete={setTaskToDelete}
          mutating={mutating}
        />
      )}

      <TaskFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        taskToEdit={editingTask}
      />

      <ConfirmModal
        isOpen={Boolean(taskToDelete)}
        title="Delete Task"
        message={
          taskToDelete
            ? `Are you sure you want to permanently delete "${taskToDelete.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Task"
        loading={mutating}
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}
