import React from 'react';
import { ResponsiveContainer, LineChart, Line, YAxis } from 'recharts';

interface SparklineProps {
  data: number[];
  color?: string;
  width?: number | string;
  height?: number;
  className?: string;
}

export const Sparkline: React.FC<SparklineProps> = ({
  data,
  color = '#10b981',
  width = '100%',
  height = 36,
  className = '',
}) => {
  // Defensive zero/null handling
  if (!data || data.length === 0) {
    return (
      <div 
        className={`flex items-center justify-center text-[10px] text-slate-500 ${className}`}
        style={{ height }}
      >
        <span>—</span>
      </div>
    );
  }

  const chartData = data.map((val, idx) => ({ i: idx, v: val ?? 0 }));
  const minVal = Math.min(...data);
  const maxVal = Math.max(...data);
  const padding = (maxVal - minVal) * 0.1 || 1;

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ height, minWidth: 60 }}>
      <ResponsiveContainer width={width} height={height} minWidth={60} minHeight={height}>
        <LineChart data={chartData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
          <YAxis domain={[minVal - padding, maxVal + padding]} hide />
          <Line
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
