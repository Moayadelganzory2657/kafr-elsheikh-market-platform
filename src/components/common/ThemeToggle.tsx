import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'التبديل إلى نمط ماكنزي الفاتح (Alabaster McKinsey)' : 'التبديل إلى نمط بلومبرغ الداكن (Obsidian Bloomberg)'}
      title={isDark ? 'النمط الفاتح (Alabaster McKinsey)' : 'النمط الداكن (Obsidian Bloomberg)'}
      className={`relative inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all duration-300 text-xs font-semibold cursor-pointer select-none ${
        isDark
          ? 'bg-slate-900/80 hover:bg-slate-800/90 text-amber-300 border-amber-500/30 hover:border-amber-400/60 shadow-lg shadow-black/40'
          : 'bg-white/90 hover:bg-slate-50 text-slate-800 border-slate-300 hover:border-slate-400 shadow-sm shadow-slate-200'
      } ${className}`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {isDark ? (
          <Moon className="w-3.5 h-3.5 text-amber-300 transition-transform duration-300 rotate-0 scale-100" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-amber-600 transition-transform duration-300 rotate-90 scale-100" />
        )}
      </div>
      <span className="hidden sm:inline-block tracking-tight text-[11px]">
        {isDark ? 'بلومبرغ الداكن' : 'ماكنزي الفاتح'}
      </span>
    </button>
  );
};
