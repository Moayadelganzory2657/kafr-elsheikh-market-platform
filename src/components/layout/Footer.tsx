import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#1e3a6e]/60 bg-[#050b1f] py-8 px-4 text-center text-xs text-[#8fa5d4] mt-16 mb-14 md:mb-0">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-emerald-400">منصة كفر الشيخ الذكية</span>
          <span>·</span>
          <span>الإصدار V6.1 المؤسسي الشامل</span>
        </div>
        <div>
          <span className="font-medium text-[#e8eefc]">إعداد: م. مؤيد الجنزوري · مدير المشروع</span>
          <span className="mx-2">·</span>
          <span>نوفمبر 2026</span>
        </div>
        <div className="text-[11px] text-[#9fb2d8]">
          بيانات موثقة ومعتمدة لدراسة السوق والاستثمار · جميع الحقوق محفوظة
        </div>
      </div>
    </footer>
  );
};
