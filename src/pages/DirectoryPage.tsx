import React, { useState, useMemo } from 'react';
import { Card, Badge, Button } from '../components/common/UIComponents';
import { businessesList, markazInfoList, sectorsSummaryList } from '../data/platformData';
import { Business } from '../types/index';
import { 
  Building2, 
  Search, 
  Filter, 
  MapPin, 
  Phone, 
  ExternalLink, 
  CheckCircle, 
  ChevronRight, 
  ChevronLeft,
  X,
  FileSpreadsheet
} from 'lucide-react';

export const DirectoryPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMarkaz, setSelectedMarkaz] = useState('الكل');
  const [selectedSector, setSelectedSector] = useState('الكل');
  const [selectedConfidence, setSelectedConfidence] = useState('الكل');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);

  const itemsPerPage = 20;

  // Extract unique filter lists
  const markazOptions = useMemo(() => {
    const list = Array.from(new Set(businessesList.map(b => b.markaz).filter(Boolean)));
    return ['الكل', ...list];
  }, []);

  const sectorOptions = useMemo(() => {
    const list = Array.from(new Set(businessesList.map(b => b.normalizedSector).filter(Boolean)));
    return ['الكل', ...list];
  }, []);

  // Multi-facet filtered businesses
  const filteredBusinesses = useMemo(() => {
    return businessesList.filter(b => {
      const matchSearch = searchTerm.trim() === '' || 
        b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.street.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.phone.includes(searchTerm);

      const matchMarkaz = selectedMarkaz === 'الكل' || b.markaz === selectedMarkaz;
      const matchSector = selectedSector === 'الكل' || b.normalizedSector === selectedSector;
      const matchConf = selectedConfidence === 'الكل' || b.confidence === selectedConfidence;

      return matchSearch && matchMarkaz && matchSector && matchConf;
    });
  }, [searchTerm, selectedMarkaz, selectedSector, selectedConfidence]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredBusinesses.length / itemsPerPage) || 1;
  const paginatedBusinesses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredBusinesses.slice(start, start + itemsPerPage);
  }, [filteredBusinesses, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#1e3a6e]/50 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Building2 className="w-7 h-7 text-emerald-400" />
            <span>دليل المنشآت والأنشطة الاقتصادية</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#8fa5d4] mt-1">
            قاعدة بيانات شاملة تغطي 3,661 منشأة مسجلة عبر كافة مراكز وقرى محافظة كفر الشيخ
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="purple" size="md">
            {filteredBusinesses.length.toLocaleString('ar-EG')} منشأة مطابقة
          </Badge>
          <Badge variant="emerald" size="md">
            إجمالي 3,661
          </Badge>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <Card className="p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {/* Search Box */}
          <div className="relative md:col-span-1">
            <Search className="w-4 h-4 text-[#8fa5d4] absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ابحث بالاسم أو النشاط أو الشارع..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl pr-9 pl-3 py-2 text-xs sm:text-sm text-white placeholder-[#8fa5d4] focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Markaz Filter */}
          <div>
            <select
              value={selectedMarkaz}
              onChange={(e) => {
                setSelectedMarkaz(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="الكل">كل المراكز (14 مركز)</option>
              {markazOptions.filter(m => m !== 'الكل').map((m, idx) => (
                <option key={idx} value={m}>{m}</option>
              ))}
            </select>
          </div>

          {/* Sector Filter */}
          <div>
            <select
              value={selectedSector}
              onChange={(e) => {
                setSelectedSector(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="الكل">كل القطاعات (20 قطاع)</option>
              {sectorOptions.filter(s => s !== 'الكل').map((s, idx) => (
                <option key={idx} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Confidence Filter */}
          <div>
            <select
              value={selectedConfidence}
              onChange={(e) => {
                setSelectedConfidence(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-[#071029] border border-[#1e3a6e] rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="الكل">درجة التوثيق (الكل)</option>
              <option value="High">توثيق مؤكد (High)</option>
              <option value="Medium">متوسط (Medium)</option>
              <option value="Low">أولي (Low)</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Directory Table matching KFS-directory.html styling */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs sm:text-sm">
            <thead className="bg-[#0c1a40] text-[#8fa5d4] border-b border-[#1e3a6e] font-semibold">
              <tr>
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">المنشأة</th>
                <th className="py-3 px-4">النشاط والقطاع</th>
                <th className="py-3 px-4">المركز والمدينة</th>
                <th className="py-3 px-4">الهاتف / العنوان</th>
                <th className="py-3 px-4 text-center">التوثيق</th>
                <th className="py-3 px-4 text-center">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e3a6e]/40">
              {paginatedBusinesses.map((b, index) => {
                const rowNum = (currentPage - 1) * itemsPerPage + index + 1;
                return (
                  <tr 
                    key={b.id}
                    onClick={() => setSelectedBusiness(b)}
                    className="hover:bg-[#102048]/50 transition-colors cursor-pointer group"
                  >
                    <td className="py-3 px-4 text-[#8fa5d4]">{rowNum}</td>
                    <td className="py-3 px-4 font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {b.name}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col gap-1 items-start">
                        <Badge variant="purple" size="sm">
                          {b.normalizedSector}
                        </Badge>
                        <span className="text-[11px] text-[#8fa5d4] line-clamp-1">{b.category}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#cfd9f3]">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{b.markaz}</span>
                        {b.city && <span className="text-[#8fa5d4]">({b.city})</span>}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#cfd9f3]">
                      <div className="flex flex-col gap-0.5">
                        {b.phone ? (
                          <span className="text-emerald-400 font-mono text-xs">{b.phone}</span>
                        ) : (
                          <span className="text-[#8fa5d4] text-[11px]">غير مسجل</span>
                        )}
                        {b.street && (
                          <span className="text-[#8fa5d4] text-[11px] line-clamp-1">{b.street}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge 
                        variant={b.confidence === 'High' ? 'emerald' : b.confidence === 'Medium' ? 'amber' : 'slate'}
                        size="sm"
                      >
                        {b.confidence === 'High' ? 'موثق' : b.confidence === 'Medium' ? 'متوسط' : 'أولي'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedBusiness(b);
                        }}
                        className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-2"
                      >
                        تفاصيل
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredBusinesses.length === 0 && (
            <div className="py-16 text-center text-[#8fa5d4] space-y-2">
              <Building2 className="w-12 h-12 mx-auto text-slate-600 mb-2" />
              <p className="text-base font-semibold text-white">لا توجد منشآت مطابقة لشروط البحث</p>
              <p className="text-xs">جرب تعديل كلمات البحث أو اختيار مركز أو قطاع مختلف.</p>
            </div>
          )}
        </div>

        {/* Pagination controls */}
        {filteredBusinesses.length > 0 && (
          <div className="p-4 bg-[#0c1a40] border-t border-[#1e3a6e] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8fa5d4]">
            <div>
              عرض {((currentPage - 1) * itemsPerPage) + 1} إلى {Math.min(currentPage * itemsPerPage, filteredBusinesses.length)} من إجمالي {filteredBusinesses.length.toLocaleString('ar-EG')} سجل
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <ChevronRight className="w-4 h-4 ml-1" />
                <span>السابق</span>
              </Button>
              <div className="px-3 py-1 font-bold text-white bg-slate-800 rounded-lg border border-slate-700">
                صفحة {currentPage} من {totalPages}
              </div>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
              >
                <span>التالي</span>
                <ChevronLeft className="w-4 h-4 mr-1" />
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Business Dossier Modal */}
      {selectedBusiness && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#0c1a40] border border-[#1e3a6e] rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative text-right">
            <button
              onClick={() => setSelectedBusiness(null)}
              className="absolute left-4 top-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="emerald" size="sm">ملف المنشأة الرسمي</Badge>
                <Badge variant="purple" size="sm">{selectedBusiness.confidence} Confidence</Badge>
              </div>
              <h3 className="text-xl font-bold text-white mt-1">{selectedBusiness.name}</h3>
              <p className="text-xs text-[#8fa5d4]">{selectedBusiness.category}</p>
            </div>

            <div className="space-y-3 pt-3 border-t border-[#1e3a6e] text-xs">
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-[#8fa5d4]">القطاع الموحد:</span>
                <span className="font-semibold text-white">{selectedBusiness.normalizedSector}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-[#8fa5d4]">المركز الإداري:</span>
                <span className="font-semibold text-white">{selectedBusiness.markaz}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-[#8fa5d4]">المدينة / القرية:</span>
                <span className="font-semibold text-white">{selectedBusiness.city || 'غير محدد'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-[#8fa5d4]">العنوان التفصيلي:</span>
                <span className="font-semibold text-white">{selectedBusiness.street || 'غير متوفر بدقة'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-[#8fa5d4]">رقم الهاتف / الاتصال:</span>
                <span className="font-semibold text-emerald-400 font-mono">{selectedBusiness.phone || 'غير مسجل'}</span>
              </div>
              {selectedBusiness.sourceUrl && (
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-[#8fa5d4]">مصدر التوثيق:</span>
                  <a 
                    href={selectedBusiness.sourceUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-cyan-400 hover:underline flex items-center gap-1 font-medium"
                  >
                    <span>فتح رابط المصدر</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="primary" size="sm" onClick={() => setSelectedBusiness(null)}>
                إغلاق الملف
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
