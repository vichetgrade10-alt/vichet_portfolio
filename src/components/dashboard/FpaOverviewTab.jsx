import {
  ACCOUNTS,
  DEPT_OVERRUN,
  NET_INCOME_VARIANCE_PCT,
  NI_BRIDGE,
  PNL_ROWS,
  QUARTERLY_MARGINS,
  YEARLY,
} from '@/data/fpa/techvault'
import { baseline } from '@/utils/fpaAnalytics'
import { cn } from '@/utils/cn'
import { fmtK, fmtM, fmtParen, fmtPct, fmtPctParen, fmtSignedM } from '@/utils/fpaFormat'
import { BarList, GOOD, LineChart, Waterfall } from './FpaCharts'
import ChartCard from './ChartCard'
import KpiCard from './KpiCard'
import own from './FpaDashboard.module.css'
import styles from './Tabs.module.css'

const MARGIN_X = QUARTERLY_MARGINS.map((q, i) => ({ x: i, label: q.quarter }))
const MAX_ACCOUNT_VARIANCE = Math.max(...ACCOUNTS.map((a) => a.variance))

/** Revenue / profit lines are favorable when above budget; cost lines when below. */
const tone = (row) => (row.variance === 0 ? '' : (row.variance > 0) === (row.kind === 'income') ? own.good : own.bad)

function buildInsights() {
  const [, rev, cogs, opex, other] = NI_BRIDGE
  const gap = PNL_ROWS.find((r) => r.line === 'Net Income').variance // as published in the report
  const overrunTotal = DEPT_OVERRUN.reduce((s, d) => s + d.value, 0)
  const topDept = DEPT_OVERRUN[0]
  const topAccount = ACCOUNTS[0]
  const first = YEARLY[0]
  const last = YEARLY[YEARLY.length - 1]
  return [
    `Net income finished ${fmtM(Math.abs(gap))} (${fmtPct(Math.abs(NET_INCOME_VARIANCE_PCT))}) below budget: revenue ${fmtSignedM(rev.value)}, COGS ${fmtSignedM(cogs.value)} and OPEX ${fmtSignedM(opex.value)}, partly offset by ${fmtSignedM(other.value)} of other income.`,
    `${topDept.name} makes up ${Math.round((topDept.value / overrunTotal) * 100)}% of the over-budget spend in the top ten departments (${fmtM(topDept.value, 2)} of ${fmtM(overrunTotal, 2)}), so it is the first place to look.`,
    `${topAccount.name} is the largest account overrun: ${fmtM(topAccount.variance / 1000)} (${fmtPct(topAccount.pct)}) above budget.`,
    `Since ${first.year}, revenue is ${(last.revenue / first.revenue).toFixed(1)}x higher while gross margin slipped ${(first.gross - last.gross).toFixed(1)} points and operating margin rose ${(last.operating - first.operating).toFixed(1)} points.`,
  ]
}
const INSIGHTS = buildInsights()

