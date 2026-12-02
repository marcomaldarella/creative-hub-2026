'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './UfficioRail.module.css'

export type RailItem = { src: string; caption: string; tall?: boolean }

/**
 * Carosello orizzontale a scroll-snap della sezione "La struttura"
 * (landing Ufficio): figure con didascalia, frecce che scorrono di una
 * figura, disabilitate ai capi. Lo scroll resta nativo (swipe/trackpad).
 */
export function UfficioRail({
  items,
  labels,
}: {
  items: RailItem[]
  labels: { prev: string; next: string }
}) {
  const rail = useRef<HTMLDivElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const [reduce] = useState(
    () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const upd = () => {
      setAtStart(el.scrollLeft < 4)
      setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 4)
    }
    upd()
    el.addEventListener('scroll', upd, { passive: true })
    const ro = new ResizeObserver(upd)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', upd)
      ro.disconnect()
    }
  }, [])

  const step = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const fig = el.querySelector('figure')
    const w = (fig?.getBoundingClientRect().width ?? 320) + 10
    el.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div>
      <div className={styles.nav}>
        <button type="button" onClick={() => step(-1)} disabled={atStart} aria-label={labels.prev}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" onClick={() => step(1)} disabled={atEnd} aria-label={labels.next}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      <div className={styles.rail} ref={rail}>
        {items.map((it) => (
          <figure key={it.src} className={it.tall ? styles.tall : undefined}>
            <div className={styles.ph}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.src} alt="" loading="lazy" />
            </div>
            <figcaption>{it.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
