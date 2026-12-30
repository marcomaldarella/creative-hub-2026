import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Arrow } from '@/components/ui'
import { Thumb } from './Thumb'
import type { Locale } from '@/lib/i18n/config'
import type { Course } from '@/lib/sanity/types'
import { l } from '@/lib/sanity/l'
import { getDictionary } from '@/lib/i18n/dictionaries'
import styles from './CourseCard.module.css'

export type CourseCardProps = {
  course: Course
  locale: Locale
  href: string
  /** indice nella lista: pilota il colore del placeholder e il ritardo reveal */
  index: number
  /** aspect-ratio della cover (default 3:4 verticale) */
  ratio?: string
  /** senza riquadro: foto libera e caption sotto, niente corpo nero
   *  (usata dalla sezione "in evidenza") */
  flat?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * Card corso verticale (cover 3:4 + categoria, titolo, sommario, meta).
 * Ri-asserisce i token scuri del testo: dentro le fasce nere le card
 * restano chiare col proprio testo nero.
 */
export function CourseCard({
  course,
  locale,
  href,
  index,
  ratio = '3 / 4',
  flat = false,
  className,
  style,
}: CourseCardProps) {
  const t = getDictionary(locale)
  const badge = l(course.cardBadge, locale)
  /* col badge (pagine campagna) la data di inizio va in grassetto:
     la riga meta diventa JSX, le voci restano le stesse di sempre */
  const start = l(course.startDate, locale)?.toLowerCase()
  const metaParts = [
    l(course.duration, locale)?.toLowerCase(),
    badge && start ? <strong key="start">{start}</strong> : start,
    l(course.mode, locale)?.toLowerCase(),
  ].filter(Boolean)
  const meta = metaParts.flatMap((part, i) => (i === 0 ? [part] : [' · ', part]))

  return (
    <Link
      href={href}
      className={[styles.course, flat ? styles.courseFlat : '', className]
        .filter(Boolean)
        .join(' ')}
      style={style}
    >
      <Thumb image={course.coverImage} index={index} ratio={ratio} />
      <div className={styles.courseBody}>
        <span className={`mono ${styles.courseKicker}`}>
          {/* la categoria si legge com'è scritta in Sanity: iniziale
              maiuscola, non più schiacciata in minuscolo */}
          {l(course.category?.title, locale)}
        </span>
        {badge && <span className={styles.courseBadge}>{badge}</span>}
        <h3 className={styles.courseTitle}>{l(course.title, locale)}</h3>
        <p className={styles.courseSummary}>{l(course.summary, locale)}</p>
        {meta.length > 0 && <span className={`mono ${styles.courseMeta}`}>{meta}</span>}
        {/* il tasto di sempre, con la freccia disegnata: chiude la card
            e sta in basso anche quando i testi sono più corti */}
        <span className={styles.courseGo}>
          {t.academy.cardCta}
          <Arrow dir="e" size={13} />
        </span>
      </div>
    </Link>
  )
}
