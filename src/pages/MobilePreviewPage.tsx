import React from 'react';
import { Card, Badge, Button } from '../components/common/UIComponents';
import { 
  Smartphone, 
  Sparkles, 
  MapPin, 
  Calculator, 
  Building2, 
  TrendingUp, 
  ArrowLeft 
} from 'lucide-react';

export const MobilePreviewPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#1e3a6e]/50 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Smartphone className="w-7 h-7 text-emerald-400" />
            <span>محاكاة تجربة الهاتف المحمول (KFS Mobile Experience)</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#8fa5d4] mt-1">
            معاينة واجهات الشاشات الذكية المصغرة وسرعة الاستجابة اللمسية كما ورد في نموذج KFS-mobile.html
          </p>
        </div>
        <Badge variant="emerald" size="md">تصميم متجاوب 100%</Badge>
      </div>

      {/* 3 Mobile Smartphone Shells matching KFS-mobile.html */}
      <div className="flex flex-wrap items-center justify-center gap-8 py-6">
        
        {/* Phone 1: Quick KPIs */}
        <div className="w-[310px] min-h-[580px] bg-[#071029] border-[8px] border-[#1e3a6e] rounded-[36px] p-4 flex flex-col justify-between shadow-2xl relative select-none">
          {/* Phone Speaker Notch */}
          <div className="w-24 h-4 bg-[#1e3a6e] rounded-full mx-auto mb-3" />

          {/* Screen Content */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#1e3a6e]/50 pb-2">
              <div className="flex items-center gap-1.5">
                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[12px] border-b-[#1fc9a6]" />
                <span className="font-black text-sm text-emerald-400">KFS</span>
              </div>
              <span className="text-[10px] text-[#8fa5d4]">المؤشرات السريعة</span>
            </div>

            {/* KPI 1 */}
            <div className="p-3.5 rounded-2xl kpi-k1 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#cfd9f3] block">المنشآت المسجلة</span>
                <span className="text-2xl font-black text-white">12,450</span>
              </div>
              <span className="text-xs text-purple-300 font-bold">▲ 12%</span>
            </div>

            {/* KPI 2 */}
            <div className="p-3.5 rounded-2xl kpi-k2 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#cfd9f3] block">الفرص الاستثمارية</span>
                <span className="text-2xl font-black text-white">248</span>
              </div>
              <span className="text-xs text-emerald-300 font-bold">▲ 18%</span>
            </div>

            {/* KPI 3 */}
            <div className="p-3.5 rounded-2xl kpi-k3 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#cfd9f3] block">حجم السوق</span>
                <span className="text-2xl font-black text-white">8.7 مليار</span>
              </div>
              <span className="text-xs text-amber-300 font-bold">▲ 15%</span>
            </div>

            {/* Mini prompt */}
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-[#8fa5d4] leading-relaxed text-right">
              بيانات موثوقة ومحدثة لدراسة الأنشطة التجارية والاستثمارية بكفر الشيخ.
            </div>
          </div>

          {/* Virtual Bottom Home Bar */}
          <div className="w-28 h-1 bg-slate-600 rounded-full mx-auto mt-3" />
        </div>

        {/* Phone 2: Mini Map Canvas */}
        <div className="w-[310px] min-h-[580px] bg-[#071029] border-[8px] border-[#1e3a6e] rounded-[36px] p-4 flex flex-col justify-between shadow-2xl relative select-none">
          {/* Phone Speaker Notch */}
          <div className="w-24 h-4 bg-[#1e3a6e] rounded-full mx-auto mb-3" />

          {/* Screen Content */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#1e3a6e]/50 pb-2">
              <span className="font-bold text-xs text-white">الخريطة الجغرافية</span>
              <Badge variant="cyan" size="sm">9 مراكز</Badge>
            </div>

            {/* Canvas */}
            <div className="w-full h-[360px] rounded-2xl bg-gradient-to-br from-[#0c1a40] to-[#050b1f] border border-[#1e3a6e] relative overflow-hidden">
              <div className="absolute inset-4 border border-cyan-500/20 rounded-[45%_55%_50%_50%]" />
              
              {/* Drop pins */}
              <div className="absolute top-[35%] left-[35%] w-4 h-4 rounded-full bg-amber-400 border-2 border-white shadow" />
              <div className="absolute top-[60%] left-[45%] w-5 h-5 rounded-full bg-emerald-400 border-2 border-white shadow animate-pulse" />
              <div className="absolute top-[25%] left-[60%] w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow" />
              <div className="absolute top-[50%] left-[70%] w-4 h-4 rounded-full bg-purple-400 border-2 border-white shadow" />
              <div className="absolute top-[55%] left-[25%] w-4 h-4 rounded-full bg-purple-500 border-2 border-white shadow" />

              <div className="absolute bottom-3 inset-x-3 bg-slate-900/90 border border-slate-700/80 p-2 rounded-xl text-[10px] text-center text-emerald-400 font-bold">
                كفر الشيخ (2,340 منشأة) · تغطية 92%
              </div>
            </div>
          </div>

          {/* Virtual Bottom Home Bar */}
          <div className="w-28 h-1 bg-slate-600 rounded-full mx-auto mt-3" />
        </div>

        {/* Phone 3: Mini Simulator Metrics */}
        <div className="w-[310px] min-h-[580px] bg-[#071029] border-[8px] border-[#1e3a6e] rounded-[36px] p-4 flex flex-col justify-between shadow-2xl relative select-none">
          {/* Phone Speaker Notch */}
          <div className="w-24 h-4 bg-[#1e3a6e] rounded-full mx-auto mb-3" />

          {/* Screen Content */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#1e3a6e]/50 pb-2">
              <span className="font-bold text-xs text-white">محاكي الجدوى المالي</span>
              <Badge variant="amber" size="sm">5 سنوات</Badge>
            </div>

            {/* ROI */}
            <div className="p-3.5 rounded-2xl kpi-k3 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#cfd9f3] block">العائد على الاستثمار</span>
                <span className="text-2xl font-black text-white">68.8%</span>
              </div>
              <span className="text-xs text-amber-300 font-bold">ممتاز</span>
            </div>

            {/* IRR */}
            <div className="p-3.5 rounded-2xl kpi-k2 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#cfd9f3] block">معدل العائد الداخلي</span>
                <span className="text-2xl font-black text-white">18.7%</span>
              </div>
              <span className="text-xs text-emerald-300 font-bold">IRR</span>
            </div>

            {/* Payback */}
            <div className="p-3.5 rounded-2xl kpi-k4 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#cfd9f3] block">فترة الاسترداد</span>
                <span className="text-2xl font-black text-white">3.3 سنة</span>
              </div>
              <span className="text-xs text-blue-300 font-bold">سريع</span>
            </div>

            <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] text-center font-bold">
              ✔ المشروع مجدٍ وقابل للتنفيذ
            </div>
          </div>

          {/* Virtual Bottom Home Bar */}
          <div className="w-28 h-1 bg-slate-600 rounded-full mx-auto mt-3" />
        </div>
      </div>
    </div>
  );
};
