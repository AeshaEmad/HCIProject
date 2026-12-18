import { Menu, Moon, Plus, Sun } from 'lucide-react';

/**
 * Top navigation bar: mobile menu trigger, page title,
 * theme toggle and quick task action.
 */
export default function Navbar({
  title,
  theme,
  onToggleTheme,
  onOpenSidebar,
  onQuickAdd,
  canQuickAdd = true,
}) {
  const targetTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="icon-btn mobile-menu-btn"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>
        <span className="topbar-title">{title}</span>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          title={`Switch to ${targetTheme} mode`}
          aria-label={`Switch to ${targetTheme} mode`}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={onQuickAdd}
          disabled={!canQuickAdd}
          title={canQuickAdd ? 'Quick Add Task' : 'Add a course first before creating a task'}
        >
          <Plus size={15} />
          Quick Task
        </button>
      </div>
    </header>
  );
}
