'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './UfficioCarousel.module.css'

export type UfficioSlide = { src: string; alt: string }

/**
 * Carosello della landing Ufficio (mockup 02/12): crossfade, didascalia
 * dall'alt, contatore, frecce, swipe e frecce tastiera. Con `auto` parte
 * da solo con la barra di avanzamento in alto e si ferma al passaggio
 * del mouse; con `thumbs` mostra le miniature sotto. Rispetta
 * prefers-reduced-motion (niente autoplay, barra piena).
 */
export function UfficioCarousel({
  slides,
  auto = 0,
  thumbs = false,
  labels,
  aspect = '4 / 3',
  className,
}: {
  slides: UfficioSlide[]
  auto?: number
  thumbs?: boolean
  labels: { prev: string; next: string; thumb: string; label: string }
  aspect?: string
  className?: string
}) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduce, setReduce] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const x0 = useRef<number | null>(null)
  /* la barra riparte da zero a ogni cambio slide: key che cambia */
  const [barKey, setBarKey] = useState(0)

  useEffect(() => {
    setReduce(matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const go = useCallback(
    (n: number) => {
      setI(((n % slides.length) + slides.length) % slides.length)
      setBarKey((k) => k + 1)
    },
    [slides.length],
  )

  useEffect(() => {
    if (!auto || reduce || paused) return
    timer.current = setTimeout(() => go(i + 1), auto)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [auto, reduce, paused, i, go])

  if (slides.length === 0) return null

  return (
    <div className={className}>
      <div
        className={paused ? `${styles.car} ${styles.paused}` : styles.car}
        style={{ aspectRatio: aspect, '--car-dur': `${auto}ms` } as React.CSSProperties}
        role="group"
        aria-roledescription="carosello"
        aria-label={labels.label}
        tabIndex={0}
        onPointerEnter={auto ? () => setPaused(true) : undefined}
        onPointerLeave={auto ? () => setPaused(false) : undefined}
        onPointerDown={(e) => {
          if (!(e.target as HTMLElement).closest('button')) x0.current = e.clientX
        }}
        onPointerUp={(e) => {
          if (x0.current === null) return
          const dx = e.clientX - x0.current
          x0.current = null
          if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1))
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(i + 1)
          if (e.key === 'ArrowLeft') go(i - 1)
        }}
      >
        {auto > 0 && (
          <div className={styles.bar} aria-hidden="true">
            {slides.map((s, k) => (
              <i
                key={k === i ? `${k}-${barKey}` : k}
                className={
                  k < i ? styles.done : k === i && !reduce ? styles.on : k === i ? styles.done : undefined
                }
              />
            ))}
          </div>
        )}
        <div className={styles.slides}>
          {slides.map((s, k) => (
            <figure key={s.src} className={k === i ? `${styles.slide} ${styles.slideOn}` : styles.slide}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} loading={k === 0 ? 'eager' : 'lazy'} />
            </figure>
          ))}
        </div>
        <div className={styles.ui}>
          <p className={styles.cap} aria-live="polite">
            {slides[i].alt}
          </p>
          <span className={styles.count}>
            {String(i + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          <button type="button" className={styles.btn} onClick={() => go(i - 1)} aria-label={labels.prev}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className={styles.btn} onClick={() => go(i + 1)} aria-label={labels.next}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      {thumbs && (
        <div className={styles.thumbs}>
          {slides.map((s, k) => (
            <button
              key={s.src}
              type="button"
              className={k === i ? styles.thumbOn : undefined}
              aria-label={labels.thumb.replace('{n}', String(k + 1))}
              onClick={() => go(k)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
