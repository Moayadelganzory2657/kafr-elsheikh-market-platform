import { describe, it, expect } from 'vitest';
import { calculateSimulation, calculateIRR } from '../utils/financialFormulas';

describe('Financial Feasibility Simulator Engine', () => {
  it('accurately reproduces KFS-simulator.html baseline numbers', () => {
    // Baseline: Capex 8.0M, 5-yr Revenue 32.5M, 5-yr OpEx 19.0M -> Profit 5.5M, ROI ~68.8%
    const annualRevenue = 32500000 / 5; // 6.5M base
    const annualOpex = 19000000 / 5.525; // adjusted for 5% escalation
    
    const res = calculateSimulation({
      sector: 'مركز تجاري متكامل',
      markaz: 'مدينة كفر الشيخ',
      landArea: 1000,
      capex: 8000000,
      timeHorizonYears: 5,
      debtRatio: 10,
      annualRevenue,
      annualOpex,
      opexGrowthPct: 5,
      discountRatePct: 10
    });

    expect(res.capex).toBe(8000000);
    expect(res.roi).toBeGreaterThan(60);
    expect(res.roi).toBeLessThan(75);
    expect(res.paybackYears).toBeGreaterThan(2.5);
    expect(res.paybackYears).toBeLessThan(4.0);
    expect(res.viable).toBe(true);
    expect(res.yearlyCashflow.length).toBe(5);
  });

  it('rejects zero or negative capex', () => {
    expect(() => {
      calculateSimulation({
        sector: 'تجارة',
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
    }).toThrow();
  });

  it('determines unviable projects when OpEx and Capex exceed revenue', () => {
    const res = calculateSimulation({
      sector: 'تجارة خاسرة',
      markaz: 'كفر الشيخ',
      landArea: 100,
      capex: 10000000,
      timeHorizonYears: 5,
      debtRatio: 10,
      annualRevenue: 1000000, // 5M in 5 years vs 10M capex + opex
      annualOpex: 2000000,
      opexGrowthPct: 5,
      discountRatePct: 10
    });

    expect(res.viable).toBe(false);
    expect(res.netProfit5y).toBeLessThan(0);
    expect(res.roi).toBeLessThan(0);
  });
});
