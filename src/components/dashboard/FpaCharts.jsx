import { useEffect, useRef, useState } from 'react'
import { scaleBand, scaleLinear } from 'd3-scale'
import { curveMonotoneX, line } from 'd3-shape'
import { cn } from '@/utils/cn'
import styles from './FpaCharts.module.css'

export const GOOD = '#13a89e'
export const BAD = '#c8102e'
const AXIS = { fill: 'var(--mut)', fontSize: 11 }

/** Width of an element in pixels (updates on resize) - charts are drawn at real size, so text stays crisp. */
function useWidth() {
  const ref = useRef(null)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, width]
}

/** Horizontal ranking bars. `dim` fades the rows that are not part of the current department filter. */
export function BarList({ items, format, max, color = BAD }) {
  const top = max ?? Math.max(...items.map((i) => i.value))
  return (
    <ul className={styles.bars}>
      {items.map((item) => (
        <li key={item.name} className={cn(styles.barRow, item.dim && styles.dim)}>
          <span className={styles.barLabel}>{item.name}</span>
          <span className={styles.barTrack}>
            <span
              className={styles.barFill}
              style={{ width: `${Math.max((item.value / top) * 100, 1.2)}%`, background: color }}
            />
          </span>
          <strong className={styles.barValue}>{format(item.value)}</strong>
        </li>
      ))}
    </ul>
  )
}

/** Start total -> signed steps -> end total. Totals are drawn from zero, steps float on the running total. */
export function Waterfall({ steps, format, signed, height = 250 }) {
  const [ref, width] = useWidth()
  const m = { top: 24, right: 6, bottom: 46, left: 6 }
  let run = 0
  const bars = steps.map((s, i) => {
    const from = s.total ? 0 : run
    const to = s.total ? s.value : run + s.value
    run = s.total ? s.value : run + s.value
    const tone = s.total ? (i === 0 ? GOOD : 'var(--navy)') : s.value < 0 ? BAD : GOOD
    return { ...s, from, to, tone }
  })
  const top = Math.max(...bars.map((b) => Math.max(b.from, b.to))) * 1.12
  const x = scaleBand()
    .domain(bars.map((b) => b.label))
    .range([m.left, Math.max(width - m.right, m.left + 1)])
    .padding(0.28)
  const y = scaleLinear()
    .domain([0, top])
    .range([height - m.bottom, m.top])

  return (
    <div ref={ref} className={styles.chart}>
      {width > 0 && (
        <svg width={width} height={height} role="img" aria-label={steps.map((s) => `${s.label} ${format(s.value)}`).join(', ')}>
          <line x1={m.left} x2={width - m.right} y1={y(0)} y2={y(0)} stroke="var(--line)" />
          {bars.map((b, i) => {
            const next = bars[i + 1]
            const bx = x(b.label)
            const y0 = Math.min(y(b.from), y(b.to))
            const h = Math.max(Math.abs(y(b.from) - y(b.to)), 2)
            const words = b.label.split(' ')
            const half = Math.ceil(words.length / 2)
            const lines = words.length > 2 ? [words.slice(0, half).join(' '), words.slice(half).join(' ')] : words
            return (
              <g key={b.label}>
                {next && (
                  <line
                    x1={bx + x.bandwidth()}
                    x2={x(next.label)}
                    y1={y(b.to)}
                    y2={y(b.to)}
                    stroke="var(--mut)"
                    strokeDasharray="2 3"
                    opacity="0.6"
                  />
                )}
                <rect x={bx} y={y0} width={x.bandwidth()} height={h} rx="3" fill={b.tone} className={styles.bar}>
                  <title>{`${b.label}: ${format(b.value)}`}</title>
                </rect>
                <text x={bx + x.bandwidth() / 2} y={y0 - 6} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 12, fontWeight: 700 }}>
                  {b.total ? format(b.value) : signed(b.value)}
                </text>
                <text textAnchor="middle" style={AXIS}>
                  {lines.map((l, li) => (
                    <tspan key={l} x={bx + x.bandwidth() / 2} y={height - m.bottom + 16 + li * 13}>
                      {l}
                    </tspan>
                  ))}
                </text>
              </g>
            )
          })}
        </svg>
      )}
    </div>
  )
}

