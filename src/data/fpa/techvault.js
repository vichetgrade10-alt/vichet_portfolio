/**
 * TechVault Inc. - FY2025 figures from the published Power BI report
 * (github.com/vichetgrade10-alt/Financial-Project, "Executive P&L Overview" and
 * "Scenario Analysis & Stress Testing"). USD millions unless noted.
 *
 * Everything below is either copied from the report or derived from it:
 *  - BASE is the unrounded P&L behind the report. It was reconstructed so that EVERY rounded number shown
 *    on both report pages (baseline and +10% stress) reproduces exactly.
 *  - DEPARTMENTS' cost bases come from the "Departmental Cost Exposure" grid (cell = shock x cost base).
 * To use the full transaction data instead, export it from your PostgreSQL / Power BI model and replace
 * these constants (the dashboard only reads this file).
 */

export const REPO_URL = 'https://github.com/vichetgrade10-alt/Financial-Project'

export const BASE = { revenue: 152.821, cogs: 41.782, opex: 60.359, netOther: 0.425 }

/** The report's P&L statement, exactly as published (variance = actual - budget). */
export const PNL_ROWS = [
  { line: 'Revenue', actual: 152.8, budget: 157.7, variance: -4.9, pct: -3.1, kind: 'income' },
  { line: 'COGS', actual: 41.8, budget: 37.9, variance: 3.9, pct: 10.3, kind: 'cost' },
  { line: 'Gross Profit', actual: 111.0, budget: 119.8, variance: -8.8, pct: -7.3, kind: 'income', total: true },
  { line: 'OPEX', actual: 60.4, budget: 59.1, variance: 1.3, pct: 2.2, kind: 'cost' },
  { line: 'Operating Income', actual: 50.7, budget: 60.8, variance: -10.1, pct: -16.6, kind: 'income', total: true },
  { line: 'Net Other', actual: 0.4, budget: null, variance: 0.4, pct: null, kind: 'income' },
  { line: 'Net Income', actual: 51.1, budget: 60.8, variance: -9.6, pct: -15.9, kind: 'income', total: true },
]

export const NET_INCOME_VARIANCE_PCT = -15.9

/** Budget net income -> actual net income, by driver. */
export const NI_BRIDGE = [
  { label: 'Budget net income', value: 60.8, total: true },
  { label: 'Revenue impact', value: -4.9 },
  { label: 'COGS impact', value: -3.9 },
  { label: 'OPEX impact', value: -1.3 },
  { label: 'Other impact', value: 0.4 },
  { label: 'Actual net income', value: 51.1, total: true },
]

/** Departments over budget, actual - budget in USD millions (as ranked in the report). */
export const DEPT_OVERRUN = [
  { name: 'Research & Development', value: 4.57 },
  { name: 'Executive', value: 0.19 },
  { name: 'Customer Success', value: 0.19 },
  { name: 'Operations', value: 0.13 },
  { name: 'Finance', value: 0.12 },
  { name: 'Human Resources', value: 0.1 },
  { name: 'IT & Infrastructure', value: 0.09 },
  { name: 'Legal & Compliance', value: 0.08 },
  { name: 'Product Management', value: 0.05 },
  { name: 'Sales', value: 0.04 },
]

/** Top accounts by variance, USD thousands (as listed in the report). */
export const ACCOUNTS = [
  { name: 'Cloud Hosting Costs', actual: 24426.1, budget: 22049.9, variance: 2376.3, pct: 10.8 },
  { name: 'Mid-Market Subscription Re…', actual: 44759.4, budget: 44036.0, variance: 723.5, pct: 1.6 },
  { name: 'Service Delivery Costs', actual: 7814.4, budget: 7110.1, variance: 704.3, pct: 9.9 },
  { name: 'Engineering Salaries', actual: 13298.6, budget: 12744.4, variance: 554.2, pct: 4.3 },
  { name: 'Third-Party Services', actual: 5257.6, budget: 4745.5, variance: 512.1, pct: 10.8 },
  { name: 'Sales Salaries', actual: 7624.0, budget: 7285.5, variance: 338.5, pct: 4.6 },
  { name: 'Payment Processing Fees', actual: 4292.4, budget: 3989.3, variance: 303.0, pct: 7.6 },
]

/** FY2025 margins by quarter (the report's x-axis lists Q4 before Q3; sorted here in calendar order). */
export const QUARTERLY_MARGINS = [
  { quarter: 'Q1', gross: 72.8, operating: 29.6 },
  { quarter: 'Q2', gross: 72.8, operating: 32.0 },
  { quarter: 'Q3', gross: 72.4, operating: 33.0 },
  { quarter: 'Q4', gross: 72.6, operating: 37.0 },
]

/** Whole-period story from the project README (2023-2025). */
export const YEARLY = [
  { year: '2023', revenue: 44.4, gross: 80.6, operating: 19.0 },
  { year: '2024', revenue: 106.1, gross: 75.4, operating: 32.0 },
  { year: '2025', revenue: 152.8, gross: 72.7, operating: 33.2 },
]

/** Annual COGS + OPEX by department (USD millions) - the base the cost shock is applied to. */
export const DEPARTMENTS = [
  { name: 'Compliance', cost: 0.4225 },
  { name: 'Customer Success', cost: 3.887 },
  { name: 'Executive', cost: 2.4 },
  { name: 'Finance', cost: 2.067 },
  { name: 'Human Resources', cost: 1.4675 },
  { name: 'IT & Infrastructure', cost: 1.312 },
  { name: 'Legal & Compliance', cost: 1.0875 },
  { name: 'Marketing', cost: 12.4545 },
  { name: 'Operations', cost: 21.829 },
  { name: 'Product Management', cost: 1.358 },
  { name: 'Research & Development', cost: 37.1585 },
  { name: 'Sales', cost: 16.667 },
]

export const SHOCK_MIN = -10
export const SHOCK_MAX = 25
export const SHOCK_COLUMNS = [-10, -5, 0, 5, 10, 15, 20, 25]
