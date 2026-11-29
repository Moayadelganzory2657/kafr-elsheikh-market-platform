import React, { useState, useMemo } from 'react';
import { Card, Badge, Button } from '../components/common/UIComponents';
import { calculateSimulation, formatCurrencyEGP, formatNumberArabic } from '../utils/financialFormulas';
import { SimulationParams } from '../types/index';
import { 
  Calculator, 
  TrendingUp, 
  CheckCircle, 
  AlertTriangle, 
  Printer, 
  RotateCcw,
  Sliders,
  DollarSign,
  PieChart as PieChartIcon,
  Calendar,
  Layers
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';

export const SimulatorPage: React.FC = () => {
  // Baseline settings from KFS-simulator.html
  // Activity: مركز تجاري متكامل, Location: مدينة كفر الشيخ, Area: 1,000 m², Capex: 8.0M EGP, Time: 5 yrs, Debt: 10%, OpEx: +5%/yr
  const defaultParams: SimulationParams = {
    sector: 'مركز تجاري متكامل',
    markaz: 'مدينة كفر الشيخ',
    landArea: 1000,
    capex: 8000000,
    timeHorizonYears: 5,
    debtRatio: 10,
    annualRevenue: 6500000,
    annualOpex: 3439000,
    opexGrowthPct: 5,
    discountRatePct: 10
  };

  const [params, setParams] = useState<SimulationParams>(defaultParams);
  const [activePreset, setActivePreset] = useState<'commercial' | 'fish' | 'logistics' | 'custom'>('commercial');

  // Recalculate dynamic financial metrics
  const result = useMemo(() => {
    try {
      return calculateSimulation(params);
    } catch (e) {
      return null;
    }
  }, [params]);

  // Quick Presets
  const applyPreset = (preset: 'commercial' | 'fish' | 'logistics') => {
    setActivePreset(preset);
    if (preset === 'commercial') {
      setParams(defaultParams);
    } else if (preset === 'fish') {
      setParams({
        sector: 'مزرعة استزراع سمكي حديثة (RAS)',
        markaz: 'البرلس',
        landArea: 5000,
        capex: 15000000,
        timeHorizonYears: 5,
        debtRatio: 15,
        annualRevenue: 12000000,
        annualOpex: 6500000,
        opexGrowthPct: 5,
        discountRatePct: 10
      });
    } else if (preset === 'logistics') {
      setParams({
        sector: 'مركز لوجستي وتخزين مبرد',
        markaz: 'دسوق',
        landArea: 3000,
        capex: 35000000,
        timeHorizonYears: 5,
        debtRatio: 20,
        annualRevenue: 24000000,
        annualOpex: 12000000,
        opexGrowthPct: 5,
        discountRatePct: 10
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Title & Preset Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#1e3a6e]/50 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Calculator className="w-7 h-7 text-amber-400" />
            <span>محاكي الجدوى الاستثمارية والمالية (ROI Simulator)</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#8fa5d4] mt-1">
            نموذج ديناميكي لحساب التدفقات النقدية، صافي القيمة الحالية (NPV)، ومعدل العائد الداخلي (IRR) لمدة 5 سنوات
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="w-4 h-4 ml-1" />
            <span>طباعة المذكرة</span>
          </Button>
          <Button variant="secondary" size="sm" onClick={() => applyPreset('commercial')}>
            <RotateCcw className="w-4 h-4 ml-1" />
            <span>إعادة ضبط</span>
          </Button>
        </div>
      </div>

      {/* Preset selection buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#8fa5d4] font-medium ml-2">نماذج معدة مسبقاً:</span>
        <button
          onClick={() => applyPreset('commercial')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activePreset === 'commercial' 
              ? 'bg-amber-500 text-slate-950 font-bold' 
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          مركز تجاري متكامل (كفر الشيخ)
        </button>
        <button
          onClick={() => applyPreset('fish')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activePreset === 'fish' 
              ? 'bg-emerald-500 text-slate-950 font-bold' 
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          مزرعة استزراع سمكي (البرلس)
        </button>
        <button
          onClick={() => applyPreset('logistics')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activePreset === 'logistics' 
              ? 'bg-purple-500 text-white font-bold' 
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          مركز لوجستي وتخزين (دسوق)
        </button>
      </div>

      {/* 4 Summary KPI Cards matching KFS-simulator.html */}
      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: ROI (.k3 Amber) */}
          <div className="p-5 rounded-2xl kpi-k3 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#cfd9f3]">العائد على الاستثمار (ROI)</span>
              <Badge variant="amber" size="sm">ممتاز</Badge>
            </div>
            <div className="text-3xl font-black text-white mb-1">
              {result.roi}%
            </div>
            <span className="text-xs text-amber-300">خلال 5 سنوات تشغيلية</span>
          </div>

          {/* Card 2: Net Profit (.k1 Purple) */}
          <div className="p-5 rounded-2xl kpi-k1 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#cfd9f3]">صافي الربح المتوقع</span>
              <Badge variant="purple" size="sm">5 سنوات</Badge>
            </div>
            <div className="text-3xl font-black text-white mb-1">
              {(result.netProfit5y / 1000000).toFixed(1)} مليون ج.م
            </div>
            <span className="text-xs text-purple-300">بعد استرداد كامل رأس المال</span>
          </div>

          {/* Card 3: Payback Period (.k4 Blue) */}
          <div className="p-5 rounded-2xl kpi-k4 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#cfd9f3]">فترة الاسترداد</span>
              <Badge variant="blue" size="sm">سريع</Badge>
            </div>
            <div className="text-3xl font-black text-white mb-1">
              {result.paybackYears} سنة
            </div>
            <span className="text-xs text-blue-300">استرداد التكلفة الرأسمالية (Capex)</span>
          </div>

          {/* Card 4: IRR (.k2 Green) */}
          <div className="p-5 rounded-2xl kpi-k2 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#cfd9f3]">معدل العائد الداخلي (IRR)</span>
              <Badge variant="emerald" size="sm">ممتاز</Badge>
            </div>
            <div className="text-3xl font-black text-white mb-1">
              {result.irr}%
            </div>
            <span className="text-xs text-emerald-300">يفوق تكلفة الفرصة البديلة (10%)</span>
          </div>
        </div>
      )}

      {/* Main Grid: Inputs on right, Details & Chart on left */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Settings Card (matching Card 1 in KFS-simulator.html) */}
        <Card className="space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-base border-b border-[#1e3a6e]/50 pb-3">
            <Sliders className="w-5 h-5 text-amber-400" />
            <span>إعدادات المحاكاة والمدخلات</span>
          </div>

          <div className="space-y-3 text-xs">
            {/* Sector / Activity */}
            <div>
              <label className="block text-[#8fa5d4] mb-1 font-medium">النشاط المستهدف:</label>
              <input
                type="text"
                value={params.sector}
                onChange={(e) => setParams({ ...params, sector: e.target.value })}
                className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Location / Markaz */}
            <div>
              <label className="block text-[#8fa5d4] mb-1 font-medium">الموقع المقترح:</label>
              <input
                type="text"
                value={params.markaz}
                onChange={(e) => setParams({ ...params, markaz: e.target.value })}
                className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Land Area */}
            <div>
              <label className="block text-[#8fa5d4] mb-1 font-medium">المساحة المقدرة (م²):</label>
              <input
                type="number"
                value={params.landArea}
                onChange={(e) => setParams({ ...params, landArea: Number(e.target.value) || 0 })}
                className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Capex (Initial Investment) */}
            <div>
              <label className="block text-[#8fa5d4] mb-1 font-medium">
                التكلفة الرأسمالية المبدئية (Capex):
              </label>
              <input
                type="number"
                step="500000"
                value={params.capex}
                onChange={(e) => setParams({ ...params, capex: Math.max(1, Number(e.target.value) || 1) })}
                className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-amber-400"
              />
              <span className="text-[11px] text-amber-400/80 mt-0.5 block">
                {formatCurrencyEGP(params.capex)}
              </span>
            </div>

            {/* Annual Revenue */}
            <div>
              <label className="block text-[#8fa5d4] mb-1 font-medium">متوسط الإيراد السنوي المستهدف:</label>
              <input
                type="number"
                step="500000"
                value={params.annualRevenue}
                onChange={(e) => setParams({ ...params, annualRevenue: Number(e.target.value) || 0 })}
                className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-amber-400"
              />
              <span className="text-[11px] text-emerald-400/80 mt-0.5 block">
                {formatCurrencyEGP(params.annualRevenue)}
              </span>
            </div>

            {/* Annual OpEx */}
            <div>
              <label className="block text-[#8fa5d4] mb-1 font-medium">التكاليف التشغيلية السنوية (OpEx):</label>
              <input
                type="number"
                step="500000"
                value={params.annualOpex}
                onChange={(e) => setParams({ ...params, annualOpex: Number(e.target.value) || 0 })}
                className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-amber-400"
              />
              <span className="text-[11px] text-purple-400/80 mt-0.5 block">
                {formatCurrencyEGP(params.annualOpex)}
              </span>
            </div>

            {/* Debt Ratio & OpEx Escalation */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <label className="block text-[#8fa5d4] mb-1 font-medium">تمويل بنكي (%):</label>
                <input
                  type="number"
                  value={params.debtRatio}
                  onChange={(e) => setParams({ ...params, debtRatio: Number(e.target.value) || 0 })}
                  className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-[#8fa5d4] mb-1 font-medium">زيادة OpEx سنوياً (%):</label>
                <input
                  type="number"
                  value={params.opexGrowthPct}
                  onChange={(e) => setParams({ ...params, opexGrowthPct: Number(e.target.value) || 0 })}
                  className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Financial Details Table & Cashflow Chart (matching Card 2 in KFS-simulator.html) */}
        <div className="lg:col-span-2 space-y-6">
          {result && (
            <>
              {/* Detailed Metrics Table */}
              <Card>
                <div className="flex items-center justify-between border-b border-[#1e3a6e]/50 pb-3 mb-4">
                  <h3 className="font-bold text-white text-base">
                    التحليل المالي التفصيلي (5 سنوات)
                  </h3>
                  <div className="flex items-center gap-2">
                    <Badge variant={result.viable ? 'emerald' : 'amber'} size="lg">
                      {result.viable ? '✔ المشروع مجدٍ وقابل للتنفيذ' : '⚠ يتطلب مراجعة التكاليف'}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-[#8fa5d4] block mb-1">إجمالي الإيرادات (5 سنوات):</span>
                    <span className="font-bold text-white text-sm">
                      {(result.totalRevenue5y / 1000000).toFixed(1)} مليون ج.م
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-[#8fa5d4] block mb-1">إجمالي التكاليف التشغيلية:</span>
                    <span className="font-bold text-white text-sm">
                      {(result.totalOpex5y / 1000000).toFixed(1)} مليون ج.م
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-[#8fa5d4] block mb-1">صافي الربح الإجمالي:</span>
                    <span className="font-bold text-emerald-400 text-sm">
                      {(result.netProfit5y / 1000000).toFixed(1)} مليون ج.م
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-[#8fa5d4] block mb-1">هامش الربح الصافي:</span>
                    <span className="font-bold text-amber-400 text-sm">
                      {result.netMargin}%
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-[#8fa5d4] block mb-1">فترة الاسترداد:</span>
                    <span className="font-bold text-blue-400 text-sm">
                      {result.paybackYears} سنة
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-[#8fa5d4] block mb-1">معدل العائد الداخلي (IRR):</span>
                    <span className="font-bold text-emerald-400 text-sm">
                      {result.irr}%
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 col-span-2">
                    <span className="text-[#8fa5d4] block mb-1">صافي القيمة الحالية (NPV @ 10%):</span>
                    <span className="font-bold text-cyan-400 text-sm">
                      {(result.npv / 1000000).toFixed(2)} مليون ج.م
                    </span>
                  </div>
                </div>
              </Card>

              {/* 5-Year Cashflow Bar Chart */}
              <Card>
                <h4 className="font-bold text-white text-sm mb-4">
                  توقعات التدفقات النقدية السنوية (الإيرادات مقابل المصاريف)
                </h4>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={result.yearlyCashflow}
                      margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e3a6e" opacity={0.5} />
                      <XAxis 
                        dataKey="year" 
                        tickFormatter={(val) => `السنة ${val}`} 
                        stroke="#8fa5d4" 
                        fontSize={12} 
                      />
                      <YAxis 
                        stroke="#8fa5d4" 
                        fontSize={12} 
                        tickFormatter={(val) => `${(val / 1000000).toFixed(1)}م`} 
                      />
                      <Tooltip 
                        formatter={(val: any) => [formatCurrencyEGP(val), '']}
                        contentStyle={{ backgroundColor: '#071029', borderColor: '#1e3a6e', borderRadius: '10px' }}
                        itemStyle={{ color: '#e8eefc', fontSize: '12px' }}
                      />
                      <Legend 
                        formatter={(val) => val === 'revenue' ? 'الإيرادات' : val === 'opex' ? 'التكاليف التشغيلية' : 'صافي التدفق'} 
                        wrapperStyle={{ fontSize: '12px', color: '#e8eefc' }} 
                      />
                      <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="revenue" />
                      <Bar dataKey="opex" fill="#f59e0b" radius={[4, 4, 0, 0]} name="opex" />
                      <Bar dataKey="operatingCashflow" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="operatingCashflow" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
