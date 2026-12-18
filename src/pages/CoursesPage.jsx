import { BookOpen, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import ConfirmModal from '../components/common/ConfirmModal';
import { EmptyState } from '../components/common/FeedbackStates';
import CourseCard from '../components/courses/CourseCard';
import CourseFormModal from '../components/courses/CourseFormModal';
import { useApp } from '../hooks/useApp';

export default function CoursesPage() {
  const { courses, tasks, deleteCourse, mutating } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseToDelete, setCourseToDelete] = useState(null);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return courses;
    return courses.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.code.toLowerCase().includes(query) ||
        c.instructor.toLowerCase().includes(query)
    );
  }, [courses, searchQuery]);

  const handleOpenCreate = () => {
    setEditingCourse(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (course) => {
    setEditingCourse(course);
    setModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!courseToDelete) return;
    try {
      await deleteCourse(courseToDelete.id);
      setCourseToDelete(null);
    } catch {
      // Error notification handled by AppContext
    }
  };

  const linkedTaskCount = courseToDelete
    ? tasks.filter((t) => t.courseId === courseToDelete.id).length
    : 0;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Courses</h1>
          <p className="page-subtitle">
            Manage enrolled semester courses, instructors, and linked coursework.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={handleOpenCreate}>
          <Plus size={16} />
          Add Course
        </button>
      </div>

      <div className="filters-bar">
        <div className="search-input-wrap">
          <Search size={15} className="search-input-icon" />
          <input
            type="text"
            className="input"
            placeholder="Filter courses by name, code, or instructor..."
            aria-label="Filter courses"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          Showing {filteredCourses.length} of {courses.length} courses
        </span>
      </div>

      {filteredCourses.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title={courses.length === 0 ? 'No courses yet' : 'No matching courses'}
          description={
            courses.length === 0
              ? 'Add your first university course to start organizing lectures, labs, and deadlines.'
              : 'Try clearing or adjusting your course search query.'
          }
          action={
            courses.length === 0 ? (
              <button type="button" className="btn btn-primary" onClick={handleOpenCreate}>
                <Plus size={16} />
                Add Your First Course
              </button>
            ) : (
              <button type="button" className="btn btn-secondary" onClick={() => setSearchQuery('')}>
                Clear Search
              </button>
            )
          }
        />
      ) : (
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              tasks={tasks.filter((t) => t.courseId === course.id)}
              onEdit={handleOpenEdit}
              onDelete={setCourseToDelete}
            />
          ))}
        </div>
      )}

      <CourseFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        courseToEdit={editingCourse}
      />

      <ConfirmModal
        isOpen={Boolean(courseToDelete)}
        title="Delete Course"
        message={
          courseToDelete
            ? `Are you sure you want to delete "${courseToDelete.code} — ${courseToDelete.name}"?${
                linkedTaskCount > 0
                  ? ` This will also permanently remove ${linkedTaskCount} associated task(s).`
                  : ''
              }`
            : ''
        }
        confirmLabel="Delete Course"
        loading={mutating}
        onConfirm={handleConfirmDelete}
        onCancel={() => setCourseToDelete(null)}
      />
    </div>
  );
}
