import { useEffect, useRef } from 'react'
import { cn } from '@/utils/cn'
import Icon from './Icon'
import styles from './Button.module.css'

/**
 * Renders an <a> when `href` is given, otherwise a <button>.
 * variant: 'primary' (red) | 'secondary' (navy) | 'ghost' (outline)
 */
export default function Button({
  href,
  variant = 'primary',
  icon,
  external = false,
  pulse = false,
  className,
  children,
  ...rest
}) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const ok = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el || !ok || reduced) return undefined
    const move = (e) => {
      const b = el.getBoundingClientRect()
      const dx = (e.clientX - (b.left + b.width / 2)) * 0.25
      const dy = (e.clientY - (b.top + b.height / 2)) * 0.35
      el.style.translate = `${dx}px ${dy}px`
    }
    const reset = () => {
      el.style.translate = ''
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', reset)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', reset)
    }
  }, [])

  const classes = cn(styles.btn, styles[variant], pulse && styles.pulse, className)
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={16} />}
    </>
  )

  if (href) {
    return (
      <a
        ref={ref}
        className={classes}
        href={href}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        {...rest}
      >
        {content}
      </a>
    )
  }
  return (
    <button ref={ref} className={classes} type="button" {...rest}>
      {content}
    </button>
  )
}
