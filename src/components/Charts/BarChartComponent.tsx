import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { MonthlyStat } from '../../types';
import { formatMonth } from '../../utils/format';

interface BarChartComponentProps {
  data: MonthlyStat[];
  title?: string;
}

const BarChartComponent: React.FC<BarChartComponentProps> = ({ data, title }) => {
  if (data.length === 0) {
    return (
      <div className="chart-wrapper empty">
        <p className="chart-empty">暂无数据</p>
      </div>
    );
  }

  const formattedData = data.map(item => ({
    ...item,
    monthLabel: formatMonth(item.month).replace('年', '/').replace('月', '')
  }));

  return (
    <div className="chart-wrapper">
      {title && <h3 className="chart-title">{title}</h3>}
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={formattedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="monthLabel" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip 
            formatter={(value: number, name: string) => [
              `¥${value.toFixed(2)}`,
              name === 'income' ? '收入' : '支出'
            ]}
          />
          <Legend 
            formatter={(value: string) => value === 'income' ? '收入' : '支出'}
          />
          <Bar dataKey="income" fill="#3C3C43" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" fill="#8E8E93" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartComponent;