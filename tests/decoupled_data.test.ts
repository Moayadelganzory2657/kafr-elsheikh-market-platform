import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { Gazetteer6Tier, SummaryStatsPayload, DirectoryIndexItem } from '../src/types/dataTypes';

describe('Milestone 2 Decoupled Data & Geographic Schema Test Suite', () => {
  const publicDataDir = path.resolve(__dirname, '../public/data');
  const gazetteerPath = path.join(publicDataDir, 'gazetteer_6tier.json');
  const summaryPath = path.join(publicDataDir, 'summary_stats.json');
  const directoryIndexPath = path.join(publicDataDir, 'directory_index.json');
  const markazDir = path.join(publicDataDir, 'markaz');

  it('verifies gazetteer_6tier.json contains full 6-tier hierarchy and sound 14 jurisdictions', () => {
    expect(fs.existsSync(gazetteerPath)).toBe(true);
    const gazetteer: Gazetteer6Tier = JSON.parse(fs.readFileSync(gazetteerPath, 'utf-8'));

    // Bounding Box verification: 30.900 <= lat <= 31.650 and 30.300 <= lng <= 31.450
    expect(gazetteer.bounds.minLat).toBeGreaterThanOrEqual(30.900);
    expect(gazetteer.bounds.maxLat).toBeLessThanOrEqual(31.650);
    expect(gazetteer.bounds.minLng).toBeGreaterThanOrEqual(30.300);
    expect(gazetteer.bounds.maxLng).toBeLessThanOrEqual(31.450);

    // Totals verification
    expect(gazetteer.totals.marakezAndDistricts).toBe(14);
    expect(gazetteer.totals.ruralMarakezCount).toBe(10);
    expect(gazetteer.totals.urbanDistrictsCount).toBe(4);
    expect(gazetteer.totals.citiesCount).toBe(13);
    expect(gazetteer.totals.localUnitsCount).toBeGreaterThanOrEqual(48);
    expect(gazetteer.totals.villagesAndShyakhatCount).toBeGreaterThanOrEqual(254);
    expect(gazetteer.totals.ezbasAndHamletsCount).toBeGreaterThanOrEqual(2150);
    expect(gazetteer.totals.commercialCorridorsCount).toBeGreaterThan(40);

    // Verify distinction between rural marakez and urban districts
    const ruralMarakez = gazetteer.marakez.filter(m => m.type === 'rural_markaz');
    const urbanDistricts = gazetteer.marakez.filter(m => m.type === 'urban_district');

    expect(ruralMarakez.length).toBe(10);
    expect(urbanDistricts.length).toBe(4);

    const ruralNames = ruralMarakez.map(m => m.name);
    expect(ruralNames).toContain('دسوق');
    expect(ruralNames).toContain('سيدي سالم');
    expect(ruralNames).toContain('قلين');
    expect(ruralNames).toContain('بيلا');
    expect(ruralNames).toContain('الحامول');
    expect(ruralNames).toContain('الرياض');
    expect(ruralNames).toContain('فوه');
    expect(ruralNames).toContain('مطوبس');
    expect(ruralNames).toContain('بلطيم');
    expect(ruralNames).toContain('مركز كفر الشيخ');

    const urbanNames = urbanDistricts.map(m => m.name);
    expect(urbanNames).toContain('قسم أول كفر الشيخ');
    expect(urbanNames).toContain('قسم ثان كفر الشيخ');
    expect(urbanNames).toContain('سيدي غازي');
    expect(urbanNames).toContain('برج البرلس');
  });

  it('verifies summary_stats.json macroeconomic KPIs and 20 sectors distribution', () => {
    expect(fs.existsSync(summaryPath)).toBe(true);
    const summary: SummaryStatsPayload = JSON.parse(fs.readFileSync(summaryPath, 'utf-8'));

    expect(summary.kpis.totalBusinesses).toBe(3868);
    expect(summary.kpis.totalMarakez).toBe(14);
    expect(summary.kpis.ruralMarakezCount).toBe(10);
    expect(summary.kpis.urbanDistrictsCount).toBe(4);
    expect(summary.kpis.totalVillages).toBeGreaterThanOrEqual(254);
    expect(summary.kpis.totalEzbas).toBeGreaterThanOrEqual(2150);
    expect(summary.kpis.totalSectors).toBe(20);

    expect(summary.sectorBreakdown.length).toBe(20);
    expect(summary.markazBreakdown.length).toBe(14);
  });

  it('verifies directory_index.json payload compactness and spatial integrity', () => {
    expect(fs.existsSync(directoryIndexPath)).toBe(true);
    const index: DirectoryIndexItem[] = JSON.parse(fs.readFileSync(directoryIndexPath, 'utf-8'));

    expect(index.length).toBe(3868);

    // Verify all items have valid coordinates clamped inside Kafr El-Sheikh bounding box
    index.forEach(item => {
      expect(item.id).toBeTruthy();
      expect(item.name).toBeTruthy();
      expect(item.category).toBeTruthy();
      expect(item.markaz).toBeTruthy();
      expect(item.lat).toBeGreaterThanOrEqual(30.900);
      expect(item.lat).toBeLessThanOrEqual(31.650);
      expect(item.lng).toBeGreaterThanOrEqual(30.300);
      expect(item.lng).toBeLessThanOrEqual(31.450);
      expect(['High', 'Medium', 'Low']).toContain(item.confidence);
    });
  });

  it('verifies all 14 partitioned markaz files exist with multi-proof verification records', () => {
    expect(fs.existsSync(markazDir)).toBe(true);

    const expectedSlugs = [
      'desouk', 'sidi-salem', 'qallin', 'biyala', 'el-hamool',
      'el-riyad', 'foh', 'motobas', 'baltim', 'kfs-markaz',
      'kfs-dept-1', 'kfs-dept-2', 'sidi-ghazi', 'burg-el-burullus'
    ];

    let totalPartitionedEntities = 0;

    expectedSlugs.forEach(slug => {
      const filePath = path.join(markazDir, `${slug}.json`);
      expect(fs.existsSync(filePath)).toBe(true);

      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      expect(data.markazId).toBe(slug);
      expect(data.administrativeType).toBeDefined();
      expect(data.entities.length).toBeGreaterThan(0);
      totalPartitionedEntities += data.entities.length;

      // Sample check multi-proof structure
      const sample = data.entities[0];
      expect(sample.id).toBeTruthy();
      expect(sample.tradeName).toBeTruthy();
      expect(sample.location.coordinates.lat).toBeGreaterThanOrEqual(30.900);
      expect(sample.location.coordinates.lat).toBeLessThanOrEqual(31.650);
      expect(sample.verification.confidenceScore).toBeGreaterThanOrEqual(35);
      expect(sample.verification.proofs.length).toBeGreaterThanOrEqual(1);
    });

    expect(totalPartitionedEntities).toBe(3868);
  });
});
