import React from 'react';
import { Transaction, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../types';
import { formatDate } from '../utils/format';

interface TransactionItemProps {
  transaction: Transaction;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  isEditing: boolean;
  editForm?: {
    amount: string;
    category: string;
    date: string;
    description: string;
  };
  onEditChange?: (field: string, value: string) => void;
  onSaveEdit?: () => void;
  onCancelEdit?: () => void;
}

const TransactionItem: React.FC<TransactionItemProps> = ({
  transaction,
  onEdit,
  onDelete,
  isEditing,
  editForm,
  onEditChange,
  onSaveEdit,
  onCancelEdit
}) => {
  if (isEditing && editForm && onEditChange && onSaveEdit && onCancelEdit) {
    return (
      <li className="transaction-item">
        <div className="edit-form">
          <div className="form-row">
            <label>金额</label>
            <input
              type="number"
              value={editForm.amount}
              onChange={(e) => onEditChange('amount', e.target.value)}
              step="0.01"
              min="0"
            />
          </div>
          <div className="form-row">
            <label>分类</label>
            <select
              value={editForm.category}
              onChange={(e) => onEditChange('category', e.target.value)}
            >
              {transaction.type === 'income' ? (
                INCOME_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))
              ) : (
                EXPENSE_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))
              )}
            </select>
          </div>
          <div className="form-row">
            <label>日期</label>
            <input
              type="date"
              value={editForm.date}
              onChange={(e) => onEditChange('date', e.target.value)}
            />
          </div>
          <div className="form-row">
            <label>备注</label>
            <input
              type="text"
              value={editForm.description}
              onChange={(e) => onEditChange('description', e.target.value)}
            />
          </div>
          <div className="edit-actions">
            <button onClick={onSaveEdit} className="btn-save">保存</button>
            <button onClick={onCancelEdit} className="btn-cancel">取消</button>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li className="transaction-item">
      <div className="transaction-left">
        <div className="category-icon"></div>
        <div className="transaction-info">
          <div className="transaction-category">{transaction.category}</div>
          <div className="transaction-date">{formatDate(new Date(transaction.date))}</div>
          {transaction.description && (
            <div className="transaction-desc">{transaction.description}</div>
          )}
        </div>
      </div>
      <div className="transaction-right">
        <div className={`transaction-amount ${transaction.type}`}>
          {transaction.amount.toFixed(2)}
        </div>
        <div className="transaction-actions">
          <button onClick={() => onEdit(transaction.id)} className="btn-edit">编辑</button>
          <button onClick={() => onDelete(transaction.id)} className="btn-delete">删除</button>
        </div>
      </div>
    </li>
  );
};

export default TransactionItem;