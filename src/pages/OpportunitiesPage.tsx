import React, { useState, useMemo } from 'react';
import { Card, Badge, Button } from '../components/common/UIComponents';
import { investmentOpportunitiesList } from '../data/opportunitiesData';
import { InvestmentOpportunity, PageRoute } from '../types/index';
import { 
  Sparkles, 
  MapPin, 
  TrendingUp, 
  DollarSign, 
  CheckCircle2, 
  ExternalLink, 
  X, 
  Send,
  Filter,
  ArrowRight
} from 'lucide-react';

interface OpportunitiesPageProps {
  onNavigate?: (page: PageRoute) => void;
}

export const OpportunitiesPage: React.FC<OpportunitiesPageProps> = ({ onNavigate }) => {
  const [selectedFeasibility, setSelectedFeasibility] = useState<'all' | 'عالية' | 'متوسطة'>('all');
  const [selectedCenter, setSelectedCenter] = useState<string>('الكل');
  const [selectedOpportunity, setSelectedOpportunity] = useState<InvestmentOpportunity | null>(null);
  const [inquirySent, setInquirySent] = useState(false);

  // Filter opportunities
  const filtered = useMemo(() => {
    return investmentOpportunitiesList.filter(opp => {
      const matchFeasibility = selectedFeasibility === 'all' || opp.feasibility === selectedFeasibility;
      const matchCenter = selectedCenter === 'الكل' || opp.markaz === selectedCenter;
      return matchFeasibility && matchCenter;
    });
  }, [selectedFeasibility, selectedCenter]);

  // Aggregate stats (matching KFS-opportunities.html)
  const totalCount = investmentOpportunitiesList.length; // 248
  const highCount = investmentOpportunitiesList.filter(o => o.feasibility === 'عالية').length; // 86
  const highPct = Math.round((highCount / totalCount) * 100); // 35%
  const avgRoi = '16.2%';
  const centersCount = 9;

  const centers = [
    'الكل', 'كفر الشيخ', 'سيدي سالم', 'دسوق', 'البرلس', 'بيلا', 'فوه', 'الحامول', 'قلين', 'مطوبس'
  ];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      setSelectedOpportunity(null);
    }, 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#1e3a6e]/50 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Sparkles className="w-7 h-7 text-emerald-400" />
            <span>مستكشف الفرص الاستثمارية الواعدة (248 فرصة)</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#8fa5d4] mt-1">
            دليل المشروعات ذات الجدوى الاقتصادية العالية والمتوسطة المصممة لجذب رؤوس الأموال الوطنية والأجنبية
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="emerald" size="md">{highCount} فرصة عالية الجدوى</Badge>
          <Badge variant="amber" size="md">متوسط عائد {avgRoi}</Badge>
        </div>
      </div>

      {/* 4 Summary KPI Cards matching KFS-opportunities.html */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Total Opps (.k2 Green) */}
        <div className="p-5 rounded-2xl kpi-k2 backdrop-blur-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[#cfd9f3]">الفرص المتاحة</span>
            <Badge variant="emerald" size="sm">فرصة</Badge>
          </div>
          <div className="text-3xl font-black text-white mb-1">
            {totalCount}
          </div>
          <span className="text-xs text-emerald-300">مدروسة ومعتمدة رسمياً</span>
        </div>

        {/* Metric 2: High Yield Opps (.k1 Purple) */}
        <div className="p-5 rounded-2xl kpi-k1 backdrop-blur-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[#cfd9f3]">فرص عالية الجدوى</span>
            <Badge variant="purple" size="sm">{highPct}%</Badge>
          </div>
          <div className="text-3xl font-black text-white mb-1">
            {highCount}
          </div>
          <span className="text-xs text-purple-300">أولوية استثمارية قصوى</span>
        </div>

        {/* Metric 3: Avg ROI (.k3 Amber) */}
        <div className="p-5 rounded-2xl kpi-k3 backdrop-blur-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[#cfd9f3]">متوسط العائد السنوي</span>
            <Badge variant="amber" size="sm">ROI</Badge>
          </div>
          <div className="text-3xl font-black text-white mb-1">
            {avgRoi}
          </div>
          <span className="text-xs text-amber-300">معدل العائد التقديري</span>
        </div>

        {/* Metric 4: Centers Covered (.k4 Blue) */}
        <div className="p-5 rounded-2xl kpi-k4 backdrop-blur-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[#cfd9f3]">المراكز المغطاة</span>
            <Badge variant="blue" size="sm">مركز</Badge>
          </div>
          <div className="text-3xl font-black text-white mb-1">
            {centersCount}
          </div>
          <span className="text-xs text-blue-300">انتشار جغرافي متوازن</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#8fa5d4] font-medium ml-2">تصنيف الجدوى:</span>
          <button
            onClick={() => setSelectedFeasibility('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedFeasibility === 'all'
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            الكل ({totalCount})
          </button>
          <button
            onClick={() => setSelectedFeasibility('عالية')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedFeasibility === 'عالية'
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            فرصة عالية ({highCount})
          </button>
          <button
            onClick={() => setSelectedFeasibility('متوسطة')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedFeasibility === 'متوسطة'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            فرصة متوسطة ({totalCount - highCount})
          </button>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-[#8fa5d4] font-medium ml-2 whitespace-nowrap">المركز:</span>
          <select
            value={selectedCenter}
            onChange={(e) => setSelectedCenter(e.target.value)}
            className="bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors w-full md:w-44"
          >
            {centers.map((c, idx) => (
              <option key={idx} value={c}>{c === 'الكل' ? 'كل المراكز' : c}</option>
            ))}
          </select>
        </div>
      </Card>

      {/* Opportunities 3-Column Grid matching KFS-opportunities.html */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.slice(0, 30).map((opp) => {
          const isHigh = opp.feasibility === 'عالية';
          return (
            <Card
              key={opp.id}
              onClick={() => setSelectedOpportunity(opp)}
              className="flex flex-col justify-between cursor-pointer group hover:border-emerald-500/60 p-5 space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Badge 
                    variant={isHigh ? 'emerald' : 'amber'}
                    size="sm"
                  >
                    {isHigh ? 'فرصة عالية' : 'فرصة متوسطة'}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-[#8fa5d4]">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{opp.markaz}</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-1">
                  {opp.title}
                </h3>
                <p className="text-xs text-[#8fa5d4] line-clamp-2 mt-1.5 leading-relaxed">
                  {opp.description}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-[#1e3a6e]/50 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#8fa5d4]">حجم الاستثمار:</span>
                  <span className="font-bold text-white">{opp.investmentRange}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#8fa5d4]">العائد المتوقع (ROI):</span>
                  <span className="font-bold text-amber-400 text-sm">{opp.expectedRoi}%</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex flex-wrap gap-1">
                  {opp.tags.slice(0, 2).map((t, idx) => (
                    <Badge key={idx} variant="slate" size="sm">
                      {t}
                    </Badge>
                  ))}
                </div>
                <button className="text-xs text-emerald-400 font-semibold group-hover:underline flex items-center gap-1">
                  <span>طلب دراسة</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </Card>
          );
        })}
      </div>

      {filtered.length > 30 && (
        <div className="text-center py-4 text-xs text-[#8fa5d4]">
          يتم عرض 30 فرصة استثمارية نموذجية من إجمالي {filtered.length} فرصة مطابقة.
        </div>
      )}

      {/* Opportunity Details & Direct Inquiry Modal */}
      {selectedOpportunity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#0c1a40] border border-[#1e3a6e] rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative text-right">
            <button
              onClick={() => setSelectedOpportunity(null)}
              className="absolute left-4 top-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge 
                  variant={selectedOpportunity.feasibility === 'عالية' ? 'emerald' : 'amber'} 
                  size="sm"
                >
                  {selectedOpportunity.feasibility === 'عالية' ? 'فرصة عالية الجدوى' : 'فرصة متوسطة'}
                </Badge>
                <Badge variant="purple" size="sm">{selectedOpportunity.markaz}</Badge>
              </div>
              <h3 className="text-xl font-bold text-white mt-1">{selectedOpportunity.title}</h3>
              <p className="text-xs text-[#8fa5d4]">{selectedOpportunity.sector}</p>
            </div>

            <p className="text-xs text-[#cfd9f3] leading-relaxed">
              {selectedOpportunity.description}
            </p>

            {/* Financial Highlights */}
            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 text-xs">
              <div>
                <span className="text-[#8fa5d4] block">حجم الاستثمار التقديري:</span>
                <span className="font-bold text-white text-sm">{selectedOpportunity.investmentRange}</span>
              </div>
              <div>
                <span className="text-[#8fa5d4] block">العائد السنوي المتوقع:</span>
                <span className="font-bold text-amber-400 text-sm">{selectedOpportunity.expectedRoi}%</span>
              </div>
              <div>
                <span className="text-[#8fa5d4] block">معدل العائد الداخلي (IRR):</span>
                <span className="font-bold text-emerald-400 text-sm">{selectedOpportunity.irr}%</span>
              </div>
              <div>
                <span className="text-[#8fa5d4] block">فترة الاسترداد:</span>
                <span className="font-bold text-blue-400 text-sm">{selectedOpportunity.paybackYears} سنة</span>
              </div>
            </div>

            {/* Direct Inquiry Form */}
            {!inquirySent ? (
              <form onSubmit={handleInquirySubmit} className="space-y-3 pt-2 border-t border-[#1e3a6e]">
                <span className="text-xs font-bold text-white block">
                  طلب ملف الاستثمار ودراسة الجدوى المبدئية:
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <input
                    type="text"
                    required
                    placeholder="اسم المستثمر / الشركة"
                    className="bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-white placeholder-[#8fa5d4] focus:outline-none focus:border-emerald-500"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="رقم الهاتف للتواصل"
                    className="bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-white placeholder-[#8fa5d4] focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <Button variant="secondary" size="sm" type="button" onClick={() => setSelectedOpportunity(null)}>
                    إلغاء
                  </Button>
                  <Button variant="primary" size="sm" type="submit">
                    <Send className="w-3.5 h-3.5 ml-1" />
                    <span>إرسال طلب الاستثمار</span>
                  </Button>
                </div>
              </form>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-center space-y-1 text-emerald-300 text-xs">
                <CheckCircle2 className="w-6 h-6 mx-auto text-emerald-400 mb-1" />
                <p className="font-bold">تم استلام طلبكم بنجاح!</p>
                <p className="text-[11px] text-[#8fa5d4]">سيقوم فريق إدارة الاستثمار بمحافظة كفر الشيخ بالتواصل معكم وتزويدكم بالملف الكامل.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
