import React from 'react';
import { MonthlyStat } from '../types';
import { formatMonth } from '../utils/format';

interface ComparisonProps {
  current: MonthlyStat;
  previous: MonthlyStat;
}

const Comparison: React.FC<ComparisonProps> = ({ current, previous }) => {
  const calculateChange = (current: number, previous: number): { value: number; percent: number } => {
    const change = current - previous;
    const percent = previous !== 0 ? Math.round((change / previous) * 1000) / 10 : 0;
    return { value: change, percent };
  };

  const incomeChange = calculateChange(current.income, previous.income);
  const expenseChange = calculateChange(current.expense, previous.expense);
  const netAssetChange = calculateChange(current.netAsset, previous.netAsset);

  const renderChange = (change: { value: number; percent: number }, label: string) => {
    const isPositive = change.value >= 0;
    const arrow = isPositive ? '↑' : '↓';
    const colorClass = isPositive ? 'positive' : 'negative';
    
    return (
      <div className="comparison-item">
        <span className="comparison-label">{label}</span>
        <span className={`comparison-value ${colorClass}`}>
          {arrow} {Math.abs(change.value).toFixed(2)} ({Math.abs(change.percent)}%)
        </span>
      </div>
    );
  };

  return (
    <div className="comparison-wrapper">
      <h3 className="comparison-title">
        {formatMonth(current.month)} vs {formatMonth(previous.month)}
      </h3>
      <div className="comparison-grid">
        {renderChange(incomeChange, '收入')}
        {renderChange(expenseChange, '支出')}
        {renderChange(netAssetChange, '结余')}
      </div>
      <div className="comparison-detail">
        <div className="detail-row">
          <span className="detail-label">本月收入</span>
          <span className="detail-value income">¥{current.income.toFixed(2)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">上月收入</span>
          <span className="detail-value">¥{previous.income.toFixed(2)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">本月支出</span>
          <span className="detail-value expense">¥{current.expense.toFixed(2)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">上月支出</span>
          <span className="detail-value">¥{previous.expense.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default Comparison;