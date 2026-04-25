import React, { useState, useEffect } from 'react';

interface AmountInputProps {
  value: string;
  onChange: (value: string) => void;
  type: 'income' | 'expense';
}

const AmountInput: React.FC<AmountInputProps> = ({ value, onChange, type }) => {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    setDisplayValue(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;
    inputValue = inputValue.replace(/[^\d.]/g, '');
    const parts = inputValue.split('.');
    if (parts.length > 2) {
      inputValue = parts[0] + '.' + parts.slice(1).join('');
    }
    if (parts[1] && parts[1].length > 2) {
      inputValue = parts[0] + '.' + parts[1].slice(0, 2);
    }
    setDisplayValue(inputValue);
    onChange(inputValue);
  };

  const handleBlur = () => {
    if (displayValue) {
      const num = parseFloat(displayValue);
      if (!isNaN(num)) {
        onChange(num.toFixed(2));
      }
    }
  };

  return (
    <div className="amount-input-wrapper">
      <span className={`currency-symbol ${type}`}>¥</span>
      <input
        type="text"
        className={`amount-input ${type}`}
        value={displayValue}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder="0.00"
        inputMode="decimal"
      />
    </div>
  );
};

export default AmountInput;