import React from 'react';
import { PageRoute } from '../types/index';
import { Card, Badge, Button } from '../components/common/UIComponents';
import { Sparkline } from '../components/charts/Sparkline';
import { 
  Building2, 
  Sparkles, 
  TrendingUp, 
  BarChart3, 
  MapPin, 
  ArrowUpRight,
  ChevronLeft,
  PieChart as PieChartIcon,
  ShieldCheck
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

interface OverviewPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({ onNavigate }) => {
  // Aggregate real sectors into the 3 core visual prototype categories: التجارة 42%, الخدمات 34%, الصناعة 24%
  const donutData = [
    { name: 'التجارة والتجزئة', value: 42, color: '#3b82f6', count: 1538 },
    { name: 'الخدمات المتخصصة', value: 34, color: '#f59e0b', count: 1245 },
    { name: 'الصناعة والإنتاج', value: 24, color: '#8b5cf6', count: 878 },
  ];

  // Top 4 strategic KPIs from KFS-index.html & platform_v6 meta with historical sparkline vectors
  const kpis = [
    {
      title: 'عدد المنشآت المسجلة',
      value: '12,450',
      change: '▲ 12%',
      subtext: '3,661 مدققة في التعداد المباشر',
      gradientClass: 'kpi-k1',
      sparklineColor: '#a855f7',
      sparklineData: [8200, 8900, 9400, 10100, 10800, 11500, 12450],
      icon: <Building2 className="w-5 h-5 text-purple-400" />
    },
    {
      title: 'الفرص الاستثمارية المستكشفة',
      value: '248',
      change: '▲ 18%',
      subtext: '86 فرصة ذات أولوية عالية',
      gradientClass: 'kpi-k2',
      sparklineColor: '#10b981',
      sparklineData: [110, 135, 160, 185, 210, 230, 248],
      icon: <Sparkles className="w-5 h-5 text-emerald-400" />
    },
    {
      title: 'حجم السوق التقديري (TAM)',
      value: '8.7 مليار ج.م',
      change: '▲ 15%',
      subtext: 'القدرة الشرائية الإجمالية',
      gradientClass: 'kpi-k3',
      sparklineColor: '#f59e0b',
      sparklineData: [5.2, 5.8, 6.4, 7.1, 7.8, 8.2, 8.7],
      icon: <TrendingUp className="w-5 h-5 text-amber-400" />
    },
    {
      title: 'معدل النمو السنوي التراكمي',
      value: '7.3%',
      change: '▲ 0.5%',
      subtext: 'متوسط أداء المحافظة 2026',
      gradientClass: 'kpi-k4',
      sparklineColor: '#3b82f6',
      sparklineData: [5.8, 6.1, 6.4, 6.7, 6.9, 7.1, 7.3],
      icon: <BarChart3 className="w-5 h-5 text-blue-400" />
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title & Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#1e3a6e]/50 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <span>لوحة القيادة الاستراتيجية ومؤشرات الأداء</span>
            <Badge variant="emerald" size="md">مباشر 2026</Badge>
          </h1>
          <p className="text-xs sm:text-sm text-[#8fa5d4] mt-1">
            رؤية بانورامية للاقتصاد المحلي، تركيز الأنشطة، وتوزيع المشروعات عبر 14 مركزاً إدارياً
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => onNavigate('map')}>
            <MapPin className="w-4 h-4 ml-1" />
            <span>عرض الخريطة الحية</span>
          </Button>
          <Button variant="primary" size="sm" onClick={() => onNavigate('opportunities')}>
            <Sparkles className="w-4 h-4 ml-1" />
            <span>استكشاف الفرص (248)</span>
          </Button>
        </div>
      </div>

      {/* Top 4 KPI Cards Grid with Embedded Sparklines & Specular Glassmorphism */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-2xl ${kpi.gradientClass} relative overflow-hidden backdrop-blur-md transition-all duration-300 hover:scale-[1.02] shadow-xl glass-shine`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#cfd9f3]">{kpi.title}</span>
              <div className="p-2 rounded-xl bg-slate-900/40 border border-white/10">
                {kpi.icon}
              </div>
            </div>
            
            <div className="flex items-baseline justify-between mb-2">
              <div className="text-3xl font-black text-white tracking-tight tabular-nums font-mono">
                {kpi.value}
              </div>
            </div>

            {/* Embedded Mini Sparkline Chart */}
            <div className="my-2 border-t border-white/10 pt-2">
              <Sparkline 
                data={kpi.sparklineData} 
                color={kpi.sparklineColor} 
                height={32} 
              />
            </div>

            <div className="flex items-center justify-between text-xs mt-2">
              <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                {kpi.change}
              </span>
              <span className="text-[#9fb2d8] text-[11px] font-medium">{kpi.subtext}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Mid Section: Interactive Mini Map Preview & Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: GIS Map Teaser */}
        <Card className="flex flex-col justify-between tactile-card">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-400" />
                <span>الخريطة الجغرافية التفاعلية للمحافظة</span>
              </h3>
              <Badge variant="cyan" size="sm">14 مركزاً</Badge>
            </div>
            <p className="text-xs text-[#8fa5d4] mb-4">
              توزيع جغرافي دقيق للمراكز والأنشطة الاقتصادية. انقر للدخول إلى الخريطة الكاملة مع طبقات التحكم والترشيح.
            </p>

            {/* Stylized Vector Map Container matching KFS-index.html */}
            <div 
              onClick={() => onNavigate('map')}
              className="relative w-full h-72 rounded-2xl bg-gradient-to-br from-[#0c1a40] via-[#08122c] to-[#050b1f] border border-[#1e3a6e] overflow-hidden cursor-pointer group shadow-inner"
            >
              {/* Silhouette outline */}
              <div className="absolute inset-8 border-2 border-emerald-500/30 rounded-[45%_55%_50%_50%] shadow-[0_0_30px_rgba(16,185,129,0.15)] group-hover:border-emerald-400/60 transition-colors" />

              {/* Pins replicating the 7 visual coordinates from KFS-index */}
              <div className="absolute top-[30%] left-[30%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-amber-500 border-2 border-white shadow-lg animate-bounce" />
                <span className="text-[10px] text-amber-300 font-bold bg-slate-950/80 px-1 rounded mt-0.5">فوه</span>
              </div>

              <div className="absolute top-[60%] left-[45%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white shadow-lg animate-pulse" />
                <span className="text-[10px] text-emerald-300 font-bold bg-slate-950/80 px-1 rounded mt-0.5">كفر الشيخ</span>
              </div>

              <div className="absolute top-[25%] left-[60%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-emerald-400 border-2 border-white shadow-lg" />
                <span className="text-[10px] text-emerald-200 font-bold bg-slate-950/80 px-1 rounded mt-0.5">البرلس</span>
              </div>

              <div className="absolute top-[50%] left-[70%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-purple-500 border-2 border-white shadow-lg" />
                <span className="text-[10px] text-purple-300 font-bold bg-slate-950/80 px-1 rounded mt-0.5">بيلا</span>
              </div>

              <div className="absolute top-[55%] left-[25%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-purple-400 border-2 border-white shadow-lg" />
                <span className="text-[10px] text-purple-200 font-bold bg-slate-950/80 px-1 rounded mt-0.5">دسوق</span>
              </div>

              <div className="absolute top-[72%] left-[52%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-cyan-400 border-2 border-white shadow-lg" />
                <span className="text-[10px] text-cyan-200 font-bold bg-slate-950/80 px-1 rounded mt-0.5">قلين</span>
              </div>

              <div className="absolute top-[40%] left-[40%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-amber-400 border-2 border-white shadow-lg" />
                <span className="text-[10px] text-amber-200 font-bold bg-slate-950/80 px-1 rounded mt-0.5">سيدي سالم</span>
              </div>

              <div className="absolute bottom-3 right-3 bg-slate-900/90 border border-slate-700/80 px-3 py-1.5 rounded-xl text-xs text-emerald-400 flex items-center gap-1.5 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                <span>فتح الخريطة التفاعلية الكاملة</span>
                <ChevronLeft className="w-4 h-4" />
              </div>
            </div>
          </div>
        </Card>

        {/* Right: Activities Donut Chart */}
        <Card className="flex flex-col justify-between tactile-card">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <PieChartIcon className="w-5 h-5 text-amber-400" />
                <span>توزيع الأنشطة الاقتصادية بالمحافظة</span>
              </h3>
              <Badge variant="purple" size="sm">20 قطاعاً</Badge>
            </div>
            <p className="text-xs text-[#8fa5d4] mb-2">
              تصنيف الأنشطة الأساسية المستخرجة من التعداد التجاري (التجارة، الخدمات، والصناعة)
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-around gap-6 h-64">
              <div className="w-48 h-48 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {donutData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#050b1f" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(val: any) => [`${val}%`, 'النسبة']}
                      contentStyle={{ backgroundColor: '#071029', borderColor: '#1e3a6e', borderRadius: '10px' }}
                      itemStyle={{ color: '#e8eefc', fontSize: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-black text-white font-mono tabular-nums">100%</span>
                  <span className="text-[10px] text-[#8fa5d4]">إجمالي التوزيع</span>
                </div>
              </div>

              {/* Legend with exact prototype numbers */}
              <div className="space-y-3 w-full sm:w-auto">
                {donutData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between sm:justify-start gap-4 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs font-semibold text-white">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white font-mono tabular-nums">{item.value}%</span>
                      <span className="text-[11px] text-[#8fa5d4] font-mono tabular-nums">({item.count} منشأة)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Highlight Opportunity Banner (from KFS-index.html) */}
      <Card className="bg-gradient-to-r from-emerald-950/40 via-[#0c1a40] to-purple-950/30 border-emerald-500/40 glass-shine">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="emerald" size="sm">أبرز الفرص الاستثمارية</Badge>
              <Badge variant="amber" size="sm">عائد 18.5%</Badge>
            </div>
            <h4 className="text-xl font-bold text-white">
              مجمع تجاري وترفيهي متكامل بمدينة كفر الشيخ
            </h4>
            <p className="text-xs text-[#8fa5d4]">
              حجم الاستثمار: 50–150 مليون ج.م · فترة الاسترداد: 3.3 سنة · طلب استهلاكي مرتفع وموقع استراتيجي
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="amber" 
              size="md"
              onClick={() => onNavigate('simulator')}
            >
              <span>محاكاة الجدوى المالية</span>
            </Button>
            <Button 
              variant="primary" 
              size="md"
              onClick={() => onNavigate('opportunities')}
            >
              <span>عرض تفاصيل الفرصة</span>
              <ArrowUpRight className="w-4 h-4 mr-1" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
