import React from 'react';
import { PageRoute } from '../../types/index';
import { 
  Sparkles, 
  LayoutDashboard, 
  MapPin, 
  Calculator, 
  Building2 
} from 'lucide-react';

interface MobileNavProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentPage, onNavigate }) => {
  const items: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
    { id: 'cover', label: 'الرئيسية', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'overview', label: 'المؤشرات', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'map', label: 'الخريطة', icon: <MapPin className="w-5 h-5" /> },
    { id: 'simulator', label: 'المحاكي', icon: <Calculator className="w-5 h-5" /> },
    { id: 'directory', label: 'الدليل', icon: <Building2 className="w-5 h-5" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#071029]/95 backdrop-blur-lg border-t border-[#1e3a6e] px-2 py-2 flex items-center justify-around">
      {items.map((item) => {
        const isActive = currentPage === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg text-[11px] font-medium transition-all ${
              isActive
                ? 'text-emerald-400 font-bold scale-105'
                : 'text-[#8fa5d4] hover:text-[#e8eefc]'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
