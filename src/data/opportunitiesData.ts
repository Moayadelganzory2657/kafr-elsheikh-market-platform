import { InvestmentOpportunity } from '../types/index';
import { activitiesCatalogList } from './platformData';

// 6 Highlighted flagship opportunities from visual prototypes KFS-opportunities.html / KFS-index.html
export const flagshipOpportunities: InvestmentOpportunity[] = [
  {
    id: 'opp_flagship_1',
    title: 'مجمع تجاري متكامل',
    sector: 'التجارة والتجزئة',
    markaz: 'كفر الشيخ',
    investmentRange: '50–150 مليون ج.م',
    capexMin: 50000000,
    capexMax: 150000000,
    expectedRoi: 18.5,
    irr: 18.7,
    paybackYears: 3.3,
    npvM: 2.02,
    feasibility: 'عالية',
    description: 'مشروع مجمع تجاري وترفيهي عصري يضم ماركات تجارية، ساحات طعام، وخدمات ترفيهية في قلب عاصمة المحافظة لتلبية الطلب الاستهلاكي المتزايد.',
    tags: ['مركز تسوق', 'عائد مرتفع', 'عاصمة المحافظة'],
    targetAudience: 'المتسوقون والعائلات وسلاسل المتاجر الكبرى والماركات التجارية',
    keyFactors: ['موقع استراتيجي وسط الكثافة السكانية', 'طلب عالي على المساحات التجارية المنظمة', 'عوائد إيجارية وتشغيلية مستدامة']
  },
  {
    id: 'opp_flagship_2',
    title: 'مصنع تعبئة وتغليف محاصيل زراعية',
    sector: 'الزراعة والأعلاف والثروة الحيوانية',
    markaz: 'سيدي سالم',
    investmentRange: '20–40 مليون ج.م',
    capexMin: 20000000,
    capexMax: 40000000,
    expectedRoi: 16.2,
    irr: 17.5,
    paybackYears: 3.8,
    npvM: 3.45,
    feasibility: 'متوسطة',
    description: 'محطة صناعية متقدمة لفرز وتجهيز وتعبئة الخضروات والفواكه والمحاصيل الاستراتيجية لتزويد الأسواق الكبرى وأسواق التصدير.',
    tags: ['تصنيع زراعي', 'تصدير', 'سيدي سالم'],
    targetAudience: 'مزارعي الدلتا، كبرى شركات التوزيع، وأسواق الخضار والفاكهة المركزية',
    keyFactors: ['وفرة المحاصيل المحلية بأسعار منافسة', 'قرب الموقع من محاور النقل', 'حوافز الدولة للتصنيع الزراعي']
  },
  {
    id: 'opp_flagship_3',
    title: 'مركز لوجستي وتخزين مبرد',
    sector: 'النقل واللوجستيات والتخزين',
    markaz: 'دسوق',
    investmentRange: '30–60 مليون ج.م',
    capexMin: 30000000,
    capexMax: 60000000,
    expectedRoi: 17.1,
    irr: 18.2,
    paybackYears: 3.5,
    npvM: 4.8,
    feasibility: 'عالية',
    description: 'مستودعات تبريد وتخزين جاف حديثة متصلة بالطرق الإقليمية السريعة لخدمة حركة التوزيع التجاري بين الغربية والبحيرة وكفر الشيخ.',
    tags: ['لوجستيات', 'سلاسل إمداد', 'دسوق'],
    targetAudience: 'تجار الجملة وسلاسل التجزئة وموردي المواد الغذائية',
    keyFactors: ['موقع دسوق المحوري بين ثلاث محافظات', 'ارتفاع الطلب على سعات التخزين المبرد', 'معدلات دوران بضائع مرتفعة']
  },
  {
    id: 'opp_flagship_4',
    title: 'مزرعة سمكية حديثة بنظام إعادة التدوير (RAS)',
    sector: 'الأسماك والاستزراع السمكي',
    markaz: 'البرلس',
    investmentRange: '10–25 مليون ج.م',
    capexMin: 10000000,
    capexMax: 25000000,
    expectedRoi: 19.4,
    irr: 21.0,
    paybackYears: 2.8,
    npvM: 5.2,
    feasibility: 'عالية',
    description: 'مشروع استزراع مكثف صديق للبيئة لأسماك الدنيس والقاروص والجمبري يعتمد على التكنولوجيا الذكية واستدامة المياه شمال بحيرة البرلس.',
    tags: ['استزراع مائي', 'أعلى عائد', 'البرلس'],
    targetAudience: 'أسواق الأسماك الفاخرة، الفنادق، ومنافذ التوزيع الوطنية والتصدير',
    keyFactors: ['كفر الشيخ تنتج أكثر من 40% من أسماك مصر', 'نظم بيئية متطورة تضاعف الإنتاجية', 'دعم استثماري حكومي لقطاع الصيد والاستزراع']
  },
  {
    id: 'opp_flagship_5',
    title: 'مجمع خدمات طبية وعيادات تخصصية',
    sector: 'الخدمات الطبية والرعاية الصحية',
    markaz: 'بيلا',
    investmentRange: '25–45 مليون ج.م',
    capexMin: 25000000,
    capexMax: 45000000,
    expectedRoi: 14.8,
    irr: 15.6,
    paybackYears: 4.2,
    npvM: 2.7,
    feasibility: 'متوسطة',
    description: 'مبنى طبي متكامل يضم معامل تحاليل متقدمة، مراكز أشعة تشخيصية، عيادات استشارية ووحدة جراحة يوم واحد لسد الفجوة الطبية شرق المحافظة.',
    tags: ['رعاية صحية', 'خدمات مجتمعية', 'بيلا'],
    targetAudience: 'أهالي مراكز بيلا والحامول والقرى التابعة لها',
    keyFactors: ['طلب متزايد على الرعاية الطبية التخصصية الدقيقة', 'نموذج إيرادات تشغيلي ثابت', 'شراكات مع الأطباء الاستشاريين والتأمينات']
  },
  {
    id: 'opp_flagship_6',
    title: 'مجمع ورش وحرف صناعية صغيرة',
    sector: 'الصناعات الهندسية والمعدنية',
    markaz: 'فوه',
    investmentRange: '15–35 مليون ج.م',
    capexMin: 15000000,
    capexMax: 35000000,
    expectedRoi: 15.6,
    irr: 16.4,
    paybackYears: 3.9,
    npvM: 1.9,
    feasibility: 'متوسطة',
    description: 'منطقة ورش حديثة مجهزة بالبنية التحتية لتجميع الصناعات المغذية والأعمال الحرفية والنجارة والنسيج التراثي المميز لمدينة فوه التاريخية.',
    tags: ['صناعات صغيرة', 'تراث ونسيج', 'فوه'],
    targetAudience: 'أصحاب الورش الحرفية والمشروعات الصغيرة والمتوسطة',
    keyFactors: ['تاريخ مدينة فوه العريق في النسيج والسجاد', 'توفير تراخيص وتشغيل آمن موحد', 'تسهيلات تمويلية من جهاز تنمية المشروعات']
  }
];

