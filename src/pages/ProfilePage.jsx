import { Columns3, Edit2, List, Moon, Save, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { useFocusOnOpen } from '../hooks/useFocusOnOpen';
import { useTheme } from '../hooks/useTheme';

function getInitials(name = 'Student') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

function createFormState(profile) {
  return {
    name: profile?.name || '',
    email: profile?.email || '',
    university: profile?.university || '',
    major: profile?.major || '',
    academicYear: profile?.academicYear || '',
    bio: profile?.bio || '',
  };
}

export default function ProfilePage() {
  const { profile, saveProfile, switchThemeWithSync, mutating } = useApp();
  const { theme } = useTheme();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(() => createFormState(profile));
  const [errors, setErrors] = useState({});

  // Bonus B: Auto-focus the student name field when entering edit mode
  const nameInputRef = useFocusOnOpen(isEditing);

  const handleStartEdit = () => {
    setForm(createFormState(profile));
    setErrors({});
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setForm(createFormState(profile));
    setErrors({});
    setIsEditing(false);
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.email.trim()) nextErrors.email = 'Email address is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      await saveProfile({
        name: form.name.trim(),
        email: form.email.trim(),
        university: form.university.trim(),
        major: form.major.trim(),
        academicYear: form.academicYear.trim(),
        bio: form.bio.trim(),
      });
      setIsEditing(false);
    } catch {
      // Handled by AppContext toast
    }
  };

  const handleDefaultViewChange = async (view) => {
    try {
      await saveProfile({
        preferences: {
          defaultTaskView: view,
        },
      });
    } catch {
      // Handled by AppContext
    }
  };

  const currentDefaultView = profile?.preferences?.defaultTaskView || 'list';

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile &amp; Settings</h1>
          <p className="page-subtitle">
            Manage your student information and personalize your Campus Flow workspace.
          </p>
        </div>

        {!isEditing && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleStartEdit}
          >
            <Edit2 size={15} />
            Edit Profile
          </button>
        )}
      </div>

      <div className="profile-grid">
        {/* Student Information Card */}
        <section className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22 }}>
            <div className="avatar-circle lg">{getInitials(profile?.name)}</div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                {profile?.name || 'Student'}
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {profile?.email || 'student@campus.edu'}
              </p>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                {profile?.major} · {profile?.academicYear}
              </p>
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleSaveProfile} className="form-grid" noValidate>
              <div className="form-row-2">
                <div>
                  <label className="field-label" htmlFor="profile-name">
                    Full Name *
                  </label>
                  <input
                    ref={nameInputRef}
                    id="profile-name"
                    className="input"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  />
                  {errors.name && <p className="field-error">{errors.name}</p>}
                </div>

                <div>
                  <label className="field-label" htmlFor="profile-email">
                    University Email *
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    className="input"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  />
                  {errors.email && <p className="field-error">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="profile-university">
                  University / Faculty
                </label>
                <input
                  id="profile-university"
                  className="input"
                  value={form.university}
                  onChange={(e) => setForm((prev) => ({ ...prev, university: e.target.value }))}
                />
              </div>

              <div className="form-row-2">
                <div>
                  <label className="field-label" htmlFor="profile-major">
                    Major
                  </label>
                  <input
                    id="profile-major"
                    className="input"
                    value={form.major}
                    onChange={(e) => setForm((prev) => ({ ...prev, major: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="profile-year">
                    Academic Year
                  </label>
                  <input
                    id="profile-year"
                    className="input"
                    value={form.academicYear}
                    onChange={(e) => setForm((prev) => ({ ...prev, academicYear: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="profile-bio">
                  Bio / Study Focus
                </label>
                <textarea
                  id="profile-bio"
                  className="textarea"
                  value={form.bio}
                  onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCancelEdit}
                  disabled={mutating}
                >
                  <X size={15} />
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={mutating}>
                  <Save size={15} />
                  {mutating ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-row-2">
                <div>
                  <span className="field-label">University / Faculty</span>
                  <p style={{ fontWeight: 500, fontSize: '0.92rem' }}>
                    {profile?.university || '—'}
                  </p>
                </div>
                <div>
                  <span className="field-label">Major</span>
                  <p style={{ fontWeight: 500, fontSize: '0.92rem' }}>
                    {profile?.major || '—'}
                  </p>
                </div>
              </div>

              <div>
                <span className="field-label">Academic Year</span>
                <p style={{ fontWeight: 500, fontSize: '0.92rem' }}>
                  {profile?.academicYear || '—'}
                </p>
              </div>

              <div>
                <span className="field-label">Bio / Study Focus</span>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  {profile?.bio || 'No bio added yet.'}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Preferences Card */}
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h2 className="card-title">Workspace Preferences</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 3 }}>
              Preferences are saved directly to your student profile via the API.
            </p>
          </div>

          <div>
            <span className="field-label">Theme Selection</span>
            <div className="theme-choice-grid">
              <button
                type="button"
                className={`theme-choice-card ${theme === 'light' ? 'active' : ''}`}
                onClick={() => switchThemeWithSync('light')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Sun size={16} />
                  Light Mode
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Clean Notion-inspired daylight workspace
                </span>
              </button>

              <button
                type="button"
                className={`theme-choice-card ${theme === 'dark' ? 'active' : ''}`}
                onClick={() => switchThemeWithSync('dark')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Moon size={16} />
                  Dark Mode
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Low-glare slate theme for late study nights
                </span>
              </button>
            </div>
          </div>

          <div>
            <span className="field-label">Default Tasks Layout</span>
            <div className="theme-choice-grid">
              <button
                type="button"
                className={`theme-choice-card ${currentDefaultView === 'list' ? 'active' : ''}`}
                onClick={() => handleDefaultViewChange('list')}
                disabled={mutating}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <List size={16} />
                  List View
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Todoist-style structured task rows
                </span>
              </button>

              <button
                type="button"
                className={`theme-choice-card ${currentDefaultView === 'board' ? 'active' : ''}`}
                onClick={() => handleDefaultViewChange('board')}
                disabled={mutating}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Columns3 size={16} />
                  Board View
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Trello-style status columns
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
