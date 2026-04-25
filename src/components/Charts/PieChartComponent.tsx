import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CategoryStat, CHART_COLORS } from '../../types';

interface PieChartComponentProps {
  data: CategoryStat[];
  title?: string;
}

const PieChartComponent: React.FC<PieChartComponentProps> = ({ data, title }) => {
  if (data.length === 0) {
    return (
      <div className="chart-wrapper empty">
        <p className="chart-empty">暂无数据</p>
      </div>
    );
  }

  return (
    <div className="chart-wrapper">
      {title && <h3 className="chart-title">{title}</h3>}
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={70}
            paddingAngle={2}
            dataKey="amount"
          >
            {data.map((_entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={CHART_COLORS.categories[index % CHART_COLORS.categories.length]} 
              />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [`¥${value.toFixed(2)}`, '金额']}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="pie-legend">
        {data.map((entry, index) => (
          <div key={entry.category} className="legend-item">
            <span 
              className="legend-color" 
              style={{ backgroundColor: CHART_COLORS.categories[index % CHART_COLORS.categories.length] }} 
            />
            <span className="legend-label">{entry.category}</span>
            <span className="legend-value">¥{entry.amount.toFixed(2)}</span>
            <span className="legend-percent">{entry.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PieChartComponent;