export * from './dataTypes';

export interface Business {
  id: string;
  name: string;
  category: string;
  normalizedSector: string;
  city: string;
  markaz: string;
  street: string;
  phone: string;
  sourceUrl: string;
  confidence: 'High' | 'Medium' | 'Low';
  originFiles?: string;
  rating?: number;
  lat?: number;
  lng?: number;
}

export interface MarkazInfo {
  name: string;
  lat: number;
  lng: number;
  population_est: number;
  business_count: number;
  high_conf_count: number;
  saturation_index: number;
  opportunity_score: number;
  top_sectors: { sector: string; count: number }[];
  per_10k_density: number;
  hhi_index: number;
  tam_egp_m: number;
  confidence_breakdown: {
    high: number;
    medium: number;
    low: number;
  };
  data_quality_score: number;
}

export interface SectorSummary {
  sector: string;
  count: number;
  pct: number;
  avg_saturation: number;
  opportunity_score: number;
  coverage_status: string;
  tam_egp_m: number;
  sam_egp_m: number;
  som_egp_m: number;
  hhi_markaz_concentration: number;
  avg_irr_pct: number;
  data_quality_score: number;
}

export interface ActivityCatalogItem {
  id: string;
  name: string;
  sector: string;
  status: string;
  existing_count: number;
  saturation_level: string;
  opportunity_score: number;
  capital_min_egp: number;
  capital_max_egp: number;
  monthly_revenue_est_egp: number;
  profit_margin_pct: number;
  payback_months: number;
  demand_trend: string;
  licenses: string[];
  target_audience: string;
  success_factors: string[];
  risks: string[];
  best_markaz: string[];
  description: string;
  capex_egp: number;
  monthly_opex_egp: number;
  ebitda_margin_pct: number;
  roi_annual_pct: number;
  irr_5yr_pct: number;
  profit_growth_pct: number;
  npv_egp: number;
  break_even_months: number;
  risk_score: number;
  quadrant: string;
  tam_egp_m: number;
  sam_egp_m: number;
  som_egp_m: number;
  scenarios?: any;
  data_provenance?: any;
}

export interface GeocodedPoint {
  name: string;
  cat: string;
  loc: string;
  markaz: string;
  phone: string;
  rating: string;
  reviews: string;
  conf: string;
  lat: number;
  lng: number;
  url: string;
  Normalized_Sector: string;
}

export interface InvestmentOpportunity {
  id: string;
  title: string;
  sector: string;
  markaz: string;
  investmentRange: string;
  capexMin: number;
  capexMax: number;
  expectedRoi: number;
  irr: number;
  paybackYears: number;
  npvM: number;
  feasibility: 'عالية' | 'متوسطة';
  description: string;
  tags: string[];
  targetAudience?: string;
  keyFactors?: string[];
}

export interface SimulationParams {
  activityId?: string;
  sector: string;
  markaz: string;
  landArea: number; // m²
  capex: number; // EGP
  timeHorizonYears: number; // default 5
  debtRatio: number; // % default 10
  annualRevenue: number; // EGP
  annualOpex: number; // EGP
  opexGrowthPct: number; // % default 5
  discountRatePct: number; // % default 10
}

export interface YearlyCashflow {
  year: number;
  revenue: number;
  opex: number;
  operatingCashflow: number;
  netCashflow: number;
  cumulativeCashflow: number;
  discountedCashflow: number;
}

export interface SimulationResult {
  capex: number;
  totalRevenue5y: number;
  totalOpex5y: number;
  operatingGrossMargin: number;
  netProfit5y: number;
  roi: number; // %
  netMargin: number; // %
  paybackYears: number;
  npv: number; // EGP
  irr: number; // %
  viable: boolean;
  yearlyCashflow: YearlyCashflow[];
}

export type PageRoute = 
  | 'cover'
  | 'overview'
  | 'map'
  | 'opportunities'
  | 'compare'
  | 'simulator'
  | 'directory'
  | 'mobile';