/**
 * Line chart on a numeric x axis.
 *  series  [{ name, color, points: [{ x, y }] }]
 *  xTicks  [{ x, label }]     yTicks [number]
 *  marker  x value to mark with a dashed guide (the selected cost shock)
 *  onPick  (x) => void        makes the chart clickable / draggable
 *  labels  print each point's value above / below the dot
 */
export function LineChart({ series, xTicks, yTicks, yDomain, format, marker, onPick, labels, height = 260, hoverLabel, xPad = 0 }) {
  const [ref, width] = useWidth()
  const [hover, setHover] = useState(null)
  const m = { top: 24, right: 26, bottom: 34, left: 46 }
  const xs = series[0].points.map((p) => p.x)
  const x = scaleLinear()
    .domain([Math.min(...xs) - xPad, Math.max(...xs) + xPad]) // xPad keeps end labels clear of the axis
    .range([m.left, Math.max(width - m.right, m.left + 1)])
  const y = scaleLinear()
    .domain(yDomain)
    .range([height - m.bottom, m.top])
  const path = line()
    .x((p) => x(p.x))
    .y((p) => y(p.y))
    .curve(curveMonotoneX)

  const nearest = (clientX, el) => {
    const px = clientX - el.getBoundingClientRect().left
    return xs.reduce((best, v) => (Math.abs(x(v) - px) < Math.abs(x(best) - px) ? v : best), xs[0])
  }
  const handlers = onPick
    ? {
        onPointerMove: (e) => {
          const v = nearest(e.clientX, e.currentTarget)
          setHover(v)
          if (e.buttons === 1) onPick(v) // dragging scrubs the shock
        },
        onPointerDown: (e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId)
          onPick(nearest(e.clientX, e.currentTarget))
        },
        onPointerLeave: () => setHover(null),
      }
    : {}
  const hovered = hover !== null ? series[0].points.find((p) => p.x === hover) : null

  return (
    <div ref={ref} className={styles.chart}>
      {width > 0 && (
        <svg
          width={width}
          height={height}
          role="img"
          aria-label={series.map((s) => s.name).join(' and ')}
          className={cn(onPick && styles.pickable)}
          {...handlers}
        >
          {yTicks.map((t) => (
            <g key={t}>
              <line x1={m.left} x2={width - m.right} y1={y(t)} y2={y(t)} stroke="var(--line)" opacity="0.8" />
              <text x={m.left - 8} y={y(t) + 4} textAnchor="end" style={AXIS}>
                {format(t)}
              </text>
            </g>
          ))}
          {xTicks.map((t) => (
            <text key={t.x} x={x(t.x)} y={height - m.bottom + 18} textAnchor="middle" style={AXIS}>
              {t.label}
            </text>
          ))}
          {marker !== undefined && (
            <line x1={x(marker)} x2={x(marker)} y1={m.top - 6} y2={height - m.bottom} stroke="var(--red)" strokeDasharray="4 4" />
          )}
          {hover !== null && hover !== marker && (
            <line x1={x(hover)} x2={x(hover)} y1={m.top} y2={height - m.bottom} stroke="var(--mut)" opacity="0.5" />
          )}
          {series.map((s) => (
            <g key={s.name}>
              <path d={path(s.points)} fill="none" stroke={s.color} strokeWidth="2.6" strokeLinecap="round" />
              {(labels || marker !== undefined) &&
                s.points
                  .filter((p) => labels || p.x === marker)
                  .map((p) => (
                    <g key={p.x}>
                      <circle cx={x(p.x)} cy={y(p.y)} r={labels ? 4.5 : 6} fill={s.color} stroke="var(--card-solid)" strokeWidth="2" />
                      {labels && (
                        <text
                          x={x(p.x)}
                          y={y(p.y) + (s.labelBelow ? 20 : -11)}
                          textAnchor="middle"
                          style={{ fill: 'var(--ink)', fontSize: 11, fontWeight: 700 }}
                        >
                          {format(p.y, true)}
                        </text>
                      )}
                    </g>
                  ))}
            </g>
          ))}
          {hovered && hoverLabel && (
            <text x={Math.min(Math.max(x(hovered.x), m.left + 50), width - m.right - 50)} y={14} textAnchor="middle" style={{ fill: 'var(--ink)', fontSize: 12, fontWeight: 700 }}>
              {hoverLabel(hovered)}
            </text>
          )}
        </svg>
      )}
    </div>
  )
}
