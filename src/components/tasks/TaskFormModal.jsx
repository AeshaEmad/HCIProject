import { useState } from 'react';
import { useApp } from '../../hooks/useApp';
import { useFocusOnOpen } from '../../hooks/useFocusOnOpen';
import { TASK_PRIORITIES, TASK_STATUSES } from '../../utils/taskHelpers';
import Modal from '../common/Modal';

function TaskFormBody({ taskToEdit, defaultCourseId, onClose }) {
  const { courses, addTask, editTask, mutating } = useApp();
  const [form, setForm] = useState(() => {
    const todayIso = new Date().toISOString().slice(0, 10);
    return {
      title: taskToEdit?.title || '',
      description: taskToEdit?.description || '',
      courseId: taskToEdit?.courseId || defaultCourseId || courses[0]?.id || '',
      dueDate: taskToEdit?.dueDate || todayIso,
      priority: taskToEdit?.priority || 'Medium',
      status: taskToEdit?.status || 'To Do',
    };
  });
  const [errors, setErrors] = useState({});

  // Bonus B: Automatically focus the Task Title input when modal opens
  const titleInputRef = useFocusOnOpen(true);

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Task title is required.';
    if (!form.courseId) nextErrors.courseId = 'Please associate this task with a course.';
    if (!form.dueDate) nextErrors.dueDate = 'Due date is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      courseId: form.courseId,
      dueDate: form.dueDate,
      priority: form.priority,
      status: form.status,
    };

    try {
      if (taskToEdit) {
        await editTask(taskToEdit.id, payload);
      } else {
        await addTask(payload);
      }
      onClose();
    } catch {
      // Error toast already handled by AppContext
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-grid" noValidate>
      <div>
        <label className="field-label" htmlFor="task-title">
          Task Title *
        </label>
        <input
          ref={titleInputRef}
          id="task-title"
          className="input"
          placeholder="e.g., Submit Usability Study Draft"
          value={form.title}
          onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
        />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div>
        <label className="field-label" htmlFor="task-description">
          Description
        </label>
        <textarea
          id="task-description"
          className="textarea"
          placeholder="Add requirements, deliverables, or helpful notes..."
          value={form.description}
          onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
        />
      </div>

      <div className="form-row-2">
        <div>
          <label className="field-label" htmlFor="task-course">
            Associated Course *
          </label>
          <select
            id="task-course"
            className="select"
            value={form.courseId}
            onChange={(e) => setForm((prev) => ({ ...prev, courseId: e.target.value }))}
          >
            {courses.length === 0 ? (
              <option value="">No courses available</option>
            ) : (
              courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.code} — {course.name}
                </option>
              ))
            )}
          </select>
          {errors.courseId && <p className="field-error">{errors.courseId}</p>}
        </div>

        <div>
          <label className="field-label" htmlFor="task-due-date">
            Due Date *
          </label>
          <input
            id="task-due-date"
            type="date"
            className="input"
            value={form.dueDate}
            onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
          />
          {errors.dueDate && <p className="field-error">{errors.dueDate}</p>}
        </div>
      </div>

      <div className="form-row-2">
        <div>
          <label className="field-label" htmlFor="task-priority">
            Priority
          </label>
          <select
            id="task-priority"
            className="select"
            value={form.priority}
            onChange={(e) => setForm((prev) => ({ ...prev, priority: e.target.value }))}
          >
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="task-status">
            Status
          </label>
          <select
            id="task-status"
            className="select"
            value={form.status}
            onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
          >
            {TASK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" onClick={onClose} disabled={mutating}>
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={mutating || courses.length === 0}
        >
          {mutating ? 'Saving...' : taskToEdit ? 'Save Task' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}

export default function TaskFormModal({
  isOpen,
  onClose,
  taskToEdit = null,
  defaultCourseId = '',
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={taskToEdit ? 'Edit Task' : 'Create Academic Task'}
      subtitle="Track assignments, labs, readings, and exam prep."
    >
      {isOpen && (
        <TaskFormBody
          key={taskToEdit?.id || `new-task-${defaultCourseId}`}
          taskToEdit={taskToEdit}
          defaultCourseId={defaultCourseId}
          onClose={onClose}
        />
      )}
    </Modal>
  );
}
