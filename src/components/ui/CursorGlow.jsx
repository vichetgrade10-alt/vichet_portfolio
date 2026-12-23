import { useEffect, useRef } from 'react'
import styles from './CursorGlow.module.css'

/** Soft neutral spotlight that trails the pointer. Fine pointers only; off for reduced motion. */
export default function CursorGlow() {
  const glow = useRef(null)

  useEffect(() => {
    const ok = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!ok || reduced) return undefined

    let x = innerWidth / 2
    let y = innerHeight / 2
    let gx = x
    let gy = y
    let raf = 0
    const move = (e) => {
      x = e.clientX
      y = e.clientY
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const tick = () => {
      gx += (x - gx) * 0.12
      gy += (y - gy) * 0.12
      if (glow.current) glow.current.style.transform = `translate(${gx}px, ${gy}px)`
      raf = Math.abs(x - gx) + Math.abs(y - gy) > 0.5 ? requestAnimationFrame(tick) : 0
    }
    addEventListener('pointermove', move, { passive: true })
    return () => {
      removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div ref={glow} className={styles.glow} />
    </div>
  )
}
