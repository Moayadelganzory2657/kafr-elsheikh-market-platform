/**
 * Data Contracts & Schemas for Kafr El-Sheikh Market Intelligence Platform
 * Conforming strictly to docs/MASTER_STRATEGIC_PLAN.md (§2.3, §4.2, §5.1)
 */

export type MarkazAdministrativeType = 'rural_markaz' | 'urban_district';

export interface MarkazJurisdictionMeta {
  id: string; // slug e.g. 'desouk'
  name: string; // 'دسوق'
  type: MarkazAdministrativeType;
  officialCapmasCode?: number;
  lat: number;
  lng: number;
  population_est: number;
  localUnitsCount: number;
  villagesCount: number;
  ezbasCount: number;
}

export interface GazetteerStreetCorridor {
  name: string;
  type: 'major_arterial' | 'commercial_hub' | 'rural_collector' | 'local_axis';
  landmark?: string;
}

export interface GazetteerEzbaHamlet {
  name: string;
  canonicalName: string;
  motherVillage: string;
  localUnit: string;
  markazId: string;
  type: 'عزبة' | 'نجع' | 'كفر' | 'تابع';
}

export interface GazetteerVillageShyakha {
  id: string;
  name: string;
  type: 'village' | 'shyakha';
  localUnit: string;
  markaz: string;
  markazId: string;
  lat: number;
  lng: number;
  population?: number;
  commercialStreets?: string[];
  ezbasCount: number;
  ezbas: string[];
}

export interface GazetteerLocalUnit {
  id: string;
  name: string;
  markaz: string;
  markazId: string;
  villagesCount: number;
  villages: string[];
}

export interface Gazetteer6Tier {
  governorate: 'كفر الشيخ';
  governorateCode: 15;
  version: string;
  generatedAt: string;
  bounds: {
    minLat: number;
    maxLat: number;
    minLng: number;
    maxLng: number;
  };
  totals: {
    marakezAndDistricts: number;
    ruralMarakezCount: number;
    urbanDistrictsCount: number;
    citiesCount: number;
    localUnitsCount: number;
    villagesAndShyakhatCount: number;
    ezbasAndHamletsCount: number;
    commercialCorridorsCount: number;
  };
  marakez: {
    id: string;
    name: string;
    type: MarkazAdministrativeType;
    centerCity: string;
    lat: number;
    lng: number;
    population_est: number;
    localUnits: GazetteerLocalUnit[];
    villages: GazetteerVillageShyakha[];
    commercialStreets: GazetteerStreetCorridor[];
  }[];
}

export interface BusinessVerificationProof {
  proofId: string;
  proofType: 
    | 'commercial_registry'
    | 'tax_card'
    | 'gps_field_survey'
    | 'google_places_verified'
    | 'phone_telecom_verified'
    | 'storefront_photo'
    | 'social_media_official'
    | 'cooperative_record';
  proofValue: string;
  proofDocumentUrl?: string;
  verifiedAt: string;
  verifiedBy: string;
}

export interface UltraGranularLocation {
  governorate: 'كفر الشيخ';
  governorateCode: 15;
  markaz: string;
  markazId: string;
  cityOrLocalUnit: string;
  villageOrShyakha: string;
  ezbaOrHamlet?: string;
  streetAddress: string;
  landmark?: string;
  coordinates: {
    lat: number;
    lng: number;
    accuracyMeters: number;
    geohash: string;
    source: 'gps_field' | 'google_api' | 'osm_interpolated';
  };
}

export interface MasterCommercialEntity {
  id: string;
  tradeName: string;
  legalEntityName?: string;
  normalizedSector: string;
  sectorId: string;
  subCategoryArabic: string;
  location: UltraGranularLocation;
  phones: {
    number: string;
    type: 'mobile' | 'whatsapp' | 'landline' | 'hotline';
    isVerified: boolean;
  }[];
  commercialRegistry?: {
    registrationNumber: string;
    officeLocation: string;
    issueDate?: string;
    status: 'Active' | 'UnderRenewal' | 'Expired';
  };
  metrics?: {
    rating?: number;
    reviewCount?: number;
    estimatedFootfallTier?: 'High' | 'Medium' | 'Boutique' | 'Wholesale';
    operatingHours?: string;
  };
  verification: {
    confidenceScore: number;
    confidenceTier: 'Institutional' | 'Platinum' | 'Gold' | 'Verified' | 'Preliminary';
    proofsCount: number;
    proofs: BusinessVerificationProof[];
    lastAuditedDate: string;
  };
}

export interface DirectoryIndexItem {
  id: string;
  name: string;
  category: string;
  markaz: string;
  locality: string;
  phone: string;
  lat: number;
  lng: number;
  confidence: 'High' | 'Medium' | 'Low';
}

export interface SectorMetricSummary {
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

export interface SummaryStatsPayload {
  version: string;
  title: string;
  generatedAt: string;
  kpis: {
    totalBusinesses: number;
    totalMarakez: number;
    ruralMarakezCount: number;
    urbanDistrictsCount: number;
    totalCities: number;
    totalLocalUnits: number;
    totalVillages: number;
    totalEzbas: number;
    totalSectors: number;
    totalTamEgpM: number;
    avgConfidenceScore: number;
    geocodedCoveragePct: number;
  };
  sectorBreakdown: SectorMetricSummary[];
  markazBreakdown: {
    id: string;
    name: string;
    type: MarkazAdministrativeType;
    business_count: number;
    population_est: number;
    tam_egp_m: number;
    saturation_index: number;
    opportunity_score: number;
    lat: number;
    lng: number;
  }[];
}
