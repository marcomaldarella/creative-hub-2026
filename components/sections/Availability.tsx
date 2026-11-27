'use client'

import { useCallback, useRef, useState } from 'react'
import { SectionHeader } from '@/components/ui'
import styles from './Availability.module.css'

export type AvailabilityLabels = {
  kicker: string
  title: string
  lede: string
  today: string
  tomorrow: string
  closed: string
  free: string
  busy: string
  allFree: string
  noFree: string
  loading: string
  error: string
  note: string
}

type Interval = { from: string; to: string }

type RoomDay = {
  key: string
  label: string
  busy: Interval[]
  free: Interval[]
  freeMinutes: number
}

export type DayData = {
  date: string
  open: string
  close: string
  closed: boolean
  rooms: RoomDay[]
}

const toMin = (hm: string) => Number(hm.slice(0, 2)) * 60 + Number(hm.slice(3, 5))

/* quante fasce libere si scrivono per riga prima di riassumere */
const MAX_RANGES = 3

/**
 * Disponibilità vera delle sale, letta dal gestionale.
 *
 * Il primo giorno arriva già renderizzato dal server (`initial`), così la
 * pagina è curl-abile e non c'è mai un riquadro vuoto in attesa; cambiando
 * giorno si passa da /api/availability e il risultato resta in cache locale,
 * perché tornare su "oggi" dopo aver guardato giovedì è la cosa più comune.
 *
 * ⚠️ Se il dato non c'è si DICE che non c'è: una sala senza occupazioni
 * disegnate è una sala libera, e una sala finta-libera manda due persone
 * nello stesso studio. Nessun fallback silenzioso.
 */
export function Availability({
  labels,
  group,
  dates,
  initial,
  locale = 'it',
  bare = false,
}: {
  labels: AvailabilityLabels
  /** gruppo di sale: coplaying | studio | sale */
  group: string
  /** giorni scegliibili, 'YYYY-MM-DD', calcolati sul server (fuso di Roma) */
  dates: string[]
  /** disponibilità del primo giorno, già letta sul server. null = gestionale muto */
  initial: DayData | null
  locale?: string
  /** dentro un blocco che ha già il suo h2: solo il titoletto, niente testata */
  bare?: boolean
}) {
  const [date, setDate] = useState(initial?.date ?? dates[0])
  const [data, setData] = useState<DayData | null>(initial)
  const [state, setState] = useState<'idle' | 'loading' | 'error'>(
    initial ? 'idle' : 'error',
  )

  const cache = useRef<Record<string, DayData>>(
    initial ? { [initial.date]: initial } : {},
  )
  const abort = useRef<AbortController | null>(null)

  const pick = useCallback(
    async (d: string) => {
      setDate(d)
      const hit = cache.current[d]
      if (hit) {
        setData(hit)
        setState('idle')
        return
      }
      abort.current?.abort()
      const ac = new AbortController()
      abort.current = ac
      setState('loading')
      try {
        const res = await fetch(`/api/availability?group=${group}&date=${d}`, {
          signal: ac.signal,
        })
        if (!res.ok) throw new Error(String(res.status))
        const json = (await res.json()) as DayData
        cache.current[d] = json
        setData(json)
        setState('idle')
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setState('error')
      }
    },
    [group],
  )

  /* etichetta del giorno: deterministica a partire dalla stringa, così non
     dipende dal fuso del browser e l'idratazione non litiga col server */
  const dayLabel = (d: string) => {
    if (d === dates[0]) return labels.today
    if (d === dates[1]) return labels.tomorrow
    return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'it-IT', {
      weekday: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${d}T12:00:00Z`))
  }

  const openMin = data ? toMin(data.open) : 9 * 60
  const closeMin = data ? toMin(data.close) : 21 * 60
  const span = closeMin - openMin

  /* tacche ogni due ore, l'ultima esclusa per non incollarla al bordo */
  const ticks: number[] = []
  for (let h = openMin / 60; h < closeMin / 60; h += 2) ticks.push(h)

  return (
    <section className={styles.sez}>
      {bare ? (
        <span className={`mono ${styles.bareKicker}`}>{labels.kicker}</span>
      ) : (
        <SectionHeader kicker={labels.kicker} title={labels.title} lede={labels.lede} />
      )}

      <div className={styles.days} role="tablist" aria-label={labels.title}>
        {dates.map((d) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={d === date}
            className={[styles.day, d === date ? styles.dayOn : '']
              .filter(Boolean)
              .join(' ')}
            onClick={() => pick(d)}
          >
            {dayLabel(d)}
          </button>
        ))}
      </div>

      {state === 'error' ? (
        <p className={styles.msg}>{labels.error}</p>
      ) : data?.closed ? (
        <p className={styles.msg}>{labels.closed}</p>
      ) : (
        <div
          className={[styles.board, state === 'loading' ? styles.boardWait : '']
            .filter(Boolean)
            .join(' ')}
          aria-busy={state === 'loading'}
        >
          <div className={styles.scale} aria-hidden="true">
            {ticks.map((h) => (
              <span
                key={h}
                className={styles.tick}
                style={{ left: `${(((h * 60) - openMin) / span) * 100}%` }}
              >
                {String(h).padStart(2, '0')}
              </span>
            ))}
          </div>

          {(data?.rooms ?? []).map((room) => {
            const ranges = room.free.map((f) => `${f.from}–${f.to}`)
            const shown = ranges.slice(0, MAX_RANGES).join(', ')
            const rest = ranges.length - MAX_RANGES

            return (
              <div key={room.key} className={styles.row}>
                <span className={styles.room}>{room.label}</span>

                <div className={styles.track}>
                  {room.busy.map((b) => (
                    <span
                      key={`${b.from}-${b.to}`}
                      className={styles.busy}
                      style={{
                        left: `${((toMin(b.from) - openMin) / span) * 100}%`,
                        width: `${((toMin(b.to) - toMin(b.from)) / span) * 100}%`,
                      }}
                      title={`${labels.busy} ${b.from}–${b.to}`}
                    />
                  ))}
                </div>

                <span className={styles.ranges}>
                  {!room.free.length
                    ? labels.noFree
                    : !room.busy.length
                      ? labels.allFree
                      : rest > 0
                        ? `${shown} +${rest}`
                        : shown}
                </span>
              </div>
            )
          })}
        </div>
      )}

      <div className={styles.foot}>
        <span className={styles.legend}>
          <span className={styles.swatchFree} aria-hidden="true" />
          {labels.free}
          <span className={styles.swatchBusy} aria-hidden="true" />
          {labels.busy}
        </span>
        <span className={styles.note}>{labels.note}</span>
      </div>
    </section>
  )
}
