import { Transaction, MonthlyBudget } from '../types';

const TRANSACTIONS_KEY = 'accounting_transactions';
const BUDGETS_KEY = 'accounting_budgets';

// 交易存储
export const loadTransactions = (): Transaction[] => {
  try {
    const stored = localStorage.getItem(TRANSACTIONS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const saveTransactions = (transactions: Transaction[]): void => {
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
};

// 预算存储
export const loadBudgets = (): MonthlyBudget[] => {
  try {
    const stored = localStorage.getItem(BUDGETS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const saveBudgets = (budgets: MonthlyBudget[]): void => {
  localStorage.setItem(BUDGETS_KEY, JSON.stringify(budgets));
};