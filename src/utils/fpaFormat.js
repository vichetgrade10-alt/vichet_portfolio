const MINUS = '\u2212'
const abs1 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/** 51.1 → "$51.1M", -10.2 → "−$10.2M" */
export const fmtM = (n, digits = 1) => `${n < 0 ? MINUS : ''}$${Math.abs(n).toFixed(digits)}M`

/** 0.4 → "+$0.4M", -4.9 → "−$4.9M" */
export const fmtSignedM = (n, digits = 1) => `${n < 0 ? MINUS : '+'}$${Math.abs(n).toFixed(digits)}M`

/** Accounting style, as in the Power BI tables: -4.9 → "(4.9)", 0 → "–" */
export function fmtParen(n, digits = 1) {
  if (Math.abs(n) < 0.5 * 10 ** -digits) return '\u2013'
  const s = Math.abs(n).toFixed(digits)
  return n < 0 ? `(${s})` : s
}

export const fmtPct = (n, digits = 1) => `${n < 0 ? MINUS : ''}${Math.abs(n).toFixed(digits)}%`
export const fmtPctParen = (n, digits = 1) => (n < 0 ? `(${Math.abs(n).toFixed(digits)}%)` : `${n.toFixed(digits)}%`)
export const fmtShock = (n) => (n > 0 ? `+${n}%` : n < 0 ? `${MINUS}${Math.abs(n)}%` : '0%')
export const fmtPp = (n) => `${n < 0 ? MINUS : '+'}${Math.abs(n).toFixed(1)} pp`
export const fmtK = (n) => abs1.format(n)
