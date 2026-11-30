import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip
} from 'recharts';
import { CenterBenchmark } from '../../data/centersData';

interface RadarCompareChartProps {
  selectedCenters: CenterBenchmark[];
  className?: string;
}

// 6 distinct themes/colors for the centers being compared
const RADAR_COLORS = [
  { stroke: '#10b981', fill: '#10b981' }, // Emerald
  { stroke: '#06b6d4', fill: '#06b6d4' }, // Cyan
  { stroke: '#f59e0b', fill: '#f59e0b' }, // Amber
  { stroke: '#8b5cf6', fill: '#8b5cf6' }, // Purple
  { stroke: '#3b82f6', fill: '#3b82f6' }, // Blue
  { stroke: '#ec4899', fill: '#ec4899' }, // Pink
];

export const RadarCompareChart: React.FC<RadarCompareChartProps> = ({
  selectedCenters,
  className = '',
}) => {
  // Defensive handling against empty or single center
  if (!selectedCenters || selectedCenters.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-slate-400">
        يرجى اختيار مركزين على الأقل لإجراء تحليل الرادار السداسي
      </div>
    );
  }

  // Calculate governorate maximums for normalized 0-100 scaling across 6 axes:
  // 1. Population (السكان)
  // 2. Business Count (عدد المنشآت)
  // 3. Investment TAM (حجم السوق TAM)
  // 4. Occupancy (معدل الإشغال)
  // 5. Saturation (مؤشر التشبع)
  // 6. Growth (معدل النمو)
  const maxPop = Math.max(...selectedCenters.map(c => c.population || 100000), 250000);
  const maxFac = Math.max(...selectedCenters.map(c => c.facilitiesCount || 100), 2500);
  const maxTam = Math.max(...selectedCenters.map(c => c.marketCapM || 1000), 7000);
  const maxOcc = 100;
  const maxSat = 100;
  const maxGrowth = 12;

  const axes = [
    { key: 'السكان', getVal: (c: CenterBenchmark) => Math.min(100, Math.round(((c.population || 0) / maxPop) * 100)) },
    { key: 'المنشآت', getVal: (c: CenterBenchmark) => Math.min(100, Math.round(((c.facilitiesCount || 0) / maxFac) * 100)) },
    { key: 'حجم الاستثمار', getVal: (c: CenterBenchmark) => Math.min(100, Math.round(((c.marketCapM || 0) / maxTam) * 100)) },
    { key: 'معدل الإشغال', getVal: (c: CenterBenchmark) => Math.min(100, Math.round(((c.occupancyRate || 0) / maxOcc) * 100)) },
    { key: 'مؤشر التشبع', getVal: (c: CenterBenchmark) => Math.min(100, Math.round(((c.saturationIndex || 0) / maxSat) * 100)) },
    { key: 'معدل النمو', getVal: (c: CenterBenchmark) => Math.min(100, Math.round(((c.growthRatePct || 0) / maxGrowth) * 100)) },
  ];

  const radarData = axes.map(axis => {
    const entry: Record<string, any> = { dimension: axis.key };
    selectedCenters.forEach(center => {
      entry[center.name] = axis.getVal(center);
    });
    return entry;
  });

  return (
    <div className={`w-full h-[380px] relative select-none ${className}`}>
      <ResponsiveContainer width="100%" height="100%" minWidth={280} minHeight={320}>
        <RadarChart data={radarData} outerRadius="75%">
          <PolarGrid stroke="#24427f" strokeDasharray="3 3" />
          <PolarAngleAxis 
            dataKey="dimension" 
            tick={{ fill: '#cfd9f3', fontSize: 12, fontWeight: 600 }}
          />
          <PolarRadiusAxis 
            angle={30} 
            domain={[0, 100]} 
            tick={{ fill: '#8fa5d4', fontSize: 10 }}
            stroke="#1e3a6e"
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-slate-900/95 border border-[#1e3a6e] p-3 rounded-xl shadow-xl text-xs space-y-1 backdrop-blur-md">
                    <p className="font-bold text-white border-b border-slate-700/60 pb-1">
                      {payload[0].payload.dimension}
                    </p>
                    {payload.map((entry, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-4">
                        <span style={{ color: entry.color }} className="font-medium">
                          {entry.name}:
                        </span>
                        <span className="font-mono tabular-nums text-white">
                          {entry.value}% (معياري)
                        </span>
                      </div>
                    ))}
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '10px' }}
            formatter={(value) => <span className="text-xs text-[#cfd9f3] font-medium">{value}</span>}
          />
          {selectedCenters.slice(0, 6).map((center, idx) => {
            const color = RADAR_COLORS[idx % RADAR_COLORS.length];
            return (
              <Radar
                key={center.id}
                name={center.name}
                dataKey={center.name}
                stroke={color.stroke}
                fill={color.fill}
                fillOpacity={0.25}
                strokeWidth={2}
              />
            );
          })}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
