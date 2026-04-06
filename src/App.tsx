import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Card } from './components/Card';
import { DashboardCharts } from './components/DashboardCharts';
import { TransactionsTable } from './components/TransactionsTable';
import { InsightsSection } from './components/InsightsSection';
import { SettingsTab } from './components/SettingsTab';
import { useFinanceData } from './hooks/useFinanceData';
import { formatCurrency, cn } from './lib/utils';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Bell,
  Search,
  User,
  ArrowUpRight,
  ArrowDownLeft,
  AlertCircle,
  Settings,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { 
    transactions, 
    stats, 
    role, 
    setRole, 
    darkMode, 
    setDarkMode,
    addTransaction,
    deleteTransaction,
    user,
    setUser,
    notifications,
    markAllRead,
    signOut
  } = useFinanceData();

  const [activeTab, setActiveTab] = useState('overview');
  const [globalSearch, setGlobalSearch] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const toggleRole = () => setRole(role === 'admin' ? 'viewer' : 'admin');
  const toggleTheme = () => setDarkMode(!darkMode);

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearch.trim()) {
      setActiveTab('transactions');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Sidebar 
        role={role} 
        onRoleToggle={toggleRole} 
        darkMode={darkMode} 
        onThemeToggle={toggleTheme}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSignOut={signOut}
      />

      <main className="pl-64 min-h-screen">
        {/* Header */}
        <header className="h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between sticky top-0 z-40">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white capitalize">
              {activeTab}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Welcome back, {user.name}! Here's what's happening with your money.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <form onSubmit={handleGlobalSearch} className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search transactions..." 
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none w-64 transition-all dark:text-white"
              />
            </form>
            
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowUserMenu(false);
                }}
                className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all relative"
              >
                <Bell size={20} />
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full border-2 border-white dark:border-slate-900"></span>
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <h3 className="font-bold text-slate-900 dark:text-white">Notifications</h3>
                      <button onClick={markAllRead} className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline">Mark all as read</button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map(n => (
                        <div key={n.id} className={cn("p-4 border-b border-slate-50 dark:border-slate-800/50 last:border-0", !n.read && "bg-indigo-50/50 dark:bg-indigo-900/10")}>
                          <p className="text-sm text-slate-800 dark:text-slate-200">{n.text}</p>
                          <span className="text-xs text-slate-400 mt-1 block">{n.time}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <div 
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowNotifications(false);
                }}
                className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all"
              >
                <User size={20} />
              </div>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden p-2"
                  >
                    <div className="p-3 border-b border-slate-100 dark:border-slate-800 mb-2">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{user.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                    </div>
                    <button onClick={() => { setActiveTab('settings'); setShowUserMenu(false); }} className="w-full flex items-center gap-2 p-2 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all">
                      <Settings size={16} /> Settings
                    </button>
                    <button onClick={signOut} className="w-full flex items-center gap-2 p-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all">
                      <LogOut size={16} /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto space-y-8">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card title="Total Balance" icon={<Wallet size={20} />}>
                    <div className="mt-2">
                      <span className="text-3xl font-bold text-slate-900 dark:text-white">
                        {formatCurrency(stats.totalBalance)}
                      </span>
                      <div className="flex items-center gap-1 mt-2 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                        <TrendingUp size={14} />
                        <span>+12.5% from last month</span>
                      </div>
                    </div>
                  </Card>
                  <Card title="Total Income" icon={<ArrowUpRight size={20} className="text-emerald-500" />}>
                    <div className="mt-2">
                      <span className="text-3xl font-bold text-slate-900 dark:text-white">
                        {formatCurrency(stats.totalIncome)}
                      </span>
                      <div className="flex items-center gap-1 mt-2 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                        <TrendingUp size={14} />
                        <span>On track with budget</span>
                      </div>
                    </div>
                  </Card>
                  <Card title="Total Expenses" icon={<ArrowDownLeft size={20} className="text-rose-500" />}>
                    <div className="mt-2">
                      <span className="text-3xl font-bold text-slate-900 dark:text-white">
                        {formatCurrency(stats.totalExpenses)}
                      </span>
                      <div className="flex items-center gap-1 mt-2 text-rose-600 dark:text-rose-400 text-sm font-medium">
                        <TrendingDown size={14} />
                        <span>-4.2% from last month</span>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Charts */}
                <DashboardCharts stats={stats} darkMode={darkMode} />

                {/* Recent Transactions Preview */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Transactions</h2>
                    <button 
                      onClick={() => setActiveTab('transactions')}
                      className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                    >
                      View All
                    </button>
                  </div>
                  <TransactionsTable 
                    transactions={transactions.slice(0, 5)} 
                    role={role} 
                    onDelete={deleteTransaction}
                    onAdd={addTransaction}
                  />
                </div>
              </motion.div>
            )}

            {activeTab === 'transactions' && (
              <motion.div 
                key="transactions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">All Transactions</h2>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                    <AlertCircle size={16} className="text-amber-600 dark:text-amber-400" />
                    <span className="text-xs font-medium text-amber-700 dark:text-amber-300">
                      {role === 'viewer' ? 'Read-only access' : 'Full administrative access'}
                    </span>
                  </div>
                </div>
                <TransactionsTable 
                  transactions={transactions} 
                  role={role} 
                  onDelete={deleteTransaction}
                  onAdd={addTransaction}
                  initialSearch={globalSearch}
                />
              </motion.div>
            )}

            {activeTab === 'insights' && (
              <motion.div 
                key="insights"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Financial Insights</h2>
                <InsightsSection stats={stats} />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card title="Monthly Comparison">
                    <div className="h-[300px] w-full mt-4">
                      <DashboardCharts stats={stats} darkMode={darkMode} />
                    </div>
                  </Card>
                  <Card title="Spending Observations">
                    <div className="space-y-4 mt-4">
                      <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800">
                        <h5 className="font-bold text-indigo-900 dark:text-indigo-300 mb-1">Subscription Audit</h5>
                        <p className="text-sm text-indigo-700 dark:text-indigo-400">You have 3 active entertainment subscriptions totaling $45/mo. Consider canceling unused ones.</p>
                      </div>
                      <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                        <h5 className="font-bold text-emerald-900 dark:text-emerald-300 mb-1">Income Growth</h5>
                        <p className="text-sm text-emerald-700 dark:text-emerald-400">Your freelance income has increased by 15% this month compared to the previous average.</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </motion.div>
            )}
            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Settings</h2>
                <SettingsTab user={user} setUser={setUser} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

