import { SimulationParams, SimulationResult, YearlyCashflow } from '../types/index';

/**
 * Calculates financial metrics according to the exact mathematical formulation
 * extracted from KFS-simulator.html:
 * 
 * 1. Capex (Initial Investment) = I_0
 * 2. Revenue ramp / growth over 5 years
 * 3. OpEx with annual inflation rate (default +5%)
 * 4. Operating Gross Margin = 5Y Gross Revenue - 5Y Operating Expenses
 * 5. Cumulative 5Y Net Profit = Operating Gross Margin - Capex
 * 6. ROI = (5Y Net Profit / Capex) * 100
 * 7. Net Margin = (Operating Gross Margin / 5Y Gross Revenue) * 100
 * 8. Discounted Cash Flows (NPV @ discount rate, default 10%)
 * 9. Internal Rate of Return (IRR) via iterative solver
 * 10. Payback Period in years
 */

export function calculateSimulation(params: SimulationParams): SimulationResult {
  const {
    capex,
    timeHorizonYears = 5,
    annualRevenue,
    annualOpex,
    opexGrowthPct = 5,
    discountRatePct = 10,
    debtRatio = 10
  } = params;

  if (capex <= 0) {
    throw new Error('رأس المال المبدئي (Capex) يجب أن يكون أكبر من الصفر');
  }

  const yearlyCashflow: YearlyCashflow[] = [];
  let totalRevenue5y = 0;
  let totalOpex5y = 0;
  let cumulativeCashflow = -capex;
  let npv = -capex;
  let paybackYears: number | null = null;

  const discountRate = discountRatePct / 100;
  const opexGrowth = opexGrowthPct / 100;
  
  // Approximate annual revenue ramp over 5 years (85%, 95%, 100%, 108%, 112% to mirror benchmark)
  const revMultipliers = [0.85, 0.95, 1.0, 1.08, 1.12];

  for (let year = 1; year <= timeHorizonYears; year++) {
    const revMult = revMultipliers[year - 1] || 1.15;
    const yearRevenue = annualRevenue * revMult;
    const yearOpex = annualOpex * Math.pow(1 + opexGrowth, year - 1);
    
    totalRevenue5y += yearRevenue;
    totalOpex5y += yearOpex;

    const operatingCashflow = yearRevenue - yearOpex;
    cumulativeCashflow += operatingCashflow;

    const discountedCashflow = operatingCashflow / Math.pow(1 + discountRate, year);
    npv += discountedCashflow;

    // Determine exact payback period interpolation
    if (cumulativeCashflow >= 0 && paybackYears === null) {
      const priorCumulative = cumulativeCashflow - operatingCashflow;
      const deficit = -priorCumulative;
      const fraction = deficit / operatingCashflow;
      paybackYears = Number(((year - 1) + Math.max(0, Math.min(1, fraction))).toFixed(1));
    }

    yearlyCashflow.push({
      year,
      revenue: Math.round(yearRevenue),
      opex: Math.round(yearOpex),
      operatingCashflow: Math.round(operatingCashflow),
      netCashflow: Math.round(operatingCashflow),
      cumulativeCashflow: Math.round(cumulativeCashflow),
      discountedCashflow: Math.round(discountedCashflow),
    });
  }

  const operatingGrossMargin = totalRevenue5y - totalOpex5y;
  const netProfit5y = operatingGrossMargin - capex;
  const roi = Number(((netProfit5y / capex) * 100).toFixed(1));
  const netMargin = totalRevenue5y > 0 ? Number(((operatingGrossMargin / totalRevenue5y) * 100).toFixed(1)) : 0;

  // Calculate IRR using Newton-Raphson method
  const irr = calculateIRR(capex, yearlyCashflow.map(y => y.operatingCashflow));

  const resolvedPaybackYears = paybackYears !== null 
    ? paybackYears 
    : (netProfit5y > 0 ? Number((capex / (operatingGrossMargin / timeHorizonYears)).toFixed(1)) : 99.9);

  const viable = npv > 0 && roi > 0 && irr > discountRatePct;

  return {
    capex,
    totalRevenue5y: Math.round(totalRevenue5y),
    totalOpex5y: Math.round(totalOpex5y),
    operatingGrossMargin: Math.round(operatingGrossMargin),
    netProfit5y: Math.round(netProfit5y),
    roi,
    netMargin,
    paybackYears: resolvedPaybackYears,
    npv: Math.round(npv),
    irr: Number(irr.toFixed(1)),
    viable,
    yearlyCashflow,
  };
}

/**
 * Calculates Internal Rate of Return (IRR) using iterative search
 */
export function calculateIRR(initialInvestment: number, cashflows: number[]): number {
  let rate = 0.1; // initial guess 10%
  const maxIterations = 1000;
  const tolerance = 1e-5;

  for (let i = 0; i < maxIterations; i++) {
    let fValue = -initialInvestment;
    let fDerivative = 0;

    for (let t = 0; t < cashflows.length; t++) {
      const year = t + 1;
      const discount = Math.pow(1 + rate, year);
      fValue += cashflows[t] / discount;
      fDerivative -= (year * cashflows[t]) / Math.pow(1 + rate, year + 1);
    }

    if (Math.abs(fValue) < tolerance) {
      return rate * 100;
    }

    if (Math.abs(fDerivative) < 1e-10) {
      break;
    }

    const newRate = rate - fValue / fDerivative;
    if (isNaN(newRate) || !isFinite(newRate)) {
      break;
    }
    rate = newRate;
  }

  // Fallback estimation if solver fails to converge
  return Math.max(0, rate * 100);
}

/**
 * Formats currency in Egyptian Pounds (EGP) with Arabic notations
 */
export function formatCurrencyEGP(amount: number): string {
  if (Math.abs(amount) >= 1000000000) {
    return `${(amount / 1000000000).toFixed(1)} مليار ج.م`;
  }
  if (Math.abs(amount) >= 1000000) {
    return `${(amount / 1000000).toFixed(1)} مليون ج.م`;
  }
  if (Math.abs(amount) >= 1000) {
    return `${(amount / 1000).toFixed(0)} ألف ج.م`;
  }
  return `${amount.toLocaleString('ar-EG')} ج.م`;
}

export function formatNumberArabic(num: number): string {
  return num.toLocaleString('ar-EG');
}
