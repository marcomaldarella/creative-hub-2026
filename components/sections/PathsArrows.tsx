'use client'

import { Arrow } from '@/components/ui'
import { PATHS_STEP } from './PathsSlider'
import styles from './PathsArrows.module.css'

/**
 * Frecce della testata "scegli il tuo percorso" (rev Marco 04/12).
 * Stesso disco della barra "vedi tutti i corsi": cerchio in filo
 * d'accento che si riempie in hover.
 *
 * Comandano il nastro per evento sul nodo del PathsSlider: la testata
 * sta nel wrap e il nastro è full-bleed dentro la FluidZone, quindi i
 * due non possono condividere uno stato React senza rivoltare il
 * layout della sezione.
 */
export function PathsArrows({
  prevLabel,
  nextLabel,
}: {
  prevLabel: string
  nextLabel: string
}) {
  const step = (dir: 'prev' | 'next') => {
    document
      .querySelector('[data-paths-slider]')
      ?.dispatchEvent(
        new CustomEvent(PATHS_STEP, { detail: { dir }, bubbles: false })
      )
  }

  return (
    <div className={styles.arrows}>
      <button
        type="button"
        className={styles.disc}
        aria-label={prevLabel}
        onClick={() => step('prev')}
      >
        <Arrow dir="w" size={20} />
      </button>
      <button
        type="button"
        className={styles.disc}
        aria-label={nextLabel}
        onClick={() => step('next')}
      >
        <Arrow dir="e" size={20} />
      </button>
    </div>
  )
}
