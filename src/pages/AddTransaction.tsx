import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';
import { TransactionType, TransactionCategory } from '../types';
import TypeSwitch from '../components/TypeSwitch';
import CategorySelect from '../components/CategorySelect';
import AmountInput from '../components/AmountInput';
import Card from '../components/Card';
import { parseAmount } from '../utils/format';

const AddTransaction: React.FC = () => {
  const navigate = useNavigate();
  const { addTransaction } = useTransactions();
  
  const [amount, setAmount] = useState<string>('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState<TransactionCategory>('餐饮');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const parsedAmount = parseAmount(amount);
    if (parsedAmount <= 0) {
      alert('请输入有效的金额');
      return;
    }

    addTransaction({
      amount: parsedAmount,
      type,
      category,
      date,
      description
    });

    navigate('/');
  };

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(newType === 'income' ? '工资' : '餐饮');
  };

  return (
    <div className="add-page fade-in">
      <Card className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <label className="section-label">类型</label>
            <TypeSwitch value={type} onChange={handleTypeChange} />
          </div>

          <div className="form-section">
            <label className="section-label">金额</label>
            <AmountInput value={amount} onChange={setAmount} type={type} />
          </div>

          <div className="form-section">
            <label className="section-label">分类</label>
            <CategorySelect value={category} type={type} onChange={setCategory} />
          </div>

          <div className="form-section">
            <label className="section-label">日期</label>
            <input
              type="date"
              className="date-input"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="form-section">
            <label className="section-label">备注</label>
            <input
              type="text"
              className="desc-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="添加备注"
            />
          </div>

          <button type="submit" className={`submit-btn ${type}`}>
            保存
          </button>
        </form>
      </Card>
    </div>
  );
};

export default AddTransaction;