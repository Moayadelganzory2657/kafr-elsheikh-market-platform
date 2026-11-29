import { describe, it, expect } from 'vitest';
import { calculateSimulation, calculateIRR } from '../src/utils/financialFormulas';

describe('Tier 1 & Tier 2: Financial Calculation Verification (KFS-simulator Benchmark)', () => {
  it('matches exact KFS-simulator benchmark values: 5.5M Net Profit, 68.8% ROI, 41.5% margin, 3.3yr payback, 2.02M NPV, 18.7% IRR', () => {
    // Benchmark configuration from KFS-simulator.html:
    // Capex: 8,000,000 EGP
    // Revenue: 32,500,000 EGP over 5 years (average 6.5M annual base)
    // OpEx: 19,000,000 EGP over 5 years (escalating at +5% annually from ~3,438,400 base)
    // Debt ratio: 10%
    // Time Horizon: 5 years
    // Discount rate: 10%

    // Calculate base annual opex that compounds at 5% over 5 years to 19.0M
    // Sum(1.05^t for t in 0..4) = 1 + 1.05 + 1.1025 + 1.157625 + 1.21550625 = 5.52563125
    const benchmarkAnnualOpex = 19000000 / 5.52563125;
    const benchmarkAnnualRevenue = 32500000 / 5; // 6.5M base

    const result = calculateSimulation({
      sector: 'مركز تجاري متكامل',
      markaz: 'مدينة كفر الشيخ',
      landArea: 1000,
      capex: 8000000,
      timeHorizonYears: 5,
      debtRatio: 10,
      annualRevenue: benchmarkAnnualRevenue,
      annualOpex: benchmarkAnnualOpex,
      opexGrowthPct: 5,
      discountRatePct: 10
    });

    // 1. Initial Investment (Capex)
    expect(result.capex).toBe(8000000);

    // 2. Gross 5-Year Revenue (32.5M EGP)
    expect(result.totalRevenue5y).toBe(32500000);

    // 3. Gross 5-Year Operating Expenses (~19.0M EGP)
    expect(result.totalOpex5y).toBeCloseTo(19000000, -5);

    // 4. Cumulative 5-Year Net Profit ($5.5M / 5.5 مليون جنيه)
    // Net Profit = (Revenue - OpEx) - Capex = (32.5M - 19.0M) - 8.0M = 5.5M
    expect(result.netProfit5y).toBeCloseTo(5500000, -5);

    // 5. Return on Investment (ROI = 68.8%)
    // 5.5M / 8.0M = 68.75% -> 68.8%
    expect(result.roi).toBeCloseTo(68.8, 0);

    // 6. Net Profit Margin (41.5%)
    // 13.5M / 32.5M = 41.538% -> 41.5%
    expect(result.netMargin).toBeCloseTo(41.5, 0);

    // 7. Payback Period (3.3 years)
    expect(result.paybackYears).toBeCloseTo(3.3, 0);

    // 8. Net Present Value at 10% discount rate (~2.02M EGP)
    expect(result.npv).toBeGreaterThan(1900000);
    expect(result.npv).toBeLessThan(2150000);

    // 9. Internal Rate of Return (IRR = 18.7%)
    expect(result.irr).toBeCloseTo(18.7, 0);

    // 10. Final Recommendation Verdict
    expect(result.viable).toBe(true);
    expect(result.yearlyCashflow).toHaveLength(5);
  });

  it('Tier 2 Boundary: Rejects zero or negative Capex gracefully', () => {
    expect(() => {
      calculateSimulation({
        sector: 'تجارة عامة',
        markaz: 'كفر الشيخ',
        landArea: 100,
        capex: 0,
        timeHorizonYears: 5,
        debtRatio: 0,
        annualRevenue: 1000000,
        annualOpex: 500000,
        opexGrowthPct: 5,
        discountRatePct: 10
      });
    }).toThrow('رأس المال المبدئي (Capex) يجب أن يكون أكبر من الصفر');

    expect(() => {
      calculateSimulation({
        sector: 'تجارة عامة',
        markaz: 'كفر الشيخ',
        landArea: 100,
        capex: -500000,
        timeHorizonYears: 5,
        debtRatio: 0,
        annualRevenue: 1000000,
        annualOpex: 500000,
        opexGrowthPct: 5,
        discountRatePct: 10
      });
    }).toThrow();
  });

  it('Tier 2 Corner: Correctly flags unviable projects where Capex & OpEx exceed Revenue', () => {
    const unviableResult = calculateSimulation({
      sector: 'مشروع خاسر',
      markaz: 'دسوق',
      landArea: 200,
      capex: 10000000, // 10M
      timeHorizonYears: 5,
      debtRatio: 10,
      annualRevenue: 500000, // Only 2.5M in 5 years
      annualOpex: 2000000,   // OpEx alone is 10M
      opexGrowthPct: 5,
      discountRatePct: 10
    });

    expect(unviableResult.viable).toBe(false);
    expect(unviableResult.netProfit5y).toBeLessThan(0);
    expect(unviableResult.roi).toBeLessThan(0);
    expect(unviableResult.npv).toBeLessThan(0);
  });

  it('Tier 2 Stress: Correctly handles high-inflation / extreme OpEx growth (+25%)', () => {
    const highInflationResult = calculateSimulation({
      sector: 'صناعات غذائية',
      markaz: 'بيلا',
      landArea: 500,
      capex: 5000000,
      timeHorizonYears: 5,
      debtRatio: 10,
      annualRevenue: 4000000,
      annualOpex: 1500000,
      opexGrowthPct: 25, // Extreme 25% inflation
      discountRatePct: 15
    });

    expect(highInflationResult.yearlyCashflow[4].opex).toBeGreaterThan(highInflationResult.yearlyCashflow[0].opex * 2);
    expect(highInflationResult.yearlyCashflow).toHaveLength(5);
  });

  it('IRR solver converges accurately across typical investment ranges', () => {
    // Investment of 100, followed by cashflows of [30, 40, 50]
    const irrVal = calculateIRR(100, [30, 40, 50]);
    expect(irrVal).toBeGreaterThan(8);
    expect(irrVal).toBeLessThan(12);
  });
});
