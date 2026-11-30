import React, { useState } from 'react';
import { Card, Badge, Button } from '../components/common/UIComponents';
import { GISMap } from '../components/map/GISMap';
import { 
  MapPin, 
  Layers, 
  Compass,
  CheckSquare,
  Square,
  ShieldCheck,
  TrendingUp,
  Building2,
  PieChart as PieChartIcon
} from 'lucide-react';

export const MapPage: React.FC = () => {
  // Layer toggles matching KFS-map.html exactly
  const [showIndustry, setShowIndustry] = useState<boolean>(true);
  const [showCommerce, setShowCommerce] = useState<boolean>(true);
  const [showServices, setShowServices] = useState<boolean>(true);
  const [showBoundaries, setShowBoundaries] = useState<boolean>(true);
  const [selectedCenter, setSelectedCenter] = useState<string | null>('كفر الشيخ');
  const [viewEngine, setViewEngine] = useState<'gis' | 'vector'>('gis');

  // Centers with real geocoordinates in Kafr El-Sheikh
  const centers = [
    { name: 'كفر الشيخ', role: 'عاصمة المحافظة والتعليم', lat: 31.1107, lng: 30.9388, top: '60%', left: '45%', sectorType: 'تجارة', color: '#10b981', facilities: 2340, coverage: '95%' },
    { name: 'دسوق', role: 'تجارة وحرف وسياحة نيلية', lat: 31.1308, lng: 30.6477, top: '55%', left: '25%', sectorType: 'صناعة', color: '#8b5cf6', facilities: 1620, coverage: '90%' },
    { name: 'بيلا', role: 'زراعة وصناعات غذائية', lat: 31.1736, lng: 31.2186, top: '50%', left: '70%', sectorType: 'صناعة', color: '#8b5cf6', facilities: 1210, coverage: '88%' },
    { name: 'فوه', role: 'مدينة التراث والنسيج والسجاد', lat: 31.2036, lng: 30.5489, top: '30%', left: '30%', sectorType: 'خدمات', color: '#f59e0b', facilities: 980, coverage: '85%' },
    { name: 'سيدي سالم', role: 'تصنيع زراعي وأكبر المراكز مساحة', lat: 31.2747, lng: 30.7892, top: '40%', left: '40%', sectorType: 'خدمات', color: '#f59e0b', facilities: 870, coverage: '82%' },
    { name: 'البرلس', role: 'ثروة سمكية وموانئ ورمال سوداء', lat: 31.5833, lng: 31.0833, top: '25%', left: '60%', sectorType: 'تجارة', color: '#10b981', facilities: 750, coverage: '91%' },
    { name: 'قلين', role: 'ربط تجاري وصناعات خفيفة', lat: 31.0417, lng: 30.8250, top: '72%', left: '52%', sectorType: 'لوجستيات', color: '#06b6d4', facilities: 710, coverage: '80%' },
    { name: 'الحامول', role: 'استصلاح أراضي ومصانع سكر', lat: 31.3125, lng: 31.1444, top: '38%', left: '65%', sectorType: 'صناعة', color: '#8b5cf6', facilities: 890, coverage: '84%' },
    { name: 'مطوبس', role: 'منطقة صناعية ومصب رشيد', lat: 31.2917, lng: 30.5222, top: '28%', left: '20%', sectorType: 'صناعة', color: '#8b5cf6', facilities: 620, coverage: '79%' },
    { name: 'الرياض', role: 'إنتاج زراعي ومحاصيل وتجارة', lat: 31.2333, lng: 30.9500, top: '46%', left: '52%', sectorType: 'تجارة', color: '#10b981', facilities: 540, coverage: '81%' },
  ];

  // Filter centers based on active layer toggles
  const filteredPins = centers.filter(c => {
    if (c.sectorType === 'صناعة' && !showIndustry) return false;
    if (c.sectorType === 'تجارة' && !showCommerce) return false;
    if (c.sectorType === 'خدمات' && !showServices) return false;
    return true;
  });

  const activeCenterData = centers.find(c => c.name === selectedCenter) || centers[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#1e3a6e]/50 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <MapPin className="w-7 h-7 text-emerald-400" />
            <span>الخريطة الجغرافية الاستثمارية التفاعلية (GIS)</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#8fa5d4] mt-1">
            محرك جغرافي ثلاثي الأبعاد مع طبقات المتجهات (GeoJSON) لكافة المراكز الإدارية الـ 14 بكفر الشيخ
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* View Engine Switcher */}
          <div className="bg-slate-900/80 p-1 rounded-xl border border-slate-700/60 flex items-center gap-1">
            <button
              onClick={() => setViewEngine('gis')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewEngine === 'gis'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              محرك GIS المتجهي
            </button>
            <button
              onClick={() => setViewEngine('vector')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewEngine === 'vector'
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              الرسم التخطيطي 2D
            </button>
          </div>
          <Badge variant="emerald" size="md">تغطية 100%</Badge>
          <Badge variant="cyan" size="md">14 مركزاً إدارياً</Badge>
        </div>
      </div>

      {/* Main 2-Column Grid (3fr 1fr matching KFS-map.html) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Column: Interactive Map Canvas (3 cols) */}
        <div className="lg:col-span-3">
          {viewEngine === 'gis' ? (
            <GISMap 
              selectedCenterName={selectedCenter} 
              onSelectCenter={(name) => setSelectedCenter(name)} 
            />
          ) : (
            <Card className="p-0 overflow-hidden relative border-[#1e3a6e] shadow-2xl">
              {/* Map Canvas styling with custom styled SVG vector background */}
              <div className="relative w-full h-[580px] bg-gradient-to-br from-[#0c1a40] via-[#08122c] to-[#050b1f] overflow-hidden select-none">
                
                {/* Radial gradient background accent matching prototype */}
                <div 
                  className="absolute inset-0 pointer-events-none opacity-80"
                  style={{
                    background: 'radial-gradient(circle at 30% 40%, rgba(29, 77, 58, 0.4), rgba(11, 42, 42, 0.3) 40%, rgba(8, 22, 43, 0.95))'
                  }}
                />

                {/* Mediterranean Sea indicator */}
                <div className="absolute top-4 left-6 text-xs font-semibold text-cyan-300/40 tracking-wider">
                  البحر الأبيض المتوسط (ساحل كفر الشيخ بطول 100 كم)
                </div>
                <div className="absolute top-12 left-10 text-[11px] text-cyan-400/30">
                  بحيرة البرلس وميناء الصيد ومجمع الرمال السوداء
                </div>

                {/* River Nile Branch indicator */}
                <div className="absolute bottom-6 left-6 text-[11px] text-blue-400/40">
                  فرع رشيد (الحدود الغربية للمحافظة)
                </div>

                {/* Administrative Silhouette Border (Toggled by showBoundaries) */}
                {showBoundaries && (
                  <div 
                    className="absolute inset-10 border-2 border-cyan-500/30 rounded-[45%_55%_50%_50%] transition-opacity duration-300 shadow-[0_0_35px_rgba(6,182,212,0.1)] pointer-events-none"
                  />
                )}

                {/* Pins rendering */}
                {filteredPins.map((center, idx) => {
                  const isSelected = selectedCenter === center.name;
                  return (
                    <div
                      key={idx}
                      onClick={() => setSelectedCenter(center.name)}
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 group z-20"
                      style={{ top: center.top, left: center.left }}
                    >
                      {/* Ripple on select */}
                      {isSelected && (
                        <span className="absolute -inset-2 rounded-full bg-emerald-500/30 animate-ping pointer-events-none" />
                      )}

                      {/* Stylized rotated map pin matching prototype CSS */}
                      <div 
                        className={`w-7 h-7 rounded-[50%_50%_50%_0] -rotate-45 border-[3px] border-white shadow-xl flex items-center justify-center transition-transform group-hover:scale-125 ${
                          isSelected ? 'scale-125 ring-4 ring-emerald-400/50' : ''
                        }`}
                        style={{ backgroundColor: center.color }}
                      >
                        <div className="w-2 h-2 rounded-full bg-white rotate-45" />
                      </div>

                      {/* Center Label Pill */}
                      <div className="mt-1 flex flex-col items-center">
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md whitespace-nowrap shadow-md backdrop-blur-md transition-colors ${
                          isSelected 
                            ? 'bg-emerald-500 text-slate-950 ring-2 ring-emerald-300' 
                            : 'bg-slate-900/90 text-white border border-slate-700 group-hover:border-emerald-400'
                        }`}>
                          {center.name}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Selected Center Float Info Card inside canvas */}
                {activeCenterData && (
                  <div className="absolute bottom-4 right-4 max-w-sm bg-slate-950/90 backdrop-blur-md border border-[#1e3a6e] p-4 rounded-2xl shadow-2xl z-30 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-base text-white">{activeCenterData.name}</span>
                      <Badge 
                        variant={activeCenterData.sectorType === 'صناعة' ? 'purple' : activeCenterData.sectorType === 'تجارة' ? 'emerald' : 'amber'}
                        size="sm"
                      >
                        {activeCenterData.sectorType}
                      </Badge>
                    </div>
                    <p className="text-xs text-[#8fa5d4]">{activeCenterData.role}</p>
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs">
                      <div>
                        <span className="text-[#8fa5d4] text-[11px]">المنشآت التقديرية:</span>
                        <div className="font-bold text-white">{activeCenterData.facilities.toLocaleString('ar-EG')}</div>
                      </div>
                      <div>
                        <span className="text-[#8fa5d4] text-[11px]">نسبة التغطية:</span>
                        <div className="font-bold text-emerald-400">{activeCenterData.coverage}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>

        {/* Right Column: Layer Toggles & Regional Meta (matching KFS-map.html) */}
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-2 mb-4 text-white font-bold text-base border-b border-[#1e3a6e]/50 pb-3">
              <Layers className="w-5 h-5 text-emerald-400" />
              <span>الطبقات الجغرافية</span>
            </div>

            <div className="space-y-3">
              {/* Industry Layer */}
              <button
                onClick={() => setShowIndustry(!showIndustry)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  showIndustry 
                    ? 'bg-purple-950/30 border-purple-500/40 text-purple-200' 
                    : 'bg-slate-900/40 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-purple-500" />
                  <span>قطاع الصناعة والإنتاج</span>
                </div>
                {showIndustry ? <CheckSquare className="w-4 h-4 text-purple-400" /> : <Square className="w-4 h-4" />}
              </button>

              {/* Commerce Layer */}
              <button
                onClick={() => setShowCommerce(!showCommerce)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  showCommerce 
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200' 
                    : 'bg-slate-900/40 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span>قطاع التجارة والتجزئة</span>
                </div>
                {showCommerce ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4" />}
              </button>

              {/* Services Layer */}
              <button
                onClick={() => setShowServices(!showServices)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  showServices 
                    ? 'bg-amber-950/30 border-amber-500/40 text-amber-200' 
                    : 'bg-slate-900/40 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span>قطاع الخدمات والضيافة</span>
                </div>
                {showServices ? <CheckSquare className="w-4 h-4 text-amber-400" /> : <Square className="w-4 h-4" />}
              </button>

              {/* Boundaries Layer */}
              <button
                onClick={() => setShowBoundaries(!showBoundaries)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  showBoundaries 
                    ? 'bg-cyan-950/30 border-cyan-500/40 text-cyan-200' 
                    : 'bg-slate-900/40 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-cyan-400" />
                  <span>حدود المراكز الإدارية (14)</span>
                </div>
                {showBoundaries ? <CheckSquare className="w-4 h-4 text-cyan-400" /> : <Square className="w-4 h-4" />}
              </button>
            </div>
          </Card>

          {/* Regional Summary Metrics (verbatim from KFS-map.html) */}
          <Card className="space-y-4">
            <h4 className="font-bold text-white text-sm border-b border-[#1e3a6e]/50 pb-2">
              إحصائيات التغطية الجغرافية
            </h4>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#8fa5d4]">عدد المراكز المغطاة:</span>
                <span className="font-bold text-white">14 وحدة ومركز</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#8fa5d4]">عدد المنشآت الممثلة:</span>
                <span className="font-bold text-emerald-400">3,661 منشأة مدققة</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#8fa5d4]">نسبة التغطية الجغرافية:</span>
                <span className="font-bold text-cyan-400">100%</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-[#cfd9f3] leading-relaxed">
              💡 <b>ملاحظة إرشادية:</b> انقر على أي مضلع أو مركز إداري على الخريطة لعرض تفاصيله، وبإمكانك التبديل بين المنظور المستوي والمنظور ثلاثي الأبعاد (3D) بنقرة واحدة.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
