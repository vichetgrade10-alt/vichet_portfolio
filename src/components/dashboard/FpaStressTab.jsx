import { DEPARTMENTS, SHOCK_COLUMNS, SHOCK_MAX, SHOCK_MIN } from '@/data/fpa/techvault'
import { baseline, departmentEffect, impact, sensitivityCurve } from '@/utils/fpaAnalytics'
import { fmtM, fmtParen, fmtPct, fmtPp, fmtShock, fmtSignedM } from '@/utils/fpaFormat'
import { cn } from '@/utils/cn'
import { GOOD, BAD, LineChart, Waterfall } from './FpaCharts'
import ChartCard from './ChartCard'
import KpiCard from './KpiCard'
import own from './FpaDashboard.module.css'
import styles from './Tabs.module.css'

const PRESETS = [-10, 0, 10, 25]
const MAX_EFFECT = Math.max(...DEPARTMENTS.map((d) => Math.abs(departmentEffect(d.cost, SHOCK_MAX))))
const CURVE = sensitivityCurve.map((p) => ({ x: p.shock, y: p.netIncome }))
const CURVE_TICKS = [-10, -5, 0, 5, 10, 15, 20, 25].map((x) => ({ x, label: fmtShock(x) }))
const CURVE_Y = [20, 30, 40, 50, 60, 70]

/** Heat colour for one grid cell: green = saving, red = extra cost, stronger = bigger. */
function heat(value) {
  if (Math.abs(value) < 0.005) return undefined
  const strength = Math.min(1, Math.sqrt(Math.abs(value) / MAX_EFFECT))
  const color = value > 0 ? GOOD : BAD
  return `color-mix(in srgb, ${color} ${Math.round(strength * 62)}%, var(--bg-soft))`
}

