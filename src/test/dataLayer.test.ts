import { describe, it, expect } from 'vitest';
import { businessesList, markazInfoList, sectorsSummaryList, activitiesCatalogList } from '../data/platformData';
import { investmentOpportunitiesList } from '../data/opportunitiesData';
import { centerBenchmarksList } from '../data/centersData';

describe('Comprehensive Data Layer & Institutional Census Verification', () => {
  it('loads exactly 3,661 documented businesses', () => {
    expect(businessesList.length).toBe(3661);
    const sample = businessesList[0];
    expect(sample.id).toBeDefined();
    expect(sample.name).toBeDefined();
    expect(sample.markaz).toBeDefined();
  });

  it('covers all 14 administrative centers in markaz_info', () => {
    expect(markazInfoList.length).toBe(14);
    const names = markazInfoList.map(m => m.name);
    expect(names).toContain('قسم أول كفر الشيخ');
    expect(names).toContain('دسوق');
    expect(names).toContain('بيلا');
    expect(names).toContain('البرلس');
    expect(names).toContain('سيدي سالم');
    expect(names).toContain('مطوبس');
    expect(names).toContain('فوه');
  });

  it('contains all 20 economic sectors with statistics', () => {
    expect(sectorsSummaryList.length).toBe(20);
    const totalCount = sectorsSummaryList.reduce((acc, s) => acc + s.count, 0);
    expect(totalCount).toBe(3661);
  });

  it('provides 32 detailed activity catalog entries', () => {
    expect(activitiesCatalogList.length).toBe(32);
    activitiesCatalogList.forEach(act => {
      expect(act.id).toBeDefined();
      expect(act.name).toBeDefined();
      expect(act.sector).toBeDefined();
      expect(act.opportunity_score).toBeGreaterThan(0);
    });
  });

  it('provides exactly 248 investment opportunities with 86 high yield matching visual specs', () => {
    expect(investmentOpportunitiesList.length).toBe(248);
    const highYield = investmentOpportunitiesList.filter(o => o.feasibility === 'عالية');
    expect(highYield.length).toBe(86);
  });

  it('contains benchmark profiles for centers matching KFS-compare.html', () => {
    expect(centerBenchmarksList.length).toBeGreaterThanOrEqual(5);
    const kfs = centerBenchmarksList.find(c => c.name === 'كفر الشيخ');
    expect(kfs).toBeDefined();
    expect(kfs?.facilitiesCount).toBe(2340);
    expect(kfs?.occupancyRate).toBe(78);
    expect(kfs?.avgRoi).toBe(18.5);

    const desouk = centerBenchmarksList.find(c => c.name === 'دسوق');
    expect(desouk).toBeDefined();
    expect(desouk?.facilitiesCount).toBe(1620);
    expect(desouk?.occupancyRate).toBe(72);
    expect(desouk?.avgRoi).toBe(16.9);
  });
});