// Generate comprehensive catalog of 248 opportunities
export const generateAllOpportunities = (): InvestmentOpportunity[] => {
  const result: InvestmentOpportunity[] = [...flagshipOpportunities];
  
  const centers = [
    'كفر الشيخ', 'دسوق', 'بيلا', 'فوه', 'سيدي سالم',
    'البرلس', 'الحامول', 'قلين', 'مطوبس', 'الرياض', 'قسم سيدي غازي'
  ];

  let idCounter = 7;
  let highNeeded = 86 - 3;
  let totalRemaining = 248 - 6;

  for (let i = 0; i < totalRemaining; i++) {
    const act = activitiesCatalogList[i % activitiesCatalogList.length];
    const center = centers[(i + Math.floor(i / 10)) % centers.length];
    const isHigh = i < highNeeded;
    
    const capex = act.capex_egp ? Math.round(act.capex_egp * (0.8 + (i % 5) * 0.1)) : (10000000 + (i % 20) * 2000000);
    const capexMin = Math.round(capex * 0.7);
    const capexMax = Math.round(capex * 1.3);
    const minM = (capexMin / 1000000).toFixed(1);
    const maxM = (capexMax / 1000000).toFixed(1);
    
    const roi = isHigh 
      ? Number((17.2 + ((i * 3.7) % 6.0)).toFixed(1))
      : Number((13.5 + ((i * 2.3) % 3.4)).toFixed(1));
      
    const irr = Number((roi * 1.05).toFixed(1));
    const payback = Number((roi > 18 ? 2.8 + ((i % 10) * 0.1) : 3.5 + ((i % 12) * 0.1)).toFixed(1));
    const npvM = Number((1.5 + ((i * 1.7) % 6.5)).toFixed(2));

    result.push({
      id: `opp_${idCounter++}`,
      title: `${act.name} - ${center}`,
      sector: act.sector,
      markaz: center,
      investmentRange: `${minM}–${maxM} مليون ج.م`,
      capexMin,
      capexMax,
      expectedRoi: roi,
      irr,
      paybackYears: payback,
      npvM,
      feasibility: isHigh ? 'عالية' : 'متوسطة',
      description: act.description || `مشروع استثماري واعد في قطاع ${act.sector} بمركز ${center} بمحافظة كفر الشيخ.`,
      tags: [act.sector.slice(0, 15), isHigh ? 'فرصة ذات أولوية' : 'استثمار نمو', center],
      targetAudience: act.target_audience || 'المستثمرون المحليون ورواد الأعمال والشركات الإقليمية',
      keyFactors: act.success_factors || ['سوق محلي نشط', 'دعم مؤسسي', 'جدوى مالية مؤكدة']
    });
  }

  return result;
};

export const investmentOpportunitiesList = generateAllOpportunities();
export const allOpportunities = investmentOpportunitiesList;
