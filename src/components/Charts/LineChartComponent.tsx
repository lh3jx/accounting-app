import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { MonthlyStat } from '../../types';
import { formatMonth } from '../../utils/format';

interface LineChartComponentProps {
  data: MonthlyStat[];
  title?: string;
  showNetAsset?: boolean;
}

const LineChartComponent: React.FC<LineChartComponentProps> = ({ 
  data, 
  title,
  showNetAsset = true 
}) => {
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
        <LineChart data={formattedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="monthLabel" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip 
            formatter={(value: number, name: string) => {
              const labels: Record<string, string> = {
                income: '收入',
                expense: '支出',
                netAsset: '结余'
              };
              return [`¥${value.toFixed(2)}`, labels[name] || name];
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="income" 
            stroke="#3C3C43" 
            strokeWidth={2}
            dot={{ fill: '#3C3C43', strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="expense" 
            stroke="#8E8E93" 
            strokeWidth={2}
            dot={{ fill: '#8E8E93', strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
          {showNetAsset && (
            <Line 
              type="monotone" 
              dataKey="netAsset" 
              stroke="#C7C7CC" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#C7C7CC', strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartComponent;