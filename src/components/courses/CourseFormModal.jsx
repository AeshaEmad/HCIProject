import { useState } from 'react';
import { useApp } from '../../hooks/useApp';
import { useFocusOnOpen } from '../../hooks/useFocusOnOpen';
import { COURSE_COLORS } from '../../utils/taskHelpers';
import Modal from '../common/Modal';

function CourseFormBody({ courseToEdit, onClose }) {
  const { addCourse, editCourse, mutating } = useApp();
  const [form, setForm] = useState(() => ({
    name: courseToEdit?.name || '',
    code: courseToEdit?.code || '',
    instructor: courseToEdit?.instructor || '',
    description: courseToEdit?.description || '',
    color: courseToEdit?.color || COURSE_COLORS[0],
  }));
  const [errors, setErrors] = useState({});

  // Bonus B: Automatically focus the Course Name input whenever the modal opens
  const nameInputRef = useFocusOnOpen(true);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Course name is required.';
    if (!form.code.trim()) nextErrors.code = 'Course code is required.';
    if (!form.instructor.trim()) nextErrors.instructor = 'Instructor name is required.';
    if (!form.description.trim()) nextErrors.description = 'Course description is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      code: form.code.trim().toUpperCase(),
      instructor: form.instructor.trim(),
      description: form.description.trim(),
      color: form.color,
    };

    try {
      if (courseToEdit) {
        await editCourse(courseToEdit.id, payload);
      } else {
        await addCourse(payload);
      }
      onClose();
    } catch {
      // Error toast already handled by AppContext
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-grid" noValidate>
      <div>
        <label className="field-label" htmlFor="course-name">
          Course Name *
        </label>
        <input
          ref={nameInputRef}
          id="course-name"
          className="input"
          placeholder="e.g., Human-Computer Interaction"
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
        />
        {errors.name && <p className="field-error">{errors.name}</p>}
      </div>

      <div className="form-row-2">
        <div>
          <label className="field-label" htmlFor="course-code">
            Course Code *
          </label>
          <input
            id="course-code"
            className="input"
            placeholder="e.g., CS 301"
            value={form.code}
            onChange={(e) => setForm((prev) => ({ ...prev, code: e.target.value }))}
          />
          {errors.code && <p className="field-error">{errors.code}</p>}
        </div>

        <div>
          <label className="field-label" htmlFor="course-instructor">
            Instructor *
          </label>
          <input
            id="course-instructor"
            className="input"
            placeholder="e.g., Dr. Nadia Mansour"
            value={form.instructor}
            onChange={(e) => setForm((prev) => ({ ...prev, instructor: e.target.value }))}
          />
          {errors.instructor && <p className="field-error">{errors.instructor}</p>}
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="course-description">
          Description *
        </label>
        <textarea
          id="course-description"
          className="textarea"
          placeholder="Brief syllabus summary, grading notes, or focus areas..."
          value={form.description}
          onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
        />
        {errors.description && <p className="field-error">{errors.description}</p>}
      </div>

      <div>
        <span className="field-label">Course Accent Color</span>
        <div className="color-swatch-row">
          {COURSE_COLORS.map((hex) => (
            <button
              key={hex}
              type="button"
              className={`color-swatch ${form.color === hex ? 'selected' : ''}`}
              style={{ backgroundColor: hex }}
              onClick={() => setForm((prev) => ({ ...prev, color: hex }))}
              aria-label={`Select color ${hex}`}
            />
          ))}
        </div>
      </div>

      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" onClick={onClose} disabled={mutating}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={mutating}>
          {mutating ? 'Saving...' : courseToEdit ? 'Save Changes' : 'Create Course'}
        </button>
      </div>
    </form>
  );
}

export default function CourseFormModal({ isOpen, onClose, courseToEdit = null }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={courseToEdit ? `Edit ${courseToEdit.code}` : 'Add New Course'}
      subtitle="Organize your academic semester courses and instructors."
    >
      {isOpen && (
        <CourseFormBody
          key={courseToEdit?.id || 'new-course'}
          courseToEdit={courseToEdit}
          onClose={onClose}
        />
      )}
    </Modal>
  );
}
