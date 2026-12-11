import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BuildingIcon,
  ClipboardIcon,
  CloseIcon,
  DashboardIcon,
  FilePlusIcon,
  LogOutIcon,
  MenuIcon,
  ShieldIcon,
  UserIcon,
} from './Icons';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { logout, role } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-shell">
      {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar} />}

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <span className="brand-icon">
              <BuildingIcon size={22} />
            </span>
            <div>
              <div className="brand-title">HostelCare</div>
              <div className="brand-subtitle">Complaint Portal</div>
            </div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={closeSidebar}
            aria-label="Close navigation"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {role === 'admin' ? (
            <NavLink
              to="/admin-dashboard"
              onClick={closeSidebar}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <ShieldIcon size={18} />
              <span>Admin Dashboard</span>
            </NavLink>
          ) : (
            <>
              <NavLink
                to="/dashboard"
                onClick={closeSidebar}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <DashboardIcon size={18} />
                <span>Dashboard</span>
              </NavLink>

              <NavLink
                to="/submit-complaint"
                onClick={closeSidebar}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <FilePlusIcon size={18} />
                <span>Submit Complaint</span>
              </NavLink>

              <NavLink
                to="/my-complaints"
                onClick={closeSidebar}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <ClipboardIcon size={18} />
                <span>My Complaints</span>
              </NavLink>
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="user-role-badge">
            <UserIcon size={14} />
            <span>Role: {role || 'student'}</span>
          </div>
          <button type="button" className="btn-logout" onClick={handleLogout}>
            <LogOutIcon size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="topbar">
          <button
            type="button"
            className="menu-toggle-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <MenuIcon size={20} />
          </button>
          <h1 className="topbar-title">Hostel Complaint Management System</h1>
        </header>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
