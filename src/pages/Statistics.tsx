import React, { useState, useMemo } from 'react';
import Card from '../components/Card';
import PieChartComponent from '../components/Charts/PieChartComponent';
import BarChartComponent from '../components/Charts/BarChartComponent';
import LineChartComponent from '../components/Charts/LineChartComponent';
import Comparison from '../components/Comparison';
import { useTransactions } from '../context/TransactionContext';
import { formatMonth, getCurrentMonth } from '../utils/format';

type ViewMode = 'month' | 'year';

const Statistics: React.FC = () => {
  const { getCategoryStats, getMonthlyStats } = useTransactions();
  const currentMonth = getCurrentMonth();
  const currentYear = new Date().getFullYear();

  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonth);

  const years = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => currentYear - i);
  }, [currentYear]);

  const selectedYearFromMonth = selectedMonth.split('-')[0];

  const filteredMonths = useMemo(() => {
    if (parseInt(selectedYearFromMonth) === currentYear) {
      const currentMonthNum = parseInt(currentMonth.split('-')[1]);
      return Array.from({ length: currentMonthNum }, (_, i) => {
        const month = String(i + 1).padStart(2, '0');
        return `${currentYear}-${month}`;
      }).reverse();
    }
    return Array.from({ length: 12 }, (_, i) => {
      const month = String(i + 1).padStart(2, '0');
      return `${selectedYearFromMonth}-${month}`;
    }).reverse();
  }, [selectedYearFromMonth, currentYear, currentMonth]);

  const last12Months = useMemo(() => {
    const months: string[] = [];
    const now = new Date();
    for (let i = 11; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`);
    }
    return months;
  }, []);

  const fullYearMonths = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const month = String(i + 1).padStart(2, '0');
      return `${selectedYearFromMonth}-${month}`;
    });
  }, [selectedYearFromMonth]);

  const incomeStatsMonth = useMemo(() => getCategoryStats('income', selectedMonth), [selectedMonth, getCategoryStats]);
  const expenseStatsMonth = useMemo(() => getCategoryStats('expense', selectedMonth), [selectedMonth, getCategoryStats]);
  const monthlyStatsLast12 = useMemo(() => getMonthlyStats(last12Months), [last12Months, getMonthlyStats]);
  const monthlyStatsFullYear = useMemo(() => getMonthlyStats(fullYearMonths), [fullYearMonths, getMonthlyStats]);

  const incomeStatsYear = useMemo(() => getCategoryStats('income', selectedYearFromMonth), [selectedYearFromMonth, getCategoryStats]);
  const expenseStatsYear = useMemo(() => getCategoryStats('expense', selectedYearFromMonth), [selectedYearFromMonth, getCategoryStats]);

  const selectedMonthStat = useMemo(() => {
    const stat = monthlyStatsLast12.find(m => m.month === selectedMonth);
    return stat || { month: selectedMonth, income: 0, expense: 0, netAsset: 0 };
  }, [monthlyStatsLast12, selectedMonth]);

  const previousMonth = useMemo(() => {
    const [year, month] = selectedMonth.split('-');
    const prevMonth = parseInt(month) - 1;
    if (prevMonth === 0) {
      return `${parseInt(year) - 1}-12`;
    }
    return `${year}-${String(prevMonth).padStart(2, '0')}`;
  }, [selectedMonth]);

  const previousMonthStat = useMemo(() => {
    const stat = monthlyStatsLast12.find(m => m.month === previousMonth);
    return stat || { month: previousMonth, income: 0, expense: 0, netAsset: 0 };
  }, [monthlyStatsLast12, previousMonth]);

  const selectedYearStat = useMemo(() => {
    const stats = monthlyStatsFullYear;
    const yearIncome = stats.reduce((sum, m) => sum + m.income, 0);
    const yearExpense = stats.reduce((sum, m) => sum + m.expense, 0);
    return {
      month: selectedYearFromMonth,
      income: yearIncome,
      expense: yearExpense,
      netAsset: yearIncome - yearExpense
    };
  }, [monthlyStatsFullYear, selectedYearFromMonth]);

  const previousYear = String(parseInt(selectedYearFromMonth) - 1);
  const previousYearStat = useMemo(() => {
    const prevYearMonths = Array.from({ length: 12 }, (_, i) => {
      const month = String(i + 1).padStart(2, '0');
      return `${previousYear}-${month}`;
    });
    const prevYearStats = getMonthlyStats(prevYearMonths);
    const yearIncome = prevYearStats.reduce((sum, m) => sum + m.income, 0);
    const yearExpense = prevYearStats.reduce((sum, m) => sum + m.expense, 0);
    return {
      month: previousYear,
      income: yearIncome,
      expense: yearExpense,
      netAsset: yearIncome - yearExpense
    };
  }, [previousYear, getMonthlyStats]);

  const handleYearChange = (year: string) => {
    if (year === String(currentYear)) {
      const currentMonthNum = parseInt(currentMonth.split('-')[1]);
      const validMonths = filteredMonths.filter(m => parseInt(m.split('-')[1]) <= currentMonthNum);
      setSelectedMonth(validMonths[0] || currentMonth);
    } else {
      setSelectedMonth(`${year}-12`);
    }
  };

  return (
    <div className="stats-page fade-in">
      <Card>
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'month' ? 'active' : ''}`}
            onClick={() => setViewMode('month')}
          >
            月度
          </button>
          <button
            className={`toggle-btn ${viewMode === 'year' ? 'active' : ''}`}
            onClick={() => setViewMode('year')}
          >
            年度
          </button>
        </div>
        <div className="month-selector">
          <div className="selector-row">
            <div className="selector-item">
              <label>年份</label>
              <select
                value={selectedYearFromMonth}
                onChange={(e) => handleYearChange(e.target.value)}
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}年</option>
                ))}
              </select>
            </div>
            {viewMode === 'month' && (
              <div className="selector-item">
                <label>月份</label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                >
                  {filteredMonths.map(month => (
                    <option key={month} value={month}>{parseInt(month.split('-')[1])}月</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </Card>

      {viewMode === 'month' ? (
        <>
          <Card>
            <Comparison current={selectedMonthStat} previous={previousMonthStat} />
          </Card>

          <Card title={`${formatMonth(selectedMonth)}收入分布`}>
            <PieChartComponent data={incomeStatsMonth} />
          </Card>

          <Card title={`${formatMonth(selectedMonth)}支出分布`}>
            <PieChartComponent data={expenseStatsMonth} />
          </Card>

          <Card title="近12月收支对比">
            <BarChartComponent data={monthlyStatsLast12} />
          </Card>

          <Card title="近12月收支趋势">
            <LineChartComponent data={monthlyStatsLast12} showNetAsset />
          </Card>
        </>
      ) : (
        <>
          <Card>
            <Comparison current={selectedYearStat} previous={previousYearStat} />
          </Card>

          <Card title={`${selectedYearFromMonth}年收支总览`}>
            <div className="year-overview">
              <div className="overview-item">
                <span className="overview-label">总收入</span>
                <span className="overview-value income">+{selectedYearStat.income.toFixed(2)}</span>
              </div>
              <div className="overview-item">
                <span className="overview-label">总支出</span>
                <span className="overview-value expense">-{selectedYearStat.expense.toFixed(2)}</span>
              </div>
              <div className="overview-item">
                <span className="overview-label">年结余</span>
                <span className={`overview-value ${selectedYearStat.netAsset >= 0 ? 'income' : 'expense'}`}>
                  {selectedYearStat.netAsset >= 0 ? '+' : ''}{selectedYearStat.netAsset.toFixed(2)}
                </span>
              </div>
            </div>
          </Card>

          <Card title={`${selectedYearFromMonth}年收入分类`}>
            <PieChartComponent data={incomeStatsYear} />
          </Card>

          <Card title={`${selectedYearFromMonth}年支出分类`}>
            <PieChartComponent data={expenseStatsYear} />
          </Card>

          <Card title={`${selectedYearFromMonth}年月度对比`}>
            <BarChartComponent data={monthlyStatsFullYear} />
          </Card>

          <Card title={`${selectedYearFromMonth}年月度趋势`}>
            <LineChartComponent data={monthlyStatsFullYear} showNetAsset />
          </Card>
        </>
      )}
    </div>
  );
};

export default Statistics;