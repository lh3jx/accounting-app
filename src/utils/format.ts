// 格式化金额，保留两位小数
export const formatAmount = (amount: number): string => {
  return amount.toFixed(2);
};

// 格式化带人民币符号的金额
export const formatCurrency = (amount: number): string => {
  return `¥${formatAmount(amount)}`;
};

// 格式化带符号的金额（收入+支出-）
export const formatSignedCurrency = (amount: number, type: 'income' | 'expense'): string => {
  const sign = type === 'income' ? '+' : '-';
  return `${sign} ${formatCurrency(amount)}`;
};

// 格式化日期为 YYYY-MM-DD
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// 获取当前月份的字符串格式 YYYY-MM
export const getCurrentMonth = (): string => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

// 获取月份的中文表示
export const formatMonth = (monthStr: string): string => {
  const [year, month] = monthStr.split('-');
  return `${year}年${parseInt(month)}月`;
};

// 解析金额输入，自动保留两位小数
export const parseAmount = (value: string): number => {
  const num = parseFloat(value);
  if (isNaN(num)) return 0;
  return Math.round(num * 100) / 100;
};

// 计算百分比
export const calculatePercentage = (value: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((value / total) * 1000) / 10;
};

// 获取最近N个月份
export const getRecentMonths = (n: number): string[] => {
  const months: string[] = [];
  const now = new Date();
  
  for (let i = n - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`);
  }
  
  return months;
};