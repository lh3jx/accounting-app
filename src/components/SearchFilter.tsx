import React from 'react';
import { FilterOptions, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../types';

interface SearchFilterProps {
  filters: FilterOptions;
  onChange: (filters: FilterOptions) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({ filters, onChange }) => {
  const handleChange = (field: keyof FilterOptions, value: string) => {
    onChange({
      ...filters,
      [field]: value === 'all' ? undefined : value
    });
  };

  const handleKeywordChange = (value: string) => {
    onChange({
      ...filters,
      keyword: value || undefined
    });
  };

  const handleClear = () => {
    onChange({});
  };

  const hasFilters = filters.category || filters.type || filters.dateFrom || filters.dateTo || filters.keyword;

  return (
    <div className="search-filter">
      <div className="search-row">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="搜索备注或分类..."
            value={filters.keyword || ''}
            onChange={(e) => handleKeywordChange(e.target.value)}
            className="search-input"
          />
        </div>
        {hasFilters && (
          <button onClick={handleClear} className="clear-btn">清除</button>
        )}
      </div>
      
      <div className="filter-row">
        <div className="filter-item">
          <label>类型</label>
          <select
            value={filters.type || 'all'}
            onChange={(e) => handleChange('type', e.target.value)}
          >
            <option value="all">全部</option>
            <option value="income">收入</option>
            <option value="expense">支出</option>
          </select>
        </div>
        
        <div className="filter-item">
          <label>分类</label>
          <select
            value={filters.category || 'all'}
            onChange={(e) => handleChange('category', e.target.value)}
          >
            <option value="all">全部</option>
            <optgroup label="支出">
              {EXPENSE_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </optgroup>
            <optgroup label="收入">
              {INCOME_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </optgroup>
          </select>
        </div>
      </div>
      
      <div className="filter-row">
        <div className="filter-item">
          <label>开始日期</label>
          <input
            type="date"
            value={filters.dateFrom || ''}
            onChange={(e) => handleChange('dateFrom', e.target.value)}
          />
        </div>
        
        <div className="filter-item">
          <label>结束日期</label>
          <input
            type="date"
            value={filters.dateTo || ''}
            onChange={(e) => handleChange('dateTo', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;