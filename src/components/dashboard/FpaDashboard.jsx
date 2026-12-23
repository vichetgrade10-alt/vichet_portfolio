import { useCallback, useState } from 'react'
import { DEPARTMENTS, REPO_URL } from '@/data/fpa/techvault'
import { cn } from '@/utils/cn'
import FpaOverviewTab from './FpaOverviewTab'
import FpaStressTab from './FpaStressTab'
import rail from './FilterRail.module.css'
import styles from './EvDashboard.module.css'

const TABS = [
  { id: 'overview', label: 'P&L overview' },
  { id: 'stress', label: 'Stress test' },
]

/** Interactive recreation of the "TechVault FP&A" Power BI report: 2 pages, a department slicer and a cost-shock slider. */
export default function FpaDashboard() {
  const [tab, setTab] = useState('overview')
  const [shock, setShock] = useState(10)
  const [selected, setSelected] = useState([])

  const toggle = useCallback(
    (name) => setSelected((s) => (s.includes(name) ? s.filter((v) => v !== name) : [...s, name])),
    [],
  )
  const clear = useCallback(() => setSelected([]), [])

  return (
    <div className={styles.dashboard}>
      <aside className={rail.rail} aria-label="Dashboard filters">
        <fieldset className={rail.group}>
          <legend className={rail.legend}>Department</legend>
          <div className={rail.chips}>
            {DEPARTMENTS.map(({ name }) => {
              const on = selected.includes(name)
              return (
                <button
                  key={name}
                  type="button"
                  className={cn(rail.chip, on && rail.on)}
                  aria-pressed={on}
                  onClick={() => toggle(name)}
                >
                  {name}
                </button>
              )
            })}
          </div>
        </fieldset>
        <div className={rail.footer}>
          <span className={rail.count} aria-live="polite">
            {selected.length || DEPARTMENTS.length} of {DEPARTMENTS.length} departments
          </span>
          <button type="button" className={rail.clear} onClick={clear} disabled={selected.length === 0}>
            Clear filters
          </button>
          <span className={rail.count}>KPIs and the P&amp;L are company-wide FY2025. The filter applies to the department charts.</span>
        </div>
      </aside>

      <div className={styles.main}>
        <div className={styles.tabs} role="tablist" aria-label="Dashboard pages">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`fpa-tab-${id}`}
              aria-selected={tab === id}
              aria-controls="fpa-panel"
              className={cn(styles.tab, tab === id && styles.active)}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
          <span className={styles.source}>
            Source: TechVault Inc. · built in Power BI · FY2025 ·{' '}
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
              View on GitHub ↗
            </a>
          </span>
        </div>

        <div id="fpa-panel" role="tabpanel" aria-labelledby={`fpa-tab-${tab}`} className={styles.panel}>
          {tab === 'overview' ? (
            <FpaOverviewTab selected={selected} />
          ) : (
            <FpaStressTab shock={shock} onShock={setShock} selected={selected} />
          )}
        </div>
      </div>
    </div>
  )
}
