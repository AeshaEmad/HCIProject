import { useCallback, useEffect, useMemo, useState } from 'react';
import { coursesApi } from '../api/coursesApi';
import { profileApi } from '../api/profileApi';
import { tasksApi } from '../api/tasksApi';
import { useTheme } from '../hooks/useTheme';
import { AppContext } from './contexts';

export function AppProvider({ children }) {
  const { setTheme } = useTheme();
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mutating, setMutating] = useState(false);
  const [error, setError] = useState(null);
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  }, []);

  const loadWorkspace = useCallback(async () => {
    const [coursesData, tasksData, profileData] = await Promise.all([
      coursesApi.getAll(),
      tasksApi.getAll(),
      profileApi.get(),
    ]);
    return { coursesData, tasksData, profileData };
  }, []);

  const refreshData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { coursesData, tasksData, profileData } = await loadWorkspace();
      setCourses(Array.isArray(coursesData) ? coursesData : []);
      setTasks(Array.isArray(tasksData) ? tasksData : []);
      setProfile(profileData || null);

      if (profileData?.preferences?.theme) {
        setTheme(profileData.preferences.theme);
      }
    } catch (err) {
      setError(err.message || 'Failed to load Campus Flow data.');
    } finally {
      setLoading(false);
    }
  }, [loadWorkspace, setTheme]);

  useEffect(() => {
    let active = true;

    loadWorkspace()
      .then(({ coursesData, tasksData, profileData }) => {
        if (!active) return;
        setCourses(Array.isArray(coursesData) ? coursesData : []);
        setTasks(Array.isArray(tasksData) ? tasksData : []);
        setProfile(profileData || null);
        if (profileData?.preferences?.theme) {
          setTheme(profileData.preferences.theme);
        }
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Failed to load Campus Flow data.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [loadWorkspace, setTheme]);

  // --- Courses CRUD ---
  const addCourse = useCallback(
    async (coursePayload) => {
      setMutating(true);
      try {
        const created = await coursesApi.create(coursePayload);
        setCourses((prev) => [created, ...prev]);
        notify(`Course "${created.code}" added successfully.`);
        return created;
      } catch (err) {
        notify(err.message, 'error');
        throw err;
      } finally {
        setMutating(false);
      }
    },
    [notify]
  );

  const editCourse = useCallback(
    async (id, coursePayload) => {
      setMutating(true);
      try {
        const existing = courses.find((c) => c.id === id);
        const updated = await coursesApi.update(id, { ...existing, ...coursePayload });
        setCourses((prev) => prev.map((c) => (c.id === id ? updated : c)));
        notify(`Course "${updated.code}" updated.`);
        return updated;
      } catch (err) {
        notify(err.message, 'error');
        throw err;
      } finally {
        setMutating(false);
      }
    },
    [courses, notify]
  );

  const deleteCourse = useCallback(
    async (id) => {
      setMutating(true);
      try {
        const linkedTasks = tasks.filter((t) => t.courseId === id);
        await Promise.all(linkedTasks.map((t) => tasksApi.remove(t.id)));
        await coursesApi.remove(id);

        setTasks((prev) => prev.filter((t) => t.courseId !== id));
        setCourses((prev) => prev.filter((c) => c.id !== id));
        notify(
          linkedTasks.length > 0
            ? `Course and ${linkedTasks.length} associated task(s) deleted.`
            : 'Course deleted successfully.'
        );
      } catch (err) {
        notify(err.message, 'error');
        throw err;
      } finally {
        setMutating(false);
      }
    },
    [tasks, notify]
  );

  // --- Tasks CRUD ---
  const addTask = useCallback(
    async (taskPayload) => {
      setMutating(true);
      try {
        const created = await tasksApi.create(taskPayload);
        setTasks((prev) => [created, ...prev]);
        notify(`Task "${created.title}" created.`);
        return created;
      } catch (err) {
        notify(err.message, 'error');
        throw err;
      } finally {
        setMutating(false);
      }
    },
    [notify]
  );

  const editTask = useCallback(
    async (id, taskPayload) => {
      setMutating(true);
      try {
        const existing = tasks.find((t) => t.id === id);
        const updated = await tasksApi.update(id, { ...existing, ...taskPayload });
        setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
        notify(`Task "${updated.title}" updated.`);
        return updated;
      } catch (err) {
        notify(err.message, 'error');
        throw err;
      } finally {
        setMutating(false);
      }
    },
    [tasks, notify]
  );

  const updateTaskStatus = useCallback(
    async (id, status) => {
      setMutating(true);
      try {
        const updated = await tasksApi.patch(id, { status });
        setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
        notify(`Moved task to "${status}".`);
        return updated;
      } catch (err) {
        notify(err.message, 'error');
        throw err;
      } finally {
        setMutating(false);
      }
    },
    [notify]
  );

  const deleteTask = useCallback(
    async (id) => {
      setMutating(true);
      try {
        await tasksApi.remove(id);
        setTasks((prev) => prev.filter((t) => t.id !== id));
        notify('Task deleted.');
      } catch (err) {
        notify(err.message, 'error');
        throw err;
      } finally {
        setMutating(false);
      }
    },
    [notify]
  );

  // --- Profile & Preferences ---
  const saveProfile = useCallback(
    async (profileUpdates) => {
      setMutating(true);
      try {
        const merged = {
          ...(profile || {}),
          ...profileUpdates,
          preferences: {
            ...(profile?.preferences || {}),
            ...(profileUpdates.preferences || {}),
          },
        };
        const updated = await profileApi.patch(merged);
        setProfile(updated);
        if (updated?.preferences?.theme) {
          setTheme(updated.preferences.theme);
        }
        notify('Profile & preferences saved.');
        return updated;
      } catch (err) {
        notify(err.message, 'error');
        throw err;
      } finally {
        setMutating(false);
      }
    },
    [profile, setTheme, notify]
  );

  const switchThemeWithSync = useCallback(
    async (nextTheme) => {
      setTheme(nextTheme);
      if (!profile) return;
      try {
        const updated = await profileApi.patch({
          preferences: {
            ...(profile.preferences || {}),
            theme: nextTheme,
          },
        });
        setProfile(updated);
      } catch {
        // Keep local theme active even if background sync fails briefly
      }
    },
    [profile, setTheme]
  );

  const courseMap = useMemo(() => {
    const map = new Map();
    for (const course of courses) {
      map.set(course.id, course);
    }
    return map;
  }, [courses]);

  const value = {
    courses,
    tasks,
    profile,
    courseMap,
    loading,
    mutating,
    error,
    toasts,
    dismissToast,
    notify,
    refreshData,
    addCourse,
    editCourse,
    deleteCourse,
    addTask,
    editTask,
    updateTaskStatus,
    deleteTask,
    saveProfile,
    switchThemeWithSync,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
