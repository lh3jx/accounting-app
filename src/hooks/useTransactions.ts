import { useState, useEffect, useCallback, useMemo } from 'react';
import { Transaction, TransactionType, FilterOptions, CategoryStat, MonthlyStat } from '../types';
import { loadTransactions, saveTransactions } from '../utils/storage';
import { getCurrentMonth } from '../utils/format';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => loadTransactions());

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString()
    };
    setTransactions(prev => [newTransaction, ...prev]);
  }, []);

  const updateTransaction = useCallback((id: string, updated: Partial<Transaction>) => {
    setTransactions(prev => 
      prev.map(transaction => 
        transaction.id === id ? { ...transaction, ...updated } : transaction
      )
    );
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(transaction => transaction.id !== id));
  }, []);

  const getFilteredTransactions = useCallback((filters: FilterOptions): Transaction[] => {
    return transactions.filter(transaction => {
      if (filters.category && filters.category !== 'all' && transaction.category !== filters.category) {
        return false;
      }
      if (filters.type && filters.type !== 'all' && transaction.type !== filters.type) {
        return false;
      }
      if (filters.dateFrom && transaction.date < filters.dateFrom) {
        return false;
      }
      if (filters.dateTo && transaction.date > filters.dateTo) {
        return false;
      }
      if (filters.keyword) {
        const keyword = filters.keyword.toLowerCase();
        const matchDescription = transaction.description.toLowerCase().includes(keyword);
        const matchCategory = transaction.category.toLowerCase().includes(keyword);
        if (!matchDescription && !matchCategory) {
          return false;
        }
      }
      return true;
    });
  }, [transactions]);

  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getFilteredTransactions
  };
};

export const useTransactionStats = (transactions: Transaction[]) => {
  // 计算总资产
  const totalAssets = useMemo(() => {
    return transactions.reduce((total, transaction) => {
      return transaction.type === 'income' 
        ? total + transaction.amount 
        : total - transaction.amount;
    }, 0);
  }, [transactions]);

  // 计算本月收支
  const monthlySummary = useMemo(() => {
    const currentMonth = getCurrentMonth();
    return transactions
      .filter(t => t.date.startsWith(currentMonth))
      .reduce(
        (summary, t) => {
          if (t.type === 'income') {
            summary.income += t.amount;
          } else {
            summary.expense += t.amount;
          }
          return summary;
        },
        { income: 0, expense: 0 }
      );
  }, [transactions]);

  // 获取最近N条记录
  const getRecentTransactions = useCallback((limit: number): Transaction[] => {
    return transactions.slice(0, limit);
  }, [transactions]);

  // 获取分类统计
  const getCategoryStats = useCallback((type: TransactionType, month?: string): CategoryStat[] => {
    const filtered = transactions.filter(t => {
      const matchType = t.type === type;
      const matchMonth = !month || t.date.startsWith(month);
      return matchType && matchMonth;
    });

    const total = filtered.reduce((sum, t) => sum + t.amount, 0);
    
    const categoryMap = filtered.reduce((map, t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
      return map;
    }, {} as Record<string, number>);

    return Object.entries(categoryMap).map(([category, amount]) => ({
      category: category as any,
      amount,
      percentage: total > 0 ? Math.round((amount / total) * 1000) / 10 : 0
    }));
  }, [transactions]);

  // 获取月度统计
  const getMonthlyStats = useCallback((months: string[]): MonthlyStat[] => {
    return months.map(month => {
      const monthTransactions = transactions.filter(t => t.date.startsWith(month));
      const income = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      const expense = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      
      return {
        month,
        income,
        expense,
        netAsset: income - expense
      };
    });
  }, [transactions]);

  return {
    totalAssets,
    monthlySummary,
    getRecentTransactions,
    getCategoryStats,
    getMonthlyStats
  };
};