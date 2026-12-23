import { BASE, DEPARTMENTS, SHOCK_MAX, SHOCK_MIN } from '@/data/fpa/techvault'

/**
 * Mechanical cost-shock, exactly as the Power BI model defines it: COGS and OPEX move by the same
 * percentage, revenue and net other stay fixed.
 */
export function scenario(shockPct, base = BASE) {
  const k = shockPct / 100
  const cogs = base.cogs * (1 + k)
  const opex = base.opex * (1 + k)
  const grossProfit = base.revenue - cogs
  const operatingIncome = grossProfit - opex
  const netIncome = operatingIncome + base.netOther
  return {
    shock: shockPct,
    revenue: base.revenue,
    cogs,
    grossProfit,
    opex,
    operatingIncome,
    netOther: base.netOther,
    netIncome,
    netMargin: (netIncome / base.revenue) * 100,
    cogsImpact: -(cogs - base.cogs),
    opexImpact: -(opex - base.opex),
  }
}

export const baseline = scenario(0)

/** Net income at every whole-percent shock, for the sensitivity curve. */
export const sensitivityCurve = Array.from({ length: SHOCK_MAX - SHOCK_MIN + 1 }, (_, i) => {
  const shock = SHOCK_MIN + i
  return { shock, netIncome: scenario(shock).netIncome }
})

/** Net-income change vs baseline, plus the margin change in percentage points. */
export function impact(shockPct) {
  const s = scenario(shockPct)
  return {
    ...s,
    profitImpact: s.netIncome - baseline.netIncome,
    marginImpactPp: s.netMargin - baseline.netMargin,
  }
}

/** Effect of the shock on one department's costs: positive = saving (favorable), negative = extra cost. */
export const departmentEffect = (cost, shockPct) => -(shockPct / 100) * cost

export const totalCostBase = DEPARTMENTS.reduce((sum, d) => sum + d.cost, 0)
