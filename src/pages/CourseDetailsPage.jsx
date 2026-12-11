import { ArrowLeft, CheckSquare, Edit2, Plus, Trash2, User } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CourseBadge } from '../components/common/Badges';
import ConfirmModal from '../components/common/ConfirmModal';
import { EmptyState } from '../components/common/FeedbackStates';
import CourseFormModal from '../components/courses/CourseFormModal';
import TaskFormModal from '../components/tasks/TaskFormModal';
import { TaskListView } from '../components/tasks/TaskViews';
import { useApp } from '../hooks/useApp';
import { formatDisplayDate } from '../utils/taskHelpers';

export default function CourseDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    courses,
    tasks,
    courseMap,
    updateTaskStatus,
    deleteCourse,
    deleteTask,
    mutating,
  } = useApp();

  const course = courses.find((c) => c.id === id);

  const [editCourseOpen, setEditCourseOpen] = useState(false);
  const [confirmDeleteCourse, setConfirmDeleteCourse] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const courseTasks = useMemo(() => {
    return tasks
      .filter((t) => t.courseId === id)
      .sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''));
  }, [tasks, id]);

  if (!course) {
    return (
      <div>
        <Link to="/courses" className="breadcrumb">
          <ArrowLeft size={15} />
          Back to Courses
        </Link>
        <EmptyState
          icon={CheckSquare}
          title="Course not found"
          description="This course may have been deleted or the URL is incorrect."
          action={
            <Link to="/courses" className="btn btn-primary">
              View All Courses
            </Link>
          }
        />
      </div>
    );
  }

  const completedCount = courseTasks.filter((t) => t.status === 'Completed').length;
  const progressPct =
    courseTasks.length > 0 ? Math.round((completedCount / courseTasks.length) * 100) : 0;

  const handleDeleteCourse = async () => {
    try {
      await deleteCourse(course.id);
      navigate('/courses', { replace: true });
    } catch {
      // Handled by AppContext toast
    }
  };

  const handleDeleteTask = async () => {
    if (!taskToDelete) return;
    try {
      await deleteTask(taskToDelete.id);
      setTaskToDelete(null);
    } catch {
      // Handled by AppContext toast
    }
  };

  return (
    <div>
      <Link to="/courses" className="breadcrumb">
        <ArrowLeft size={15} />
        Back to Courses
      </Link>

      <div className="page-header">
        <div>
          <div style={{ marginBottom: 10 }}>
            <CourseBadge course={course} />
          </div>
          <h1 className="page-title">{course.name}</h1>
          <p className="page-subtitle" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <User size={15} />
            Instructor: <strong>{course.instructor}</strong>
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setEditCourseOpen(true)}
          >
            <Edit2 size={15} />
            Edit Course
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setConfirmDeleteCourse(true)}
          >
            <Trash2 size={15} />
            Delete
          </button>
        </div>
      </div>

      <div className="detail-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <section className="card">
            <h2 className="card-title" style={{ marginBottom: 10 }}>
              Course Description
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65 }}>
              {course.description}
            </p>
          </section>

          <section>
            <div className="card-header" style={{ marginBottom: 14 }}>
              <div>
                <h2 className="card-title">Associated Tasks ({courseTasks.length})</h2>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  All assignments, readings, and milestones linked to {course.code}.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setEditingTask(null);
                  setTaskModalOpen(true);
                }}
              >
                <Plus size={15} />
                Add Task
              </button>
            </div>

            {courseTasks.length === 0 ? (
              <EmptyState
                icon={CheckSquare}
                title="No tasks for this course"
                description={`Create your first assignment or study task for ${course.code}.`}
                action={
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setEditingTask(null);
                      setTaskModalOpen(true);
                    }}
                  >
                    <Plus size={15} />
                    Add Task to {course.code}
                  </button>
                }
              />
            ) : (
              <TaskListView
                tasks={courseTasks}
                courseMap={courseMap}
                onStatusChange={updateTaskStatus}
                onEdit={(task) => {
                  setEditingTask(task);
                  setTaskModalOpen(true);
                }}
                onDelete={setTaskToDelete}
                mutating={mutating}
              />
            )}
          </section>
        </div>

        <aside className="card">
          <h2 className="card-title" style={{ marginBottom: 16 }}>
            Course Progress
          </h2>

          <div style={{ marginBottom: 18 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.85rem',
                marginBottom: 8,
              }}
            >
              <span style={{ color: 'var(--text-secondary)' }}>Completed</span>
              <span style={{ fontWeight: 700 }}>
                {completedCount} / {courseTasks.length} ({progressPct}%)
              </span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progressPct}%`, backgroundColor: course.color || '#6f8f72' }}
              />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              paddingTop: 14,
              borderTop: '1px solid var(--border-color)',
              fontSize: '0.84rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Course Code</span>
              <span style={{ fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{course.code}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Instructor</span>
              <span style={{ fontWeight: 600 }}>{course.instructor}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Added</span>
              <span style={{ fontWeight: 600 }}>
                {formatDisplayDate(course.createdAt?.slice(0, 10))}
              </span>
            </div>
          </div>
        </aside>
      </div>

      <CourseFormModal
        isOpen={editCourseOpen}
        onClose={() => setEditCourseOpen(false)}
        courseToEdit={course}
      />

      <TaskFormModal
        isOpen={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        taskToEdit={editingTask}
        defaultCourseId={course.id}
      />

      <ConfirmModal
        isOpen={confirmDeleteCourse}
        title="Delete Course"
        message={`Are you sure you want to delete "${course.code} — ${course.name}"?${
          courseTasks.length > 0
            ? ` This will also permanently delete ${courseTasks.length} associated task(s).`
            : ''
        }`}
        confirmLabel="Delete Course"
        loading={mutating}
        onConfirm={handleDeleteCourse}
        onCancel={() => setConfirmDeleteCourse(false)}
      />

      <ConfirmModal
        isOpen={Boolean(taskToDelete)}
        title="Delete Task"
        message={
          taskToDelete
            ? `Are you sure you want to permanently delete "${taskToDelete.title}"?`
            : ''
        }
        confirmLabel="Delete Task"
        loading={mutating}
        onConfirm={handleDeleteTask}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}
