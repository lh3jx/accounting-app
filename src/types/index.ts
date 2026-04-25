// 交易类型
export type TransactionType = 'income' | 'expense';

// 交易分类
export type TransactionCategory = '餐饮' | '交通' | '购物' | '工资' | '奖金' | '理财' | '水果' | '零食饮料' | '日用品' | '休闲娱乐' | '文具' | '其他';

// 收入分类
export const INCOME_CATEGORIES: TransactionCategory[] = ['工资', '奖金', '理财', '其他'];

// 支出分类
export const EXPENSE_CATEGORIES: TransactionCategory[] = ['餐饮', '交通', '购物', '水果', '零食饮料', '日用品', '休闲娱乐', '文具', '其他'];

// 交易接口
export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
  description: string;
}

// 月度预算接口
export interface MonthlyBudget {
  month: string; // 格式: YYYY-MM
  budget: number;
}

// 统计数据接口
export interface CategoryStat {
  category: TransactionCategory;
  amount: number;
  percentage: number;
}

export interface MonthlyStat {
  month: string;
  income: number;
  expense: number;
  netAsset: number;
}

// 筛选条件接口
export interface FilterOptions {
  category?: TransactionCategory | 'all';
  type?: TransactionType | 'all';
  dateFrom?: string;
  dateTo?: string;
  keyword?: string;
}

// 上下文类型
export interface TransactionContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  getFilteredTransactions: (filters: FilterOptions) => Transaction[];
}

export interface BudgetContextType {
  budgets: MonthlyBudget[];
  setMonthlyBudget: (month: string, budget: number) => void;
  getMonthlyBudget: (month: string) => number | null;
}

// 颜色配置 - 纯黑白灰极简版本
export const CHART_COLORS = {
  income: '#000000',
  expense: '#000000',
  categories: ['#8E8E93', '#AEAEB2', '#C7C7CC', '#636366', '#48484A', '#3A3A3C', '#2C2C2E'],
};