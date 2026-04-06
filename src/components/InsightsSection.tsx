import React from 'react';
import { TrendingUp, TrendingDown, AlertCircle, Lightbulb } from 'lucide-react';
import { DashboardStats } from '../types';
import { formatCurrency, cn } from '../lib/utils';

interface InsightsProps {
  stats: DashboardStats;
}

export const InsightsSection: React.FC<InsightsProps> = ({ stats }) => {
  const highestSpending = [...stats.categoryBreakdown].sort((a, b) => b.value - a.value)[0];
  const savingsRate = stats.totalIncome > 0 ? ((stats.totalIncome - stats.totalExpenses) / stats.totalIncome) * 100 : 0;

  const insights = [
    {
      title: 'Highest Spending',
      value: highestSpending ? highestSpending.name : 'N/A',
      desc: highestSpending ? `You spent ${formatCurrency(highestSpending.value)} on ${highestSpending.name} this month.` : 'No expenses recorded.',
      icon: TrendingUp,
      color: 'text-rose-600 bg-rose-50 dark:bg-rose-900/20 dark:text-rose-400',
    },
    {
      title: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      desc: savingsRate > 20 ? 'Great job! You are saving more than 20% of your income.' : 'Try to reduce non-essential spending to increase your savings.',
      icon: TrendingDown,
      color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400',
    },
    {
      title: 'Budget Alert',
      value: stats.totalExpenses > stats.totalIncome * 0.8 ? 'High' : 'Normal',
      desc: stats.totalExpenses > stats.totalIncome * 0.8 ? 'Your expenses are reaching 80% of your income.' : 'Your spending is well within your income limits.',
      icon: AlertCircle,
      color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400',
    },
    {
      title: 'Smart Tip',
      value: 'Diversify',
      desc: 'Consider investing your surplus balance into low-risk index funds for long-term growth.',
      icon: Lightbulb,
      color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 dark:text-indigo-400',
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {insights.map((insight, i) => (
        <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className={cn("p-2 rounded-xl", insight.color)}>
              <insight.icon size={20} />
            </div>
            <span className="text-sm font-bold text-slate-900 dark:text-white">{insight.value}</span>
          </div>
          <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">{insight.title}</h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{insight.desc}</p>
        </div>
      ))}
    </div>
  );
};

