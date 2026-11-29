import React from 'react';
import { PageRoute } from '../types/index';
import { Button, Card, Badge } from '../components/common/UIComponents';
import { 
  Building2, 
  MapPin, 
  Sparkles, 
  TrendingUp, 
  ArrowLeft, 
  CheckCircle2, 
  BarChart3, 
  ShieldCheck, 
  Globe2 
} from 'lucide-react';

interface CoverPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({ onNavigate }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-12 pb-20 max-w-7xl mx-auto text-center">
        {/* Glow backdrop effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold mb-8 animate-pulse">
          <Sparkles className="w-4 h-4" />
          <span>مقترح التطوير البصري والتقني الشامل · الإصدار الحديث 2026</span>
        </div>

        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[34px] border-b-[#1fc9a6]" />
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
              KFS <span className="text-emerald-400">منصة كفر الشيخ الذكية</span>
            </h1>
          </div>
        </div>

        <p className="max-w-3xl mx-auto text-lg sm:text-2xl text-[#cfd9f3] font-medium leading-relaxed mb-4">
          لدراسة السوق والأنشطة التجارية والصناعية والفرص الاستثمارية
        </p>
        <p className="text-sm sm:text-base text-[#8fa5d4] max-w-2xl mx-auto mb-10">
          Kafr El-Sheikh Smart Investment & Market Intelligence Platform — محرك بيانات متكامل يغطي 14 مركزاً، 3,661 منشأة موثقة، و 248 فرصة استثمارية واعدة.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <Button 
            size="lg" 
            onClick={() => onNavigate('overview')}
            className="text-base px-8 py-3.5 shadow-xl shadow-emerald-500/20"
          >
            <span>استكشاف لوحة القيادة</span>
            <ArrowLeft className="w-5 h-5 mr-1" />
          </Button>

          <Button 
            variant="outline" 
            size="lg"
            onClick={() => onNavigate('map')}
            className="text-base px-8 py-3.5"
          >
            <MapPin className="w-5 h-5 ml-1" />
            <span>الخريطة الجغرافية</span>
          </Button>

          <Button 
            variant="secondary" 
            size="lg"
            onClick={() => onNavigate('simulator')}
            className="text-base px-8 py-3.5"
          >
            <TrendingUp className="w-5 h-5 ml-1 text-amber-400" />
            <span>محاكي الجدوى المالية</span>
          </Button>
        </div>

        {/* Quick Launch Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-right max-w-5xl mx-auto">
          <Card 
            onClick={() => onNavigate('directory')} 
            className="cursor-pointer group hover:border-emerald-500/60"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                دليل المنشآت الشامل
              </h3>
            </div>
            <p className="text-xs text-[#8fa5d4] leading-relaxed">
              تصفح والبحث الفوري داخل 3,661 سجلاً تجارياً وصناعياً وخدمياً عبر كافة مراكز المحافظة الـ 14 مع تصنيفات تفصيلية.
            </p>
          </Card>

          <Card 
            onClick={() => onNavigate('opportunities')} 
            className="cursor-pointer group hover:border-emerald-500/60"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                مستكشف الفرص الاستثمارية
              </h3>
            </div>
            <p className="text-xs text-[#8fa5d4] leading-relaxed">
              248 فرصة استثمارية مصنفة بدقة حسب الجدوى ومعدلات العائد (ROI تصل إلى 19.4%) في الزراعة، الأسماك، والصناعة.
            </p>
          </Card>

          <Card 
            onClick={() => onNavigate('compare')} 
            className="cursor-pointer group hover:border-emerald-500/60"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                المقارنة والتحليل الإقليمي
              </h3>
            </div>
            <p className="text-xs text-[#8fa5d4] leading-relaxed">
              مقارنات دقيقة ومصفوفات معيارية بين المراكز الرئيسية (كفر الشيخ، دسوق، بيلا، فوه، سيدي سالم، والبرلس).
            </p>
          </Card>
        </div>
      </section>

      {/* Strategic Pillars */}
      <section className="border-t border-[#1e3a6e]/40 bg-[#071029]/50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              ركائز التطوير الاستثماري لمحافظة كفر الشيخ
            </h2>
            <p className="text-sm text-[#8fa5d4]">
              محافظة الأمل والتنمية — رؤية اقتصادية متكاملة لربط الثروات الطبيعية بالصناعات التحويلية
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-right">
            <div className="p-5 rounded-2xl bg-[#0c1a40]/60 border border-[#1e3a6e]/50">
              <div className="text-emerald-400 font-extrabold text-3xl mb-1">40%+</div>
              <div className="text-base font-bold text-white mb-2">الإنتاج السمكي الوطني</div>
              <p className="text-xs text-[#8fa5d4]">
                أكبر منتج للاستزراع السمكي في مصر بفضل بحيرة البرلس ومشروع بركة غليون والمزارع الساحلية المتطورة.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c1a40]/60 border border-[#1e3a6e]/50">
              <div className="text-amber-400 font-extrabold text-3xl mb-1">79.0 مليار</div>
              <div className="text-base font-bold text-white mb-2">حجم السوق التقديري (TAM)</div>
              <p className="text-xs text-[#8fa5d4]">
                قدرات شرائية وفرص استثمارية تجارية وصناعية هائلة في كافة القطاعات الحيوية بمختلف المراكز.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c1a40]/60 border border-[#1e3a6e]/50">
              <div className="text-purple-400 font-extrabold text-3xl mb-1">100%</div>
              <div className="text-base font-bold text-white mb-2">تغطية الوحدات الإدارية</div>
              <p className="text-xs text-[#8fa5d4]">
                مسح ميداني وإحصائي شامل لكافة المراكز الإدارية الـ 14 والمدن والقرى الرئيسية دون استثناء.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c1a40]/60 border border-[#1e3a6e]/50">
              <div className="text-cyan-400 font-extrabold text-3xl mb-1">الرمال السوداء</div>
              <div className="text-base font-bold text-white mb-2">صناعات تعدينية وتصدير</div>
              <p className="text-xs text-[#8fa5d4]">
                مجمع مصانع الرمال السوداء بالبرلس لإنتاج المعادن الاقتصادية الدقيقة وتغذية الصناعات الاستراتيجية.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
