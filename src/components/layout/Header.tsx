import React from 'react';
import { PageRoute } from '../../types/index';
import { ThemeToggle } from '../common/ThemeToggle';
import { 
  LayoutDashboard, 
  MapPin, 
  Sparkles, 
  BarChart3, 
  Calculator, 
  Building2, 
  Smartphone,
  User
} from 'lucide-react';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const navItems: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
    { id: 'cover', label: 'الرئيسية والغلاف', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'overview', label: 'لوحة القيادة', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'map', label: 'الخريطة الجغرافية', icon: <MapPin className="w-4 h-4" /> },
    { id: 'opportunities', label: 'مستكشف الفرص', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'compare', label: 'المقارنة والتحليل', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'simulator', label: 'محاكي الجدوى', icon: <Calculator className="w-4 h-4" /> },
    { id: 'directory', label: 'دليل المنشآت', icon: <Building2 className="w-4 h-4" /> },
    { id: 'mobile', label: 'معاينة الموبايل', icon: <Smartphone className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#050b1f]/90 backdrop-blur-md border-b border-[#1e3a6e]/70 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand identity */}
        <div 
          onClick={() => onNavigate('cover')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/40 group-hover:border-emerald-400 transition-colors">
            {/* Geometric emerald triangle logo */}
            <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[18px] border-b-[#1fc9a6]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-wider text-emerald-400">KFS</span>
              <span className="font-bold text-lg text-[#e8eefc]">منصة كفر الشيخ الذكية</span>
            </div>
            <p className="text-xs text-[#8fa5d4] hidden sm:block">
              Kafr El-Sheikh Smart Investment & Market Platform
            </p>
          </div>
        </div>

        {/* Right Header Controls: Theme Toggle & User profile badge */}
        <div className="flex items-center gap-3">
          {/* Dual Luxury Theme Toggle */}
          <ThemeToggle />

          {/* User profile badge matching prototype */}
          <div className="hidden lg:flex items-center gap-3 bg-[#0d1a3c] border border-[#24427f] px-3.5 py-1.5 rounded-xl text-xs text-[#cfd9f3]">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <User className="w-4 h-4" />
            </div>
            <div className="text-right">
              <div className="font-semibold text-[#e8eefc]">م. مؤيد الجنزوري</div>
              <div className="text-[10px] text-emerald-400 font-medium">مدير المشروع</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation bar tabs */}
      <div className="max-w-7xl mx-auto mt-3 overflow-x-auto pb-1 scrollbar-none">
        <nav className="flex items-center gap-1.5 min-w-max">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs md:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/25'
                    : 'bg-[#0b1636] text-[#cfd9f3] hover:text-white hover:bg-[#122452] border border-[#1e3a6e]/50'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
