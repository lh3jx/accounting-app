import React, { useState, useEffect } from 'react';
import { useBudget } from '../context/BudgetContext';
import { getCurrentMonth, formatMonth } from '../utils/format';

interface BudgetSettingProps {
  currentExpense: number;
}

const BudgetSetting: React.FC<BudgetSettingProps> = ({ currentExpense }) => {
  const { getMonthlyBudget, setMonthlyBudget, getBudgetUsedPercentage } = useBudget();
  const currentMonth = getCurrentMonth();
  const [budget, setBudget] = useState<string>('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const savedBudget = getMonthlyBudget(currentMonth);
    if (savedBudget) {
      setBudget(savedBudget.toString());
    }
  }, [currentMonth, getMonthlyBudget]);

  const handleSave = () => {
    const budgetValue = parseFloat(budget);
    if (!isNaN(budgetValue) && budgetValue > 0) {
      setMonthlyBudget(currentMonth, budgetValue);
    }
    setIsEditing(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    value = value.replace(/[^\d.]/g, '');
    setBudget(value);
  };

  const usedPercent = getBudgetUsedPercentage(currentMonth, currentExpense);
  const isOverBudget = usedPercent > 100;
  const isWarning = usedPercent > 80 && usedPercent <= 100;

  return (
    <div className="budget-setting">
      <div className="budget-header">
        <span className="budget-label">{formatMonth(currentMonth)}预算</span>
        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="budget-edit-btn">
            {budget ? '修改' : '设置预算'}
          </button>
        ) : (
          <div className="budget-input-group">
            <input
              type="text"
              value={budget}
              onChange={handleInputChange}
              placeholder="输入预算金额"
              className="budget-input"
            />
            <button onClick={handleSave} className="budget-save-btn">保存</button>
            <button onClick={() => setIsEditing(false)} className="budget-cancel-btn">取消</button>
          </div>
        )}
      </div>
      
      {budget && (
        <div className="budget-progress">
          <div className="progress-info">
            <span>已花费: ¥{currentExpense.toFixed(2)}</span>
            <span>预算: ¥{parseFloat(budget).toFixed(2)}</span>
          </div>
          <div className="progress-bar">
            <div 
              className={`progress-fill ${isOverBudget ? 'over' : isWarning ? 'warning' : ''}`}
              style={{ width: `${Math.min(usedPercent, 100)}%` }}
            />
          </div>
          <div className={`progress-percent ${isOverBudget ? 'over' : isWarning ? 'warning' : ''}`}>
            {usedPercent}%{isOverBudget && ' (已超支!)'}
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetSetting;