import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../api/AuthContext';

export default function Navbar() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">Network Manager</div>
      <div className="navbar-links">
        <NavLink to="/dashboard/contacts" className={({ isActive }) => (isActive ? 'active' : '')}>
          My Network
        </NavLink>
        <NavLink to="/dashboard/tasks" className={({ isActive }) => (isActive ? 'active' : '')}>
          Tasks &amp; Vision
        </NavLink>
      </div>
      <div className="navbar-user">
        <span>{admin?.username}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
