import { Transaction } from './types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2024-03-01', amount: 2500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: '2', date: '2024-03-02', amount: 120, category: 'Groceries', type: 'expense', description: 'Weekly Groceries' },
  { id: '3', date: '2024-03-05', amount: 45, category: 'Dining', type: 'expense', description: 'Lunch with team' },
  { id: '4', date: '2024-03-10', amount: 800, category: 'Rent', type: 'expense', description: 'Monthly Rent' },
  { id: '5', date: '2024-03-12', amount: 60, category: 'Transport', type: 'expense', description: 'Fuel' },
  { id: '6', date: '2024-03-15', amount: 150, category: 'Shopping', type: 'expense', description: 'New shoes' },
  { id: '7', date: '2024-03-18', amount: 200, category: 'Freelance', type: 'income', description: 'Logo Design Project' },
  { id: '8', date: '2024-03-20', amount: 30, category: 'Entertainment', type: 'expense', description: 'Netflix Subscription' },
  { id: '9', date: '2024-03-22', amount: 90, category: 'Groceries', type: 'expense', description: 'Mid-month groceries' },
  { id: '10', date: '2024-03-25', amount: 1200, category: 'Bonus', type: 'income', description: 'Performance Bonus' },
  { id: '11', date: '2024-03-28', amount: 200, category: 'Utilities', type: 'expense', description: 'Electricity & Water' },
  { id: '12', date: '2024-03-30', amount: 50, category: 'Dining', type: 'expense', description: 'Dinner out' },
];

export const CATEGORY_COLORS: Record<string, string> = {
  Salary: '#10b981',
  Groceries: '#f59e0b',
  Dining: '#ef4444',
  Rent: '#6366f1',
  Transport: '#8b5cf6',
  Shopping: '#ec4899',
  Freelance: '#34d399',
  Entertainment: '#f43f5e',
  Bonus: '#059669',
  Utilities: '#64748b',
};

export const MONTHLY_TREND_DATA = [
  { month: 'Oct', balance: 4200, income: 5000, expenses: 800 },
  { month: 'Nov', balance: 4800, income: 5200, expenses: 400 },
  { month: 'Dec', balance: 3500, income: 4500, expenses: 1000 },
  { month: 'Jan', balance: 5100, income: 6000, expenses: 900 },
  { month: 'Feb', balance: 4900, income: 5500, expenses: 600 },
  { month: 'Mar', balance: 5800, income: 7000, expenses: 1200 },
];
