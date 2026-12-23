import { useCallback, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks'
import { cn } from '@/utils/cn'
import Icon from './Icon'
import styles from './PhotoGallery.module.css'

const DEFAULT_INTERVAL = 4000 // ms each photo stays on screen

/**
 * Small photo slideshow that sits inside a card. Crossfades to the next photo on its own,
 * pauses on hover or focus (and never autoplays for visitors who prefer reduced motion),
 * shows tiny dots, and opens a full-size lightbox built on the native <dialog>.
 *
 * photos: [{ src, width, height, alt, focus }]   interval: ms per photo (optional)
 */
export default function PhotoGallery({ photos, label, interval = DEFAULT_INTERVAL }) {
  const count = photos.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [open, setOpen] = useState(false)
  const reduced = usePrefersReducedMotion()
  const dialogRef = useRef(null)

  const go = useCallback((i) => setIndex((i + count) % count), [count])
  const playing = !reduced && !paused && !open && count > 1

  // Advance on a timer. `index` is a dependency so picking a photo by hand restarts the clock.
  useEffect(() => {
    if (!playing) return undefined
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), interval)
    return () => clearTimeout(id)
  }, [playing, index, count, interval])

  // Open / close the native dialog and lock page scroll while it is visible.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    document.documentElement.classList.toggle('modal-open', open)
    return () => document.documentElement.classList.remove('modal-open')
  }, [open])

  const onLightboxKey = (e) => {
    if (e.key === 'ArrowRight') go(index + 1)
    if (e.key === 'ArrowLeft') go(index - 1)
  }

  const current = photos[index]

  return (
    <div
      className={styles.gallery}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.frame}>
        <button
          type="button"
          className={styles.stage}
          onClick={() => setOpen(true)}
          aria-label={`Open photo ${index + 1} of ${count} full size`}
        >
          {photos.map((photo, i) => (
            <img
              key={photo.src}
              className={cn(styles.slide, i === index && styles.active)}
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={i === index ? photo.alt : ''}
              style={{ objectPosition: photo.focus }}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          ))}
          <span className={styles.zoom} aria-hidden="true">
            <Icon name="external" size={14} />
          </span>
        </button>

        {count > 1 && (
          <div className={styles.dots}>
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                className={cn(styles.dot, i === index && styles.dotOn)}
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1} of ${count}`}
                aria-current={i === index ? 'true' : undefined}
              />
            ))}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={label}
        onClose={() => setOpen(false)}
        onKeyDown={onLightboxKey}
        // A click on the dark backdrop targets the <dialog> itself.
        onClick={(e) => e.target === dialogRef.current && setOpen(false)}
      >
        {open && (
          <div className={styles.lbInner}>
            <img className={styles.lbImg} src={current.src} alt={current.alt} />
            <button
              type="button"
              className={cn(styles.lbBtn, styles.lbClose)}
              onClick={() => setOpen(false)}
              aria-label="Close photo"
            >
              <Icon name="close" size={20} />
            </button>
            {count > 1 && (
              <>
                <button
                  type="button"
                  className={cn(styles.lbBtn, styles.lbPrev)}
                  onClick={() => go(index - 1)}
                  aria-label="Previous photo"
                >
                  <Icon name="arrow" size={20} />
                </button>
                <button
                  type="button"
                  className={cn(styles.lbBtn, styles.lbNext)}
                  onClick={() => go(index + 1)}
                  aria-label="Next photo"
                >
                  <Icon name="arrow" size={20} />
                </button>
              </>
            )}
            <p className={styles.lbCount} aria-live="polite">
              {index + 1} / {count}
            </p>
          </div>
        )}
      </dialog>
    </div>
  )
}