/** Page 2 of the Power BI report: what happens to profit when COGS and OPEX move together. */
export default function FpaStressTab({ shock, onShock, selected }) {
  const s = impact(shock)
  const rows = DEPARTMENTS.filter((d) => selected.length === 0 || selected.includes(d.name))
  const exposure = rows.reduce((sum, d) => sum + departmentEffect(d.cost, shock), 0)

  const bridge = [
    { label: 'Baseline net income', value: baseline.netIncome, total: true },
    { label: 'COGS shock impact', value: s.cogsImpact },
    { label: 'OPEX shock impact', value: s.opexImpact },
    { label: 'Scenario net income', value: s.netIncome, total: true },
  ]

  const pnl = [
    ['Revenue', baseline.revenue, s.revenue],
    ['COGS', baseline.cogs, s.cogs],
    ['Gross profit', baseline.grossProfit, s.grossProfit, true],
    ['OPEX', baseline.opex, s.opex],
    ['Operating income', baseline.operatingIncome, s.operatingIncome, true],
    ['Net other', baseline.netOther, s.netOther],
    ['Net income', baseline.netIncome, s.netIncome, true],
  ]

  return (
    <div className={styles.grid}>
      <div className={own.control}>
        <div className={own.controlHead}>
          <label htmlFor="fpa-shock">Cost shock</label>
          <strong className={own.shockValue} aria-live="polite">
            {fmtShock(shock)}
          </strong>
        </div>
        <input
          id="fpa-shock"
          className={own.range}
          type="range"
          min={SHOCK_MIN}
          max={SHOCK_MAX}
          step={1}
          value={shock}
          onChange={(e) => onShock(Number(e.target.value))}
          aria-valuetext={`${fmtShock(shock)} on COGS and OPEX`}
        />
        <div className={own.presets}>
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              className={cn(own.preset, p === shock && own.presetOn)}
              aria-pressed={p === shock}
              onClick={() => onShock(p)}
            >
              {fmtShock(p)}
            </button>
          ))}
          <span className={own.controlHint}>Applied to COGS and OPEX · revenue and net other held constant</span>
        </div>
      </div>

      <div className={cn(styles.kpis, own.kpis4, own.kpiFit)}>
        <KpiCard label="Baseline net income" value={baseline.netIncome} format={fmtM} hint="FY2025 actual" />
        <KpiCard label="Scenario net income" value={s.netIncome} format={fmtM} hint={`At ${fmtShock(shock)} costs`} />
        <KpiCard label="Profit impact" value={s.profitImpact} format={(n) => fmtSignedM(n)} hint="Scenario vs baseline" />
        <KpiCard label="Margin impact" value={s.marginImpactPp} format={fmtPp} hint={`Net margin ${fmtPct(s.netMargin)}`} />
      </div>

      <ChartCard
        title="Net income under cost stress"
        subtitle="USD millions · click or drag the line to set the shock"
        span={7}
      >
        <LineChart
          series={[{ name: 'Net income', color: '#3b6fd4', points: CURVE }]}
          xTicks={CURVE_TICKS}
          yTicks={CURVE_Y}
          yDomain={[20, 70]}
          format={(v) => `${v}M`}
          marker={shock}
          onPick={onShock}
          hoverLabel={(p) => `${fmtShock(p.x)} → ${fmtM(p.y)}`}
          height={270}
        />
      </ChartCard>

      <ChartCard title="Scenario net income bridge" subtitle={`USD millions · ${fmtShock(shock)} shock`} span={5}>
        <Waterfall steps={bridge} format={fmtM} signed={fmtSignedM} height={270} />
      </ChartCard>

      <ChartCard title="Scenario P&L" subtitle="USD millions · baseline vs selected shock" span={5}>
        <div className={own.scroll}>
          <table className={own.table}>
            <thead>
              <tr>
                <th>Line</th>
                <th>Baseline</th>
                <th>Scenario</th>
                <th>Change</th>
              </tr>
            </thead>
            <tbody>
              {pnl.map(([line, base, scen, total]) => (
                <tr key={line} className={total ? own.total : undefined}>
                  <th scope="row">{line}</th>
                  <td>{base.toFixed(1)}</td>
                  <td>{scen.toFixed(1)}</td>
                  <td>{fmtParen(scen - base)}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Net margin</th>
                <td>{fmtPct(baseline.netMargin)}</td>
                <td>{fmtPct(s.netMargin)}</td>
                <td>{fmtPp(s.marginImpactPp)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ChartCard>

      <ChartCard title="Scenario assumptions" subtitle="What this does and does not show" span={7}>
        <ul className={own.insights}>
          <li>The shock moves COGS and OPEX by the same percentage. Revenue and net other stay as recorded.</li>
          <li>It is a mechanical sensitivity of profit, not a forecast. Customer behavior, taxes, financing, working capital and cash flow are not modeled.</li>
          <li>
            Each +1% on costs lowers FY2025 net income by about {fmtM(((baseline.cogs + baseline.opex) / 100), 2)}, and
            costs would have to rise roughly{' '}
            {Math.round((baseline.netIncome / (baseline.cogs + baseline.opex)) * 100)}% before profit disappears.
          </li>
        </ul>
      </ChartCard>

      <ChartCard
        title="Departmental cost exposure"
        subtitle={`USD millions · green = saving, red = extra cost · ${
          selected.length ? `${rows.length} selected` : 'all departments'
        } at ${fmtShock(shock)}: ${fmtSignedM(exposure, 2)}`}
        span={12}
      >
        <div className={own.scroll}>
          <table className={cn(own.table, own.matrix)}>
            <thead>
              <tr>
                <th>Department</th>
                <th className={own.selectedCol}>Selected {fmtShock(shock)}</th>
                {SHOCK_COLUMNS.map((c) => (
                  <th key={c} className={c === shock ? own.activeCol : undefined}>
                    <button type="button" onClick={() => onShock(c)} aria-label={`Set cost shock to ${fmtShock(c)}`}>
                      {fmtShock(c)}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.name}>
                  <th scope="row">{d.name}</th>
                  <td className={own.selectedCol} style={{ background: heat(departmentEffect(d.cost, shock)) }}>
                    {fmtParen(departmentEffect(d.cost, shock), 2)}
                  </td>
                  {SHOCK_COLUMNS.map((c) => {
                    const v = departmentEffect(d.cost, c)
                    return (
                      <td key={c} className={c === shock ? own.activeCol : undefined} style={{ background: heat(v) }}>
                        {fmtParen(v, 2)}
                      </td>
                    )
                  })}
                </tr>
              ))}
              <tr className={own.total}>
                <th scope="row">Total</th>
                <td className={own.selectedCol}>{fmtParen(exposure, 2)}</td>
                {SHOCK_COLUMNS.map((c) => (
                  <td key={c} className={c === shock ? own.activeCol : undefined}>
                    {fmtParen(
                      rows.reduce((sum, d) => sum + departmentEffect(d.cost, c), 0),
                      2,
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className={own.note}>
          Department exposure is the change in each department&apos;s cost base, not department-level profit.
        </p>
      </ChartCard>
    </div>
  )
}
