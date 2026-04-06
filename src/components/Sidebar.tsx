import React from 'react';
import { 
  LayoutDashboard, 
  ArrowUpRight, 
  ArrowDownLeft, 
  History, 
  Settings, 
  LogOut, 
  PieChart,
  Moon,
  Sun,
  Shield,
  ShieldAlert
} from 'lucide-react';
import { UserRole } from '../types';
import { cn } from '../lib/utils';

interface SidebarProps {
  role: UserRole;
  onRoleToggle: () => void;
  darkMode: boolean;
  onThemeToggle: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSignOut: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  role, 
  onRoleToggle, 
  darkMode, 
  onThemeToggle,
  activeTab,
  setActiveTab,
  onSignOut
}) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: History },
    { id: 'insights', label: 'Insights', icon: PieChart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 dark:shadow-none">
            <ArrowUpRight size={24} />
          </div>
          <span className="text-xl font-bold text-slate-900 dark:text-white">FinVue</span>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                activeTab === item.id 
                  ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 space-y-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Role</span>
          <button 
            onClick={onRoleToggle}
            className={cn(
              "flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-bold transition-colors",
              role === 'admin' 
                ? "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300" 
                : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
            )}
          >
            {role === 'admin' ? <Shield size={12} /> : <ShieldAlert size={12} />}
            {role.toUpperCase()}
          </button>
        </div>

        <button 
          onClick={onThemeToggle}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>

        <button 
          onClick={onSignOut}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};
