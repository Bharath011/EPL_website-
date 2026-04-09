import React from 'react';
import { NavLink } from 'react-router-dom';
import { ROUTES } from '../config/routes';

export default function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Primary Navigation">
      {ROUTES.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          [ {item.label} ]
        </NavLink>
      ))}
    </nav>
  );
}
