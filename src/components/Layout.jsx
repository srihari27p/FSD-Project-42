import React from 'react';
import { NavLink, Outlet, Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Layout.css';

const Icon = ({ name }) => {
  const icons = {
    logo: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    ),
    dashboard: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="4" rx="1.5" />
        <rect x="14" y="10" width="7" height="11" rx="1.5" />
        <rect x="3" y="13" width="7" height="8" rx="1.5" />
      </svg>
    ),
    jobs: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4.2-4.2" />
      </svg>
    ),
    applications: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </svg>
    ),
    hours: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6l4 2" />
      </svg>
    ),
    performance: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 19V11M12 19V5M19 19v-8" />
      </svg>
    ),
    postings: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5h8v2" />
      </svg>
    ),
    logout: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
        <path d="m16 17 5-5-5-5" />
        <path d="M21 12H9" />
      </svg>
    ),
  };

  return <span className="icon-wrap">{icons[name]}</span>;
};

const Layout = () => {
  const { user, logout } = useApp();

  if (!user) {
    return <Navigate to="/login" />;
  }

  const studentItems = [
    { to: '/student', label: 'Dashboard', icon: 'dashboard' },
    { to: '/jobs', label: 'Browse Jobs', icon: 'jobs' },
    { to: '/student/applications', label: 'My Applications', icon: 'applications' },
    { to: '/student/hours', label: 'Log Hours', icon: 'hours' },
    { to: '/student/performance', label: 'Performance', icon: 'performance' },
  ];

  const adminItems = [
    { to: '/admin', label: 'Dashboard', icon: 'dashboard' },
    { to: '/admin/jobs', label: 'Job Postings', icon: 'postings' },
    { to: '/admin/applications', label: 'Applications', icon: 'applications' },
    { to: '/admin/hours', label: 'Hours Tracking', icon: 'hours' },
  ];

  const navItems = user?.role === 'admin' ? adminItems : studentItems;

  return (
    <div className="portal-layout">
      <header className="portal-header">
        <div className="brand-block">
          <Icon name="logo" />
          <h1>Work-Study Portal</h1>
        </div>
        <div className="user-box">
          <div className="user-meta">
            <span className="user-name">{user?.name}</span>
            <span className="user-role">{user?.role === 'admin' ? 'Administrator' : 'Student'}</span>
          </div>
          <button className="logout-btn" onClick={logout} type="button">
            <Icon name="logout" />
            Logout
          </button>
        </div>
      </header>

      <div className="portal-body">
        <aside className="sidebar">
          <nav className="nav-list">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
              >
                <Icon name={item.icon} />
                <span className="label">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="main-area">
          <div className="content-container">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
