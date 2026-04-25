import React from 'react';
import { TransactionType, TransactionCategory, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../types';

interface CategorySelectProps {
  value: TransactionCategory;
  type: TransactionType;
  onChange: (category: TransactionCategory) => void;
}

const CategorySelect: React.FC<CategorySelectProps> = ({ value, type, onChange }) => {
  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <div className="category-grid">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`category-btn ${value === category ? 'active' : ''}`}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategorySelect;