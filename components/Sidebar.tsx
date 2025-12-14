import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const Sidebar: React.FC = () => {
  const { logout, user } = useAuth();

  const navClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center px-6 py-3 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-primary bg-indigo-50 dark:bg-indigo-900/20 border-r-4 border-primary'
        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
    }`;

  return (
    <aside className="w-64 bg-white dark:bg-darkLighter border-r border-gray-200 dark:border-gray-700 flex flex-col h-full fixed left-0 top-0 z-10 transition-colors duration-200">
      <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-700">
        <Activity className="h-8 w-8 text-primary mr-2" />
        <span className="text-xl font-bold text-gray-900 dark:text-white">NexusAdmin</span>
      </div>

      <nav className="flex-1 mt-6">
        <div className="space-y-1">
          <NavLink to="/" end className={navClasses}>
            <LayoutDashboard className="h-5 w-5 mr-3" />
            Dashboard
          </NavLink>
          
          <NavLink to="/users" className={navClasses}>
            <Users className="h-5 w-5 mr-3" />
            Users
            {user?.role === UserRole.USER && <span className="ml-auto text-xs bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full">Read-only</span>}
          </NavLink>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center mb-4 px-2">
          <img src={user?.avatar} alt={user?.name} className="h-10 w-10 rounded-full object-cover ring-2 ring-primary/20" />
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-900 dark:text-white">{user?.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role.toLowerCase()}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg transition-colors"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
