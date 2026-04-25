import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';
import Card from '../components/Card';
import TransactionItem from '../components/TransactionItem';
import SearchFilter from '../components/SearchFilter';
import { FilterOptions, TransactionCategory } from '../types';
import { formatCurrency } from '../utils/format';

const TransactionList: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { getFilteredTransactions, updateTransaction, deleteTransaction, transactions } = useTransactions();
  
  const [filters, setFilters] = useState<FilterOptions>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    amount: '',
    category: '',
    date: '',
    description: ''
  });

  const filteredTransactions = useMemo(() => {
    return getFilteredTransactions(filters);
  }, [getFilteredTransactions, filters]);

  const totalIncome = useMemo(() => {
    return filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [filteredTransactions]);

  const totalExpense = useMemo(() => {
    return filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [filteredTransactions]);

  const handleEdit = (id: string) => {
    const transaction = transactions.find(t => t.id === id);
    if (transaction) {
      setEditingId(id);
      setEditForm({
        amount: transaction.amount.toString(),
        category: transaction.category,
        date: transaction.date,
        description: transaction.description
      });
    }
  };

  const handleEditChange = (field: string, value: string) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveEdit = () => {
    if (!editingId) return;
    
    const parsedAmount = parseFloat(editForm.amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('请输入有效的金额');
      return;
    }

    updateTransaction(editingId, {
      amount: parsedAmount,
      category: editForm.category as TransactionCategory,
      date: editForm.date,
      description: editForm.description
    });

    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('确定要删除这条记录吗？')) {
      deleteTransaction(id);
    }
  };

  React.useEffect(() => {
    const editId = searchParams.get('edit');
    if (editId) {
      handleEdit(editId);
    }
  }, [searchParams]);

  return (
    <div className="list-page fade-in">
      <Card>
        <SearchFilter filters={filters} onChange={setFilters} />
      </Card>

      <Card className="summary-card">
        <div className="filter-summary">
          <span className="summary-count">共 {filteredTransactions.length} 条</span>
          <div className="summary-amounts">
            <span className="income">收入 {formatCurrency(totalIncome)}</span>
            <span className="expense">支出 {formatCurrency(totalExpense)}</span>
          </div>
        </div>
      </Card>

      <Card title="账单明细">
        {filteredTransactions.length === 0 ? (
          <div className="empty-state">
            <p>暂无账单记录</p>
            <a href="/add" className="empty-action">添加账单</a>
          </div>
        ) : (
          <ul className="transaction-list">
            {filteredTransactions.map((transaction) => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
                onEdit={handleEdit}
                onDelete={handleDelete}
                isEditing={editingId === transaction.id}
                editForm={editingId === transaction.id ? editForm : undefined}
                onEditChange={handleEditChange}
                onSaveEdit={handleSaveEdit}
                onCancelEdit={handleCancelEdit}
              />
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
};

export default TransactionList;