import { useState, useEffect, useCallback } from 'react';
import { MonthlyBudget } from '../types';
import { loadBudgets, saveBudgets } from '../utils/storage';

export const useBudget = () => {
  const [budgets, setBudgets] = useState<MonthlyBudget[]>(() => loadBudgets());

  useEffect(() => {
    saveBudgets(budgets);
  }, [budgets]);

  const setMonthlyBudget = useCallback((month: string, budget: number) => {
    setBudgets(prev => {
      const existing = prev.findIndex(b => b.month === month);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = { month, budget };
        return updated;
      }
      return [...prev, { month, budget }];
    });
  }, []);

  const getMonthlyBudget = useCallback((month: string): number | null => {
    const budget = budgets.find(b => b.month === month);
    return budget ? budget.budget : null;
  }, [budgets]);

  const getBudgetUsedPercentage = useCallback((month: string, expense: number): number => {
    const budget = getMonthlyBudget(month);
    if (!budget || budget === 0) return 0;
    return Math.round((expense / budget) * 100);
  }, [getMonthlyBudget]);

  return {
    budgets,
    setMonthlyBudget,
    getMonthlyBudget,
    getBudgetUsedPercentage
  };
};