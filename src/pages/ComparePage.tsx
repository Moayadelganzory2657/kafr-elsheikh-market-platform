import React, { useState } from 'react';
import { Card, Badge, Button } from '../components/common/UIComponents';
import { centerBenchmarksList } from '../data/centersData';
import { CenterBenchmark } from '../data/centersData';
import { RadarCompareChart } from '../components/charts/RadarCompareChart';
import { 
  BarChart3, 
  ArrowUpDown, 
  Building2, 
  TrendingUp, 
  Users, 
  MapPin, 
  CheckCircle2, 
  Scale,
  Compass
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';

export const ComparePage: React.FC = () => {
  // Center selection state (default all 5 prototype centers selected)
  const [selectedCenterIds, setSelectedCenterIds] = useState<string[]>([
    'kfs_city', 'desouk', 'bila', 'fouh', 'sidi_salem'
  ]);

  const [sortKey, setSortKey] = useState<keyof CenterBenchmark>('facilitiesCount');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  // Toggle center inclusion
  const toggleCenter = (id: string) => {
    if (selectedCenterIds.includes(id)) {
      if (selectedCenterIds.length <= 2) {
        alert('يرجى اختيار مركزين على الأقل لإجراء المقارنة والمعايرة.');
        return;
      }
      setSelectedCenterIds(selectedCenterIds.filter(item => item !== id));
    } else {
      setSelectedCenterIds([...selectedCenterIds, id]);
    }
  };

  // Filtered & sorted data
  const comparedCenters = centerBenchmarksList
    .filter(c => selectedCenterIds.includes(c.id))
    .sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortAsc ? valA - valB : valB - valA;
      }
      return 0;
    });

  // Chart data formatting
  const chartData = comparedCenters.map(c => ({
    name: c.name,
    'المنشآت': c.facilitiesCount,
    'الإشغال (%)': c.occupancyRate,
    'العائد المتوقع (%)': c.avgRoi,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#1e3a6e]/50 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Scale className="w-7 h-7 text-cyan-400" />
            <span>المقارنة المعيارية والتحليل الإقليمي بين المراكز</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#8fa5d4] mt-1">
            مقارنة أداء المراكز الاستثمارية بناءً على كثافة المنشآت، معدلات الإشغال التجاري، والعائد المتوقع (ROI)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="cyan" size="md">
            {comparedCenters.length} مراكز قيد المقارنة
          </Badge>
          <Badge variant="emerald" size="md">
            تحليل سداسي الأبعاد 6-Axis
          </Badge>
        </div>
      </div>

      {/* Center Selectors Pills */}
      <Card className="p-4">
        <span className="text-xs text-[#8fa5d4] font-medium block mb-2">تحديد المراكز للمقارنة (اختر 2 إلى 9 مراكز):</span>
        <div className="flex flex-wrap gap-2">
          {centerBenchmarksList.map((c) => {
            const isSelected = selectedCenterIds.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => toggleCenter(c.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 border border-slate-700'
                }`}
              >
                {c.name} {isSelected && '✓'}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Interactive 6-Axis Radar Spider Chart */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-[#1e3a6e] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-white text-base">
              مخطط الرادار السداسي التفاعلي (6-Axis Spider Chart)
            </h3>
          </div>
          <span className="text-xs text-[#8fa5d4]">
            مقارنة شاملة عبر: السكان، عدد المنشآت، حجم الاستثمار TAM، الإشغال، مؤشر التشبع، ومعدل النمو
          </span>
        </div>
        <RadarCompareChart selectedCenters={comparedCenters} />
      </Card>

      {/* Main Benchmark Comparison Table matching KFS-compare.html */}
      <Card className="p-0 overflow-hidden">
        <div className="p-4 bg-[#0c1a40] border-b border-[#1e3a6e] flex items-center justify-between">
          <h3 className="font-bold text-white text-base">
            مصفوفة المقارنة المباشرة بين المراكز والقطاعات
          </h3>
          <span className="text-xs text-[#8fa5d4]">
            اضغط على عناوين الأعمدة لإعادة الترتيب
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs sm:text-sm">
            <thead className="bg-[#0c1a40] text-[#8fa5d4] border-b border-[#1e3a6e] font-semibold">
              <tr>
                <th className="py-3.5 px-4">المركز الإداري</th>
                <th 
                  onClick={() => {
                    setSortKey('facilitiesCount');
                    setSortAsc(!sortAsc);
                  }}
                  className="py-3.5 px-4 cursor-pointer hover:text-white"
                >
                  <div className="flex items-center gap-1">
                    <span>المنشآت المسجلة</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th 
                  onClick={() => {
                    setSortKey('occupancyRate');
                    setSortAsc(!sortAsc);
                  }}
                  className="py-3.5 px-4 cursor-pointer hover:text-white w-1/3"
                >
                  <div className="flex items-center gap-1">
                    <span>معدل الإشغال التجاري</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th 
                  onClick={() => {
                    setSortKey('avgRoi');
                    setSortAsc(!sortAsc);
                  }}
                  className="py-3.5 px-4 cursor-pointer hover:text-white"
                >
                  <div className="flex items-center gap-1">
                    <span>العائد المتوقع (ROI)</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th className="py-3.5 px-4">القطاعات المتصدرة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e3a6e]/40">
              {comparedCenters.map((c) => (
                <tr key={c.id} className="hover:bg-[#102048]/40 transition-colors">
                  {/* Center Name & Role */}
                  <td className="py-4 px-4">
                    <div className="font-bold text-white text-base">{c.name}</div>
                    <div className="text-[11px] text-[#8fa5d4]">{c.arabicRole}</div>
                  </td>

                  {/* Facilities Count */}
                  <td className="py-4 px-4 font-mono font-bold text-white text-base">
                    {c.facilitiesCount.toLocaleString('ar-EG')}
                  </td>

                  {/* Occupancy Rate Bar (verbatim from KFS-compare.html) */}
                  <td className="py-4 px-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-bold text-emerald-400">{c.occupancyRate}%</span>
                        <span className="text-[#8fa5d4] text-[11px]">تشبع تجاري</span>
                      </div>
                      <div className="w-full bg-[#12224d] h-2.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-500"
                          style={{ width: `${c.occupancyRate}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Expected ROI */}
                  <td className="py-4 px-4">
                    <span className="font-bold text-amber-400 text-base">
                      {c.avgRoi}%
                    </span>
                  </td>

                  {/* Top Sectors Tags */}
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1">
                      {c.topSectors.map((s, idx) => (
                        <Badge key={idx} variant="slate" size="sm">
                          {s.sector.slice(0, 16)}
                        </Badge>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Comparison Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Facilities Bar Chart */}
        <Card>
          <h4 className="font-bold text-white text-sm mb-4">
            مقارنة كثافة المنشآت التجارية والصناعية
          </h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e3a6e" opacity={0.5} />
                <XAxis dataKey="name" stroke="#8fa5d4" fontSize={12} />
                <YAxis stroke="#8fa5d4" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#071029', borderColor: '#1e3a6e', borderRadius: '10px' }}
                  itemStyle={{ color: '#e8eefc', fontSize: '12px' }}
                />
                <Bar dataKey="المنشآت" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* ROI and Occupancy Comparison */}
        <Card>
          <h4 className="font-bold text-white text-sm mb-4">
            مقارنة العائد المتوقع (ROI) ونسبة الإشغال
          </h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e3a6e" opacity={0.5} />
                <XAxis dataKey="name" stroke="#8fa5d4" fontSize={12} />
                <YAxis stroke="#8fa5d4" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#071029', borderColor: '#1e3a6e', borderRadius: '10px' }}
                  itemStyle={{ color: '#e8eefc', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#e8eefc' }} />
                <Bar dataKey="الإشغال (%)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="العائد المتوقع (%)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
