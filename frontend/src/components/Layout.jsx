import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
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
            <span className="brand-icon">H</span>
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
            ✕
          </button>
        </div>

        
<nav className="sidebar-nav">
  {role === 'admin' ? (
    <NavLink
      to="/admin-dashboard"
      onClick={closeSidebar}
      className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
    >
      Admin Dashboard
    </NavLink>
  ) : (
    <>
      <NavLink
        to="/dashboard"
        onClick={closeSidebar}
        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/submit-complaint"
        onClick={closeSidebar}
        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
      >
        Submit Complaint
      </NavLink>

      <NavLink
        to="/my-complaints"
        onClick={closeSidebar}
        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
      >
        My Complaints
      </NavLink>
    </>
  )}
</nav>


        <div className="sidebar-footer">
          <div className="user-role-badge">Role: {role || 'student'}</div>
          <button type="button" className="btn-logout" onClick={handleLogout}>
            Logout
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
            ☰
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
