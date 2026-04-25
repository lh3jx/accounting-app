import React from 'react';
import { TransactionType } from '../types';

interface TypeSwitchProps {
  value: TransactionType;
  onChange: (type: TransactionType) => void;
}

const TypeSwitch: React.FC<TypeSwitchProps> = ({ value, onChange }) => {
  return (
    <div className="type-switch">
      <button
        type="button"
        className={`type-btn ${value === 'expense' ? 'active' : ''}`}
        onClick={() => onChange('expense')}
      >
        支出
      </button>
      <button
        type="button"
        className={`type-btn ${value === 'income' ? 'active' : ''}`}
        onClick={() => onChange('income')}
      >
        收入
      </button>
    </div>
  );
};

export default TypeSwitch;