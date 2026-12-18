import { useState, type ReactNode } from 'react';
import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  LayoutDashboard,
  Map as MapIcon,
  Menu,
  Moon,
  Settings as SettingsIcon,
  Sun,
  Wrench,
  X,
  AlertTriangle,
  GraduationCap,
} from 'lucide-react';
import { useStore } from '../hooks/useStore';

const NAV = [
  { path: '', label: 'Dashboard', icon: LayoutDashboard },
  { path: 'subjects', label: 'My Subjects', icon: BookOpen },
  { path: 'roadmap', label: 'Learning Roadmap', icon: MapIcon },
  { path: 'tracker', label: 'Daily Tracker', icon: CalendarCheck },
  { path: 'tools', label: 'Tools & Technologies', icon: Wrench },
  { path: 'analytics', label: 'Progress Analytics', icon: BarChart3 },
  { path: 'settings', label: 'Settings', icon: SettingsIcon },
];

export function Layout({ section, children }: { section: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { data, updateSettings, warning, dismissWarning, saveError } = useStore();
  const dark = data.settings.theme === 'dark';

  return (
    <div className="app">
      <aside className={`sidebar${open ? ' sidebar-open' : ''}`}>
        <div className="brand">
          <span className="brand-logo">
            <GraduationCap size={20} />
          </span>
          <span>Learning Tracker</span>
          <button className="icon-btn sidebar-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>
        <nav>
          {NAV.map(({ path, label, icon: Icon }) => (
            <a key={path} href={`#/${path}`} className={`nav-link${section === path ? ' active' : ''}`} onClick={() => setOpen(false)}>
              <Icon size={18} />
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <button className="btn btn-ghost theme-btn" onClick={() => updateSettings({ theme: dark ? 'light' : 'dark' })}>
          {dark ? <Sun size={16} /> : <Moon size={16} />}
          {dark ? 'Light mode' : 'Dark mode'}
        </button>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}

      <div className="main">
        <header className="topbar">
          <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <strong>Learning Tracker</strong>
        </header>
        {(warning || saveError) && (
          <div className="banner" role="alert">
            <AlertTriangle size={16} />
            <span>{saveError ?? warning}</span>
            {!saveError && (
              <button className="icon-btn" onClick={dismissWarning} aria-label="Dismiss">
                <X size={16} />
              </button>
            )}
          </div>
        )}
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
