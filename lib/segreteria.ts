/**
 * Orari della segreteria e finestra in cui una richiesta NON può essere
 * confermata.
 *
 * Perché esiste questo file. Le sale e la segreteria hanno due calendari
 * diversi e non vanno confusi:
 *
 * - quando una **sala** è libera lo dice il gestionale (lib/scuolasemplice.ts);
 * - quando una **richiesta** può essere confermata e incassata lo dice questo
 *   file, perché serve una persona in segreteria che la guardi.
 *
 * Una sala libera venerdì alle 20 resta libera: è la conferma che non arriva,
 * non la disponibilità. Per questo la finestra di chiusura non entra MAI nel
 * feed delle sale — se ci entrasse, il calendario direbbe "occupato" a
 * un'aula vuota.
 *
 * ⚠️ DA CONFERMARE ALLA SEGRETERIA: l'orario qui sotto è quello pubblicato sul
 * sito (lun–ven 9–20), che è la migliore evidenza che abbiamo, non un dato
 * letto da un sistema. Se la segreteria chiude prima delle 20 (es. 18), le
 * richieste del tardo pomeriggio di venerdì vanno trattate come fuori orario
 * e oggi non lo sono.
 */

export const SEGRETERIA = {
  open: 9,
  close: 20,
  /** giorni con segreteria attiva, 0 = domenica … 6 = sabato */
  days: [1, 2, 3, 4, 5] as number[],
}

const ROME = 'Europe/Rome'

const romeParts = new Intl.DateTimeFormat('en-CA', {
  timeZone: ROME,
  weekday: 'short',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

const WEEKDAY: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
}

type RomeNow = { weekday: number; hour: number; minute: number }

/** giorno della settimana e ora di orologio a Roma per un istante */
function romeNow(at: Date): RomeNow {
  const p: Record<string, string> = {}
  for (const part of romeParts.formatToParts(at)) {
    if (part.type !== 'literal') p[part.type] = part.value
  }
  const hour = p.hour === '24' ? 0 : Number(p.hour)
  return { weekday: WEEKDAY[p.weekday] ?? 1, hour, minute: Number(p.minute) }
}

/** la segreteria è aperta in questo istante? */
export function isSegreteriaOpen(at: Date = new Date()): boolean {
  const { weekday, hour } = romeNow(at)
  if (!SEGRETERIA.days.includes(weekday)) return false
  return hour >= SEGRETERIA.open && hour < SEGRETERIA.close
}

/**
 * Siamo in un giorno in cui i pagamenti vanno sospesi?
 *
 * Volutamente a GIORNI INTERI (sabato e domenica), non all'ora di chiusura.
 * Sospendere l'incasso ogni sera alle 20 chiuderebbe anche il martedì alle 21,
 * quando una prenotazione si può prendere e confermare il mattino dopo: si
 * perderebbero vendite per un problema che non c'è. Il weekend è diverso,
 * perché nessuno riapre prima di due giorni.
 *
 * Una richiesta arrivata venerdì alle 21 quindi si paga: viene confermata
 * lunedì mattina come tutte le altre fuori orario.
 */
export function isPaymentsSuspended(at: Date = new Date()): boolean {
  return !SEGRETERIA.days.includes(romeNow(at).weekday)
}

export type SegreteriaStatus = {
  open: boolean
  /** giorno della prossima apertura, 'lunedì' … (vuoto se già aperta) */
  reopensDay: string
  /** ora della prossima apertura, '9:00' (vuoto se già aperta) */
  reopensTime: string
}

const DAY_IT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato']
const DAY_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/**
 * Stato della segreteria e, se chiusa, quando riapre.
 *
 * Si cammina di giorno in giorno invece di calcolare "il prossimo lunedì":
 * così la funzione continua a dire il vero se un domani la segreteria apre
 * il sabato o chiude il mercoledì, senza riscrivere niente.
 */
export function segreteriaStatus(at: Date = new Date(), locale: 'it' | 'en' = 'it'): SegreteriaStatus {
  if (isSegreteriaOpen(at)) return { open: true, reopensDay: '', reopensTime: '' }

  const names = locale === 'en' ? DAY_EN : DAY_IT
  const { weekday, hour } = romeNow(at)

  // oggi è un giorno di apertura e siamo prima dell'orario: riapre oggi
  if (SEGRETERIA.days.includes(weekday) && hour < SEGRETERIA.open) {
    return { open: false, reopensDay: names[weekday], reopensTime: `${SEGRETERIA.open}:00` }
  }

  for (let i = 1; i <= 7; i += 1) {
    const d = (weekday + i) % 7
    if (SEGRETERIA.days.includes(d)) {
      return { open: false, reopensDay: names[d], reopensTime: `${SEGRETERIA.open}:00` }
    }
  }
  // nessun giorno di apertura configurato: si dice che è chiusa, senza inventare
  return { open: false, reopensDay: '', reopensTime: '' }
}