/** Page 1 of the Power BI report: actual vs budget for FY2025. */
export default function FpaOverviewTab({ selected }) {
  const dept = DEPT_OVERRUN.map((d) => ({ ...d, dim: selected.length > 0 && !selected.includes(d.name) }))
  const gm = (baseline.grossProfit / baseline.revenue) * 100
  const om = (baseline.operatingIncome / baseline.revenue) * 100

  return (
    <div className={styles.grid}>
      <div className={cn(styles.kpis, own.kpiFit, own.kpis5)}>
        <KpiCard label="Total revenue" value={baseline.revenue} format={fmtM} hint="FY2025 actual" />
        <KpiCard label="Gross margin" value={gm} format={(n) => fmtPct(n)} hint="Gross profit / revenue" />
        <KpiCard label="Total OPEX" value={baseline.opex} format={fmtM} hint="Operating expenses" />
        <KpiCard label="Operating margin" value={om} format={(n) => fmtPct(n)} hint="Operating income / revenue" />
        <KpiCard
          label="Net income vs budget"
          value={NET_INCOME_VARIANCE_PCT}
          format={(n) => fmtPct(n)}
          hint="Actual below budget"
        />
      </div>

      <ChartCard title="Budget to actual net income" subtitle="USD millions · what moved profit away from plan" span={6}>
        <Waterfall steps={NI_BRIDGE} format={fmtM} signed={fmtSignedM} />
      </ChartCard>

      <ChartCard
        title="Department expense variance"
        subtitle={selected.length ? 'Over budget, USD millions · your selection highlighted' : 'Over budget, USD millions · top ten departments'}
        span={6}
      >
        <BarList items={dept} format={(v) => fmtM(v, 2)} />
      </ChartCard>

      <ChartCard title="P&L statement" subtitle="USD millions · actual vs budget" span={6}>
        <div className={own.scroll}>
          <table className={own.table}>
            <thead>
              <tr>
                <th>P&amp;L line</th>
                <th>Actual</th>
                <th>Budget</th>
                <th>Variance $</th>
                <th>Variance %</th>
              </tr>
            </thead>
            <tbody>
              {PNL_ROWS.map((r) => (
                <tr key={r.line} className={r.total ? own.total : undefined}>
                  <th scope="row">{r.line}</th>
                  <td>{r.actual.toFixed(1)}</td>
                  <td>{r.budget === null ? '' : r.budget.toFixed(1)}</td>
                  <td className={tone(r)}>{fmtParen(r.variance)}</td>
                  <td className={tone(r)}>{r.pct === null ? '' : fmtPctParen(r.pct)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <ChartCard title="Account variance analysis" subtitle="USD thousands · largest variances" span={6}>
        <div className={own.scroll}>
          <table className={own.table}>
            <thead>
              <tr>
                <th>Account</th>
                <th>Actual</th>
                <th>Budget</th>
                <th>Variance $</th>
                <th>Variance %</th>
              </tr>
            </thead>
            <tbody>
              {ACCOUNTS.map((a) => (
                <tr key={a.name}>
                  <th scope="row">{a.name}</th>
                  <td>{fmtK(a.actual)}</td>
                  <td>{fmtK(a.budget)}</td>
                  <td className={own.dataBar} style={{ '--w': `${(a.variance / MAX_ACCOUNT_VARIANCE) * 100}%` }}>
                    <span>{fmtK(a.variance)}</span>
                  </td>
                  <td>{fmtPct(a.pct)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <ChartCard title="Margin trends" subtitle="FY2025 · gross margin vs operating margin" span={6}>
        <LineChart
          series={[
            { name: 'Gross margin', color: '#3b6fd4', points: QUARTERLY_MARGINS.map((q, i) => ({ x: i, y: q.gross })) },
            {
              name: 'Operating margin',
              color: GOOD,
              labelBelow: true,
              points: QUARTERLY_MARGINS.map((q, i) => ({ x: i, y: q.operating })),
            },
          ]}
          xTicks={MARGIN_X}
          yTicks={[0, 25, 50, 75, 100]}
          yDomain={[0, 100]}
          format={(v, label) => (label ? `${v.toFixed(1)}%` : `${v}%`)}
          xPad={0.4}
          labels
          height={250}
        />
        <ul className={own.legend}>
          <li>
            <i style={{ background: '#3b6fd4' }} />
            Gross margin
          </li>
          <li>
            <i style={{ background: GOOD }} />
            Operating margin
          </li>
        </ul>
      </ChartCard>

      <ChartCard title="Three-year view" subtitle="2023 to 2025 · from the project README" span={6}>
        <div className={own.scroll}>
          <table className={own.table}>
            <thead>
              <tr>
                <th>Year</th>
                <th>Revenue</th>
                <th>Gross margin</th>
                <th>Operating margin</th>
              </tr>
            </thead>
            <tbody>
              {YEARLY.map((y) => (
                <tr key={y.year}>
                  <th scope="row">{y.year}</th>
                  <td>{fmtM(y.revenue)}</td>
                  <td>{fmtPct(y.gross)}</td>
                  <td>{fmtPct(y.operating)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={own.note}>
          <i style={{ background: GOOD }} />
          Operating margin improved while gross margin thinned. Whether operating leverage is offsetting
          rising direct costs is a question for the transaction data.
        </p>
      </ChartCard>

      <ChartCard title="What stands out" subtitle="Where to investigate first · not proof of cause" span={12}>
        <ul className={own.insights}>
          {INSIGHTS.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </ChartCard>
    </div>
  )
}
