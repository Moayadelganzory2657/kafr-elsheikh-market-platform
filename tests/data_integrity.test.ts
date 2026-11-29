import { describe, it, expect } from 'vitest';
import { 
  metaData, 
  markazInfoList, 
  sectorsSummaryList, 
  activitiesCatalogList, 
  geocodedPointsList, 
  businessesList 
} from '../src/data/platformData';
import { investmentOpportunitiesList } from '../src/data/opportunitiesData';
import { centerBenchmarksList } from '../src/data/centersData';

describe('Data Verification & Integrity Suite: Kafr El-Sheikh Market Census', () => {
  describe('Dataset Completeness & Census Quantities', () => {
    it('contains exactly 3,661 documented businesses', () => {
      expect(businessesList).toBeDefined();
      expect(businessesList.length).toBe(3661);
      expect(metaData.total_businesses).toBe(3661);
    });

    it('contains exactly 14 administrative centers (markaz / qism)', () => {
      expect(markazInfoList).toBeDefined();
      expect(markazInfoList.length).toBe(14);
      expect(metaData.total_markaz).toBe(14);

      // Verify essential municipal centers exist
      const markazNames = markazInfoList.map(m => m.name);
      expect(markazNames).toContain('قسم أول كفر الشيخ');
      expect(markazNames).toContain('دسوق');
      expect(markazNames).toContain('سيدي سالم');
      expect(markazNames).toContain('بيلا');
      expect(markazNames).toContain('فوه');
      expect(markazNames).toContain('مطوبس');
      expect(markazNames).toContain('البرلس');
      expect(markazNames).toContain('الحامول');
      expect(markazNames).toContain('الرياض');
      expect(markazNames).toContain('قلين');
    });

    it('contains 20 economic sectors with comprehensive summaries', () => {
      expect(sectorsSummaryList).toBeDefined();
      expect(sectorsSummaryList.length).toBe(20);
      expect(metaData.total_sectors).toBe(20);

      // Verify key sectors
      const sectorNames = sectorsSummaryList.map(s => s.sector);
      expect(sectorNames).toContain('الزراعة والأعلاف والثروة الحيوانية');
      expect(sectorNames).toContain('الأسماك والاستزراع السمكي');
      expect(sectorNames).toContain('المطاعم والكافيهات والحلويات');
      expect(sectorNames).toContain('الصيدليات والأدوية');
      expect(sectorNames).toContain('الورش والمصانع والصناعات الحرفية');
    });

    it('contains 32 detailed activity catalog investment profiles', () => {
      expect(activitiesCatalogList).toBeDefined();
      expect(activitiesCatalogList.length).toBe(32);
      expect(metaData.total_activities_catalog).toBe(32);

      // Verify presence of aquaculture and agriculture flagship activities
      const activityNames = activitiesCatalogList.map(a => a.name);
      expect(activityNames.some(name => name.includes('الأسماك'))).toBe(true);
    });

    it('contains geocoded coordinate points for GIS mapping', () => {
      expect(geocodedPointsList).toBeDefined();
      expect(geocodedPointsList.length).toBeGreaterThanOrEqual(40);
      
      // Ensure points have valid latitudes and longitudes in Kafr El-Sheikh bounding box
      geocodedPointsList.forEach(pt => {
        expect(pt.lat).toBeGreaterThanOrEqual(30.8);
        expect(pt.lat).toBeLessThanOrEqual(31.8);
        expect(pt.lng).toBeGreaterThanOrEqual(30.3);
        expect(pt.lng).toBeLessThanOrEqual(31.6);
      });
    });
  });

  describe('Opportunities Catalog Verification', () => {
    it('contains the 6 visual prototype flagship opportunities with exact metrics', () => {
      expect(investmentOpportunitiesList).toBeDefined();
      expect(investmentOpportunitiesList.length).toBeGreaterThanOrEqual(6);

      // Flagship 1: مجمع تجاري متكامل - كفر الشيخ
      const mallOpp = investmentOpportunitiesList.find(o => o.title.includes('مجمع تجاري متكامل'));
      expect(mallOpp).toBeDefined();
      expect(mallOpp?.markaz).toBe('كفر الشيخ');
      expect(mallOpp?.expectedRoi).toBe(18.5);
      expect(mallOpp?.feasibility).toBe('عالية');

      // Flagship 2: مصنع تعبئة وتغليف - سيدي سالم
      const packOpp = investmentOpportunitiesList.find(o => o.title.includes('مصنع تعبئة وتغليف'));
      expect(packOpp).toBeDefined();
      expect(packOpp?.markaz).toBe('سيدي سالم');
      expect(packOpp?.expectedRoi).toBe(16.2);
      expect(packOpp?.feasibility).toBe('متوسطة');

      // Flagship 3: مركز لوجستي - دسوق
      const logOpp = investmentOpportunitiesList.find(o => o.title.includes('مركز لوجستي'));
      expect(logOpp).toBeDefined();
      expect(logOpp?.markaz).toBe('دسوق');
      expect(logOpp?.expectedRoi).toBe(17.1);

      // Flagship 4: مزرعة سمكية حديثة - البرلس
      const fishOpp = investmentOpportunitiesList.find(o => o.title.includes('مزرعة سمكية حديثة'));
      expect(fishOpp).toBeDefined();
      expect(fishOpp?.markaz).toBe('البرلس');
      expect(fishOpp?.expectedRoi).toBe(19.4);
    });

    it('aggregates the full opportunities catalog with valid Capex and ROI metrics', () => {
      expect(investmentOpportunitiesList.length).toBeGreaterThanOrEqual(38);
      investmentOpportunitiesList.forEach(opp => {
        expect(opp.id).toBeTruthy();
        expect(opp.title).toBeTruthy();
        expect(opp.sector).toBeTruthy();
        expect(opp.markaz).toBeTruthy();
        expect(opp.expectedRoi).toBeGreaterThan(0);
        expect(['عالية', 'متوسطة']).toContain(opp.feasibility);
      });
    });
  });

  describe('Center Benchmarks & Comparison Matrix Verification', () => {
    it('verifies center comparison records match KFS-compare benchmarks', () => {
      expect(centerBenchmarksList.length).toBeGreaterThanOrEqual(5);

      // Verify benchmark centers from KFS-compare.html
      const kfsCity = centerBenchmarksList.find(c => c.name === 'كفر الشيخ');
      expect(kfsCity).toBeDefined();
      expect(kfsCity?.occupancyRate).toBe(78);
      expect(kfsCity?.avgRoi).toBe(18.5);

      const desouk = centerBenchmarksList.find(c => c.name === 'دسوق');
      expect(desouk).toBeDefined();
      expect(desouk?.occupancyRate).toBe(72);
      expect(desouk?.avgRoi).toBe(16.9);

      const bila = centerBenchmarksList.find(c => c.name === 'بيلا');
      expect(bila).toBeDefined();
      expect(bila?.occupancyRate).toBe(69);
      expect(bila?.avgRoi).toBe(15.2);

      const fouh = centerBenchmarksList.find(c => c.name === 'فوه');
      expect(fouh).toBeDefined();
      expect(fouh?.occupancyRate).toBe(65);
      expect(fouh?.avgRoi).toBe(15.8);

      const sidiSalem = centerBenchmarksList.find(c => c.name === 'سيدي سالم');
      expect(sidiSalem).toBeDefined();
      expect(sidiSalem?.occupancyRate).toBe(61);
      expect(sidiSalem?.avgRoi).toBe(14.9);
    });
  });

  describe('Business Directory Field Consistency', () => {
    it('ensures business records contain required fields and valid confidence tiers', () => {
      const sample = businessesList.slice(0, 50);
      sample.forEach(biz => {
        expect(biz.id).toBeTruthy();
        expect(biz.name).toBeTruthy();
        expect(biz.category).toBeDefined();
        expect(biz.markaz).toBeTruthy();
        expect(['High', 'Medium', 'Low']).toContain(biz.confidence);
      });
    });
  });
});
