/**
 * Costruttore iCalendar (RFC 5545) minimo, per i feed delle sale.
 *
 * Serve a far parlare due calendari che non si conoscono: il gestionale della
 * scuola e il plugin di prenotazione del negozio. Un feed .ics è il formato
 * che capiscono tutti e non richiede credenziali a chi lo legge — chi ha
 * l'accesso a WordPress incolla l'URL e il resto si aggiorna da solo.
 *
 * Gli istanti escono in UTC (suffisso Z) e non come ore locali con TZID: così
 * non serve spedire una VTIMEZONE e l'ora legale non può sfasare niente. Il
 * nome del calendario resta leggibile, è l'unica cosa che l'utente vede.
 */

export type IcsEvent = {
  /** stabile nel tempo: lo stesso evento deve avere lo stesso uid a ogni lettura */
  uid: string
  start: Date
  end: Date
  summary: string
  /** opzionale e volutamente povero: vedi l'avvertenza sui nomi in route.ts */
  location?: string
}

/** 20261201T143000Z */
function stamp(d: Date): string {
  return `${d.toISOString().slice(0, 19).replace(/[-:]/g, '')}Z`
}

/** virgole, punti e virgola, backslash e ritorni a capo vanno protetti */
function esc(s: string): string {
  return s
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

/**
 * Piegatura delle righe a 75 ottetti (non caratteri).
 *
 * Si conta in byte UTF-8 perché le lettere accentate ne occupano due e una
 * riga spezzata a metà carattere rompe i parser severi: Google scarta il
 * calendario intero, senza dire quale riga.
 */
function fold(line: string): string {
  const bytes = Buffer.from(line, 'utf8')
  if (bytes.length <= 75) return line

  const out: string[] = []
  let start = 0
  let limit = 75
  while (start < bytes.length) {
    let end = Math.min(start + limit, bytes.length)
    // non tagliare dentro una sequenza multi-byte
    while (end > start && end < bytes.length && (bytes[end] & 0xc0) === 0x80) end -= 1
    out.push(bytes.subarray(start, end).toString('utf8'))
    start = end
    limit = 74 // le righe di continuazione iniziano con uno spazio
  }
  return out.join('\r\n ')
}

export type IcsCalendar = {
  name: string
  events: IcsEvent[]
  /** ogni quanto il lettore dovrebbe riscaricare (minuti) */
  refreshMinutes?: number
}

export function buildIcs({ name, events, refreshMinutes = 15 }: IcsCalendar): string {
  const now = stamp(new Date())
  const ttl = `PT${refreshMinutes}M`

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Creative Hub Bologna//disponibilita sale//IT',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(name)}`,
    'X-WR-TIMEZONE:Europe/Rome',
    `REFRESH-INTERVAL;VALUE=DURATION:${ttl}`,
    `X-PUBLISHED-TTL:${ttl}`,
  ]

  for (const ev of events) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${esc(ev.uid)}`,
      `DTSTAMP:${now}`,
      `DTSTART:${stamp(ev.start)}`,
      `DTEND:${stamp(ev.end)}`,
      `SUMMARY:${esc(ev.summary)}`,
      // OPAQUE = "questo tempo è occupato": è ciò che fa sparire lo slot
      // dal plugin di prenotazione. Con TRANSPARENT l'evento si vedrebbe
      // ma non bloccherebbe nulla.
      'TRANSP:OPAQUE',
      'STATUS:CONFIRMED',
    )
    if (ev.location) lines.push(`LOCATION:${esc(ev.location)}`)
    lines.push('END:VEVENT')
  }

  lines.push('END:VCALENDAR')
  // CRLF obbligatorio, e il file deve chiudersi con una riga vuota
  return `${lines.map(fold).join('\r\n')}\r\n`
}
