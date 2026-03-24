import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItemClasses = (path) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      location.pathname === path ? 'bg-primary text-white' : 'text-slate-300 hover:bg-slate-700'
    }`;

  return (
    <div className="min-h-screen bg-slate-900 flex">
      <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col">
        <div className="px-4 py-4 border-b border-slate-800">
          <h1 className="text-lg font-semibold text-white">AI Expiry Tracker</h1>
          <p className="text-xs text-slate-400">
            Dark Store: {user?.storeId || 'N/A'}
          </p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          <Link to="/" className={navItemClasses('/')}>
            Dashboard
          </Link>
          <Link to="/inventory" className={navItemClasses('/inventory')}>
            Inventory
          </Link>
          <Link to="/add-item" className={navItemClasses('/add-item')}>
            Add Stock Entry
          </Link>
          <Link to="/alerts" className={navItemClasses('/alerts')}>
            Near-Expiry Alerts
          </Link>
        </nav>
        <div className="px-4 py-4 border-t border-slate-800 text-sm text-slate-300 flex items-center justify-between">
          <span>{user?.name}</span>
          <button
            onClick={logout}
            className="text-xs text-red-400 hover:text-red-300 underline"
          >
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 flex flex-col">
        <header className="px-6 py-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">
            {location.pathname === '/'
              ? 'Dashboard Overview'
              : location.pathname === '/inventory'
              ? 'Product Inventory'
              : location.pathname === '/add-item'
              ? 'Add New Stock Entry'
              : 'Near-Expiry Alerts'}
          </h2>
        </header>
        <div className="flex-1 p-6 overflow-y-auto bg-slate-900">{children}</div>
      </main>
    </div>
  );
};

export default Layout;

