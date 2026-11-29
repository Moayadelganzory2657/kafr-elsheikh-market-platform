import { markazInfoList } from './platformData';

export interface CenterBenchmark {
  id: string;
  name: string;
  center?: string; // alias for name
  arabicRole: string;
  facilitiesCount: number;
  occupancyRate: number; // percentage e.g. 78%
  avgRoi: number; // percentage e.g. 18.5%
  population: number;
  saturationIndex: number;
  opportunityScore: number;
  lat: number;
  lng: number;
  topSectors: { sector: string; count: number }[];
  marketCapM: number;
  growthRatePct: number;
}

// Exactly matches KFS-compare.html benchmark matrix rows + enriched governorate centers
export const centerBenchmarksList: CenterBenchmark[] = [
  {
    id: 'kfs_city',
    name: 'كفر الشيخ',
    center: 'كفر الشيخ',
    arabicRole: 'عاصمة المحافظة والمركز التجاري والتعليمي الرئيسي',
    facilitiesCount: 2340,
    occupancyRate: 78,
    avgRoi: 18.5,
    population: 215000,
    saturationIndex: 92,
    opportunityScore: 85,
    lat: 31.1107,
    lng: 30.9388,
    topSectors: [
      { sector: 'المطاعم والكافيهات والحلويات', count: 177 },
      { sector: 'الملابس والأزياء والمفروشات', count: 149 },
      { sector: 'الصيدليات والأدوية', count: 88 }
    ],
    marketCapM: 6562.9,
    growthRatePct: 8.2
  },
  {
    id: 'desouk',
    name: 'دسوق',
    center: 'دسوق',
    arabicRole: 'القطب التجاري والصناعات الحرفية وسلاسل الإمداد النيلية',
    facilitiesCount: 1620,
    occupancyRate: 72,
    avgRoi: 16.9,
    population: 185000,
    saturationIndex: 82,
    opportunityScore: 78,
    lat: 31.1308,
    lng: 30.6477,
    topSectors: [
      { sector: 'التجارة والتجزئة', count: 210 },
      { sector: 'الملابس والمنسوجات', count: 130 },
      { sector: 'الصناعات الغذائية', count: 95 }
    ],
    marketCapM: 4850.0,
    growthRatePct: 7.5
  },
  {
    id: 'bila',
    name: 'بيلا',
    center: 'بيلا',
    arabicRole: 'القطاع الزراعي المتقدم والصناعات الغذائية بشرق المحافظة',
    facilitiesCount: 1210,
    occupancyRate: 69,
    avgRoi: 15.2,
    population: 120000,
    saturationIndex: 65,
    opportunityScore: 72,
    lat: 31.1736,
    lng: 31.2186,
    topSectors: [
      { sector: 'الزراعة والأعلاف', count: 180 },
      { sector: 'تجارة السلع الاستهلاكية', count: 110 },
      { sector: 'الخدمات الطبية', count: 65 }
    ],
    marketCapM: 3200.0,
    growthRatePct: 6.8
  },
  {
    id: 'fouh',
    name: 'فوه',
    center: 'فوه',
    arabicRole: 'مدينة التراث الحرفي والنسيج والسياحة التاريخية',
    facilitiesCount: 980,
    occupancyRate: 65,
    avgRoi: 15.8,
    population: 95000,
    saturationIndex: 58,
    opportunityScore: 74,
    lat: 31.2036,
    lng: 30.5489,
    topSectors: [
      { sector: 'الحرف التراثية والسجاد', count: 140 },
      { sector: 'التجارة المتنوعة', count: 90 },
      { sector: 'المطاعم والخدمات', count: 55 }
    ],
    marketCapM: 2450.0,
    growthRatePct: 7.1
  },
  {
    id: 'sidi_salem',
    name: 'سيدي سالم',
    center: 'سيدي سالم',
    arabicRole: 'أكبر المراكز مساحة ومركز التصنيع الزراعي والتعبئة',
    facilitiesCount: 870,
    occupancyRate: 61,
    avgRoi: 14.9,
    population: 140000,
    saturationIndex: 52,
    opportunityScore: 80,
    lat: 31.2747,
    lng: 30.7892,
    topSectors: [
      { sector: 'الإنتاج الحيواني والأعلاف', count: 165 },
      { sector: 'التجارة العامة', count: 85 },
      { sector: 'الخدمات اللوجستية', count: 48 }
    ],
    marketCapM: 2600.0,
    growthRatePct: 6.4
  },
  {
    id: 'burullus',
    name: 'البرلس',
    center: 'البرلس',
    arabicRole: 'عاصمة الاستزراع السمكي والرمال السوداء والموانئ البحرية',
    facilitiesCount: 750,
    occupancyRate: 70,
    avgRoi: 19.4,
    population: 85000,
    saturationIndex: 55,
    opportunityScore: 92,
    lat: 31.5833,
    lng: 31.0833,
    topSectors: [
      { sector: 'الأسماك والاستزراع السمكي', count: 215 },
      { sector: 'الخدمات البحرية والتوريدات', count: 70 },
      { sector: 'التجارة والضيافة', count: 50 }
    ],
    marketCapM: 3100.0,
    growthRatePct: 9.1
  },
  {
    id: 'hamoul',
    name: 'الحامول',
    center: 'الحامول',
    arabicRole: 'معقل استصلاح الأراضي وصناعة السكر والثروة الحيوانية',
    facilitiesCount: 890,
    occupancyRate: 64,
    avgRoi: 15.1,
    population: 115000,
    saturationIndex: 56,
    opportunityScore: 76,
    lat: 31.3125,
    lng: 31.1444,
    topSectors: [
      { sector: 'صناعة السكر وتكريره', count: 95 },
      { sector: 'الإنتاج الزراعي', count: 140 },
      { sector: 'الخدمات الميكانيكية', count: 60 }
    ],
    marketCapM: 2750.0,
    growthRatePct: 6.6
  },
  {
    id: 'qallin',
    name: 'قلين',
    center: 'قلين',
    arabicRole: 'محور الربط التجاري والصناعات الغذائية الوسطى',
    facilitiesCount: 710,
    occupancyRate: 63,
    avgRoi: 14.5,
    population: 90000,
    saturationIndex: 51,
    opportunityScore: 68,
    lat: 31.0417,
    lng: 30.8250,
    topSectors: [
      { sector: 'المواد الغذائية والتجزئة', count: 120 },
      { sector: 'الحرف والورش', count: 65 },
      { sector: 'الصحة والأدوية', count: 45 }
    ],
    marketCapM: 2100.0,
    growthRatePct: 6.2
  },
  {
    id: 'motobas',
    name: 'مطوبس',
    center: 'مطوبس',
    arabicRole: 'منطقة صناعية واعدة واستثمارات طاقة ومصب نهر النيل',
    facilitiesCount: 620,
    occupancyRate: 58,
    avgRoi: 14.2,
    population: 80000,
    saturationIndex: 48,
    opportunityScore: 88,
    lat: 31.2917,
    lng: 30.5222,
    topSectors: [
      { sector: 'الصناعات التحويلية', count: 85 },
      { sector: 'الأسماك والنقل النهري', count: 75 },
      { sector: 'التجارة المتنوعة', count: 55 }
    ],
    marketCapM: 2300.0,
    growthRatePct: 7.9
  }
];

export const centerComparisonList = centerBenchmarksList;
