import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-container">
      <nav className="sidebar">
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ color: 'var(--primary-color)' }}>TeamSync</h2>
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>{user?.name}</p>
          <p className="badge badge-in_progress" style={{ display: 'inline-block', marginTop: '0.5rem' }}>{user?.role}</p>
        </div>
        
        <div style={{ flex: 1 }}>
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>
          <NavLink to="/projects" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <FolderKanban size={20} />
            Projects
          </NavLink>
        </div>

        <button onClick={handleLogout} className="nav-link" style={{ background: 'none', border: 'none', width: '100%', cursor: 'pointer', textAlign: 'left', color: 'var(--danger-color)' }}>
          <LogOut size={20} />
          Logout
        </button>
      </nav>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
