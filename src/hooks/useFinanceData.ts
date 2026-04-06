import { useState, useMemo, useEffect } from 'react';
import { Transaction, UserRole, DashboardStats } from '../types';
import { MOCK_TRANSACTIONS, MONTHLY_TREND_DATA, CATEGORY_COLORS } from '../constants';

export function useFinanceData() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('finvue_transactions');
    return saved ? JSON.parse(saved) : MOCK_TRANSACTIONS;
  });

  const [role, setRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('finvue_role');
    return (saved as UserRole) || 'admin';
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('finvue_darkmode');
    return saved === 'true';
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('finvue_user');
    return saved ? JSON.parse(saved) : { name: 'Kiran', email: 'kirankiranbv16@gmail.com', currency: 'USD' };
  });

  const [notifications, setNotifications] = useState([
    { id: '1', text: 'Monthly salary deposited', time: '2h ago', read: false },
    { id: '2', text: 'Rent payment successful', time: '1d ago', read: true },
  ]);

  useEffect(() => {
    localStorage.setItem('finvue_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finvue_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('finvue_darkmode', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('finvue_user', JSON.stringify(user));
  }, [user]);

  const stats = useMemo((): DashboardStats => {
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
    
    const totalExpenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);

    const categoryMap: Record<string, number> = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      });

    const categoryBreakdown = Object.entries(categoryMap).map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] || '#94a3b8',
    }));

    return {
      totalBalance: totalIncome - totalExpenses,
      totalIncome,
      totalExpenses,
      monthlyTrend: MONTHLY_TREND_DATA,
      categoryBreakdown,
    };
  }, [transactions]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    if (role !== 'admin') return;
    const newTransaction = {
      ...transaction,
      id: Math.random().toString(36).substr(2, 9),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    if (role !== 'admin') return;
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const signOut = () => {
    localStorage.clear();
    window.location.reload();
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return {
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
  };
}
