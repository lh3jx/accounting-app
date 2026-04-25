import React from 'react';
import { useTransactions } from '../context/TransactionContext';
import Card from '../components/Card';
import TransactionItem from '../components/TransactionItem';
import BudgetSetting from '../components/BudgetSetting';
import { formatCurrency } from '../utils/format';

const Home: React.FC = () => {
  const { totalAssets, monthlySummary, getRecentTransactions, deleteTransaction } = useTransactions();
  const recentTransactions = getRecentTransactions(5);

  const handleEdit = (id: string) => {
    window.location.href = `/list?edit=${id}`;
  };

  const handleDelete = (id: string) => {
    if (window.confirm('确定要删除这条记录吗？')) {
      deleteTransaction(id);
    }
  };

  const netAsset = monthlySummary.income - monthlySummary.expense;

  return (
    <div className="home-page fade-in">
      <Card>
        <div className="total-section">
          <div className="total-label">总资产</div>
          <div className={`total-value ${totalAssets >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(totalAssets)}
          </div>
        </div>
        
        <div className="monthly-summary">
          <div className="summary-item income">
            <div className="summary-label">收入</div>
            <div className="summary-value">+{formatCurrency(monthlySummary.income)}</div>
          </div>
          <div className="summary-item expense">
            <div className="summary-label">支出</div>
            <div className="summary-value">-{formatCurrency(monthlySummary.expense)}</div>
          </div>
          <div className={`summary-item ${netAsset >= 0 ? '' : ''}`}>
            <div className="summary-label">结余</div>
            <div className="summary-value">
              {netAsset >= 0 ? '+' : ''}{formatCurrency(netAsset)}
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <BudgetSetting currentExpense={monthlySummary.expense} />
      </Card>

      <Card title="最近记录">
        {recentTransactions.length === 0 ? (
          <div className="empty-state">
            <p>暂无记录</p>
            <a href="/add" className="empty-action">添加第一笔账单</a>
          </div>
        ) : (
          <ul className="transaction-list">
            {recentTransactions.map((transaction) => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
                onEdit={handleEdit}
                onDelete={handleDelete}
                isEditing={false}
              />
            ))}
          </ul>
        )}
        {recentTransactions.length > 0 && (
          <a href="/list" className="view-more">查看全部</a>
        )}
      </Card>
    </div>
  );
};

export default Home;