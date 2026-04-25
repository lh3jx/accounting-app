import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { MonthlyBudget } from '../types';
import { loadBudgets, saveBudgets } from '../utils/storage';

interface BudgetContextType {
  budgets: MonthlyBudget[];
  setMonthlyBudget: (month: string, budget: number) => void;
  getMonthlyBudget: (month: string) => number | null;
  getBudgetUsedPercentage: (month: string, expense: number) => number;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export const BudgetProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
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

  const value: BudgetContextType = {
    budgets,
    setMonthlyBudget,
    getMonthlyBudget,
    getBudgetUsedPercentage
  };

  return (
    <BudgetContext.Provider value={value}>
      {children}
    </BudgetContext.Provider>
  );
};

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (context === undefined) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
};