/**
 * Disponibilità reale delle sale, letta dal gestionale ScuolaSemplice (API v3).
 *
 * PERCHÉ ESISTE: il sito e il gestionale avevano due idee diverse di "libero".
 * Gli studenti prenotano le sale dentro ScuolaSemplice, i form del sito
 * raccoglievano una data a caso in un campo testo (va in `notes` del lead, vedi
 * app/api/contact/route.ts) e nessuno dei due vedeva l'altro. Da qui si legge
 * l'occupazione vera, così il sito smette di proporre fasce già prese.
 *
 * L'UNICO endpoint che espone le occupazioni è `GET /api/v3/lessons`
 * (doc ufficiale: https://share.apidog.com/apidoc/docs-site/468762 — attenzione,
 * `docs-site/468762` con la slash, la variante col trattino dà 404). Dentro ci
 * finisce TUTTO quello che occupa un'aula: lezioni dei corsi, prenotazioni
 * self-service degli studenti (`classid: null`) e blocchi manuali della
 * segreteria. Auth Basic con lo stesso account `APIarea32` dei lead.
 *
 * TRAPPOLE, tutte verificate dal vivo sull'istanza:
 *
 * 1. NESSUN FILTRO PER DATA. I parametri sono solo `page`, `pagesize` e
 *    `filter[classid|teacherid|subjectid|classroomid]`. Si scarica l'aula
 *    intera e si filtra qui. Per fortuna `pagesize` non ha tetto (5000 passa):
 *    un'aula = una richiesta da ~1s, anche quelle con mille lezioni.
 *
 * 2. L'ORDINE NON È CRONOLOGICO. I record escono per id, cioè per ordine di
 *    creazione: le prenotazioni di domani possono stare in mezzo. Non si può
 *    leggere "solo l'ultima pagina" per avere il futuro.
 *
 * 3. `starttime`/`endtime` SONO UTC VERI, non orari locali marchiati Z. Si vede
 *    dallo scalino dell'ora legale: gli stessi corsi in ED203 iniziano al
 *    minimo alle 07:00 da aprile a ottobre e alle 08:00 da novembre a marzo.
 *    Quindi si convertono sempre su Europe/Rome, mai letti come locali: un'ora
 *    di sfasamento su una disponibilità è peggio che non mostrarla.
 *
 * 4. `description` NON ESCE DA QUI. Contiene nomi di persone ("PODCAST ALICE
 *    MOLINARI REC", "LEZIONE CAVALLARI"). Verso il sito passa solo libero o
 *    occupato, mai il motivo.
 *
 * LIMITE DA SAPERE: questo è un ponte a UN VERSO. Mostra al sito ciò che è
 * occupato nel gestionale, ma una prenotazione presa fuori dal gestionale non
 * diventa un'occupazione: nella API v3 non esiste nessun endpoint che crei
 * un'occupazione su un'aula (la scrittura documentata è solo `booklesson` su
 * lezioni già esistenti e `timetable`, che non ha il campo aula). Quindi lo
 * slot venduto online resta invisibile agli studenti finché la segreteria non
 * lo inserisce in Prenotazione aule.
 */

const HOST = process.env.SS_API_HOST
const USER = process.env.SS_API_USER
const PASS = process.env.SS_API_PASS

/* ---------------------------------------------------------------- aule ----- */

export type RoomGroup = 'coplaying' | 'studio' | 'sale'

export type Room = {
  /** id dell'aula nel gestionale (campo `classroomid`) */
  id: number
  /** nome leggibile, sentence case come il resto del sito */
  label: string
  group: RoomGroup
}

/**
 * Mappa codice → aula del gestionale, ricavata interrogando
 * `filter[classroomid]` da 2400 a 2440 e leggendo il campo `classroom`.
 * Gli id sono stabili: sono le 31 aule già configurate in ScuolaSemplice.
 *
 * Fuori da qui restano le aule didattiche (ED200-ED207, Virtual Class,
 * Brainstorming, UFFICIO DD, TEST DEMO): non si affittano, mostrarne la
 * disponibilità non serve a nessuno.
 */
export const ROOMS: Record<string, Room> = {
  hp100: { id: 2413, label: 'Main stage / HP100', group: 'coplaying' },
  hp101: { id: 2414, label: 'Double drum box / HP101', group: 'coplaying' },
  hp102: { id: 2415, label: 'HP102', group: 'coplaying' },
  hp103: { id: 2416, label: 'Double drum box / HP103', group: 'coplaying' },
  hp104: { id: 2417, label: 'HP104', group: 'coplaying' },
  hp105: { id: 2418, label: 'HP105', group: 'coplaying' },
  hp106: { id: 2419, label: 'HP106', group: 'coplaying' },
  hp107: { id: 2420, label: 'Sala prove con batteria / HP107', group: 'coplaying' },
  hp108: { id: 2421, label: 'Sala prove con batteria / HP108', group: 'coplaying' },

  hr100: { id: 2429, label: 'HR100', group: 'studio' },
  hr101: { id: 2422, label: 'HR101', group: 'studio' },
  hr102: { id: 2434, label: 'HR102', group: 'studio' },
  hr103: { id: 2435, label: 'HR103', group: 'studio' },
  hr104: { id: 2436, label: 'HR104', group: 'studio' },
  hr105: { id: 2439, label: 'HR105', group: 'studio' },
  'morphing-studio': { id: 2430, label: 'Morphing Studio', group: 'studio' },

  ma100: { id: 2423, label: 'Sala didattica / MA100', group: 'sale' },
  'area-culture': { id: 2424, label: 'Area Culture', group: 'sale' },
  cw301: { id: 2425, label: 'Sala riunioni / CW301', group: 'sale' },
  cw302: { id: 2426, label: 'CW302', group: 'sale' },
}

export type RoomKey = keyof typeof ROOMS

export function isRoomKey(k: string): k is RoomKey {
  return Object.prototype.hasOwnProperty.call(ROOMS, k)
}

export function roomsOfGroup(group: RoomGroup): string[] {
  return Object.keys(ROOMS).filter((k) => ROOMS[k].group === group)
}

/**
 * Fascia di apertura mostrata sul sito e giorni chiusi.
 *
 * ⚠️ NON è un dato del gestionale: la API delle lezioni dice solo quando una
 * sala è occupata, non quando è prenotabile. Questi valori vengono dalla
 * configurazione YITH del vecchio sito (fascia 09-21, weekend non prenotabile),
 * che è la migliore evidenza che abbiamo. DA FAR CONFERMARE ALLA SEGRETERIA:
 * se il co-playing apre il sabato, qui va togliato il 6.
 */
export const ORARIO = {
  open: 9,
  close: 21,
  /** 0 = domenica … 6 = sabato */
  closedDays: [0, 6] as number[],
}

/* --------------------------------------------------------------- orario ---- */

const ROME = 'Europe/Rome'

const romeFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: ROME,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

/** istante → data e ora di orologio a Roma */
function romeFields(d: Date): { date: string; hm: string } {
  const p: Record<string, string> = {}
  for (const part of romeFmt.formatToParts(d)) {
    if (part.type !== 'literal') p[part.type] = part.value
  }
  // hour12:false rende la mezzanotte come '24' in alcuni runtime
  const hour = p.hour === '24' ? '00' : p.hour
  return { date: `${p.year}-${p.month}-${p.day}`, hm: `${hour}:${p.minute}` }
}

/** scarto fra l'ora di orologio a Roma e UTC, per quell'istante (DST incluso) */
function romeOffsetMs(d: Date): number {
  const f = romeFields(d)
  return Date.parse(`${f.date}T${f.hm}:00Z`) - d.getTime()
}

/**
 * Ora di orologio a Roma → istante UTC.
 *
 * Si parte da una stima e si corregge con l'offset effettivo di quel giorno.
 * Il secondo giro serve solo nelle due notti del cambio d'ora, dove la stima
 * cade dalla parte sbagliata del salto.
 */
function romeToUtc(date: string, hour: number, minute = 0): Date {
  const iso = `${date}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00Z`
  let d = new Date(iso)
  for (let i = 0; i < 2; i += 1) {
    d = new Date(Date.parse(iso) - romeOffsetMs(d))
  }
  return d
}

/** 'YYYY-MM-DD' secondo il calendario di Roma, non quello del server */
export function romeToday(): string {
  return romeFields(new Date()).date
}

/** giorno della settimana (0 = domenica) di una data 'YYYY-MM-DD' */
export function weekdayOf(date: string): number {
  return new Date(`${date}T12:00:00Z`).getUTCDay()
}

/** 'YYYY-MM-DD' + n giorni, senza passare per i fusi */
export function addDays(date: string, n: number): string {
  const d = new Date(`${date}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

const HM = /^([01]\d|2[0-3]):([0-5]\d)$/

function hmToMinutes(hm: string): number {
  const m = HM.exec(hm)
  if (!m) return 0
  return Number(m[1]) * 60 + Number(m[2])
}

function minutesToHm(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

/* ------------------------------------------------------------- lettura ----- */

type RawLesson = {
  id: number
  classroomid: number | null
  starttime: string | null
  endtime: string | null
}

type Paged = { data?: RawLesson[]; meta?: { last_page?: number } }

function basicAuth(): string {
  // la password dell'account API contiene £: btoa non la digerisce, serve utf8
  return `Basic ${Buffer.from(`${USER}:${PASS}`, 'utf8').toString('base64')}`
}

export function isConfigured(): boolean {
  return Boolean(HOST && USER && PASS)
}

/**
 * Tutte le occupazioni di un'aula, grezze.
 *
 * `pagesize` alto per fare una richiesta sola, ma il giro sulle pagine resta:
 * se un domani il gestionale rimette un tetto, questo continua a funzionare.
 * Cache a 5 minuti: una prenotazione presa adesso compare entro quel tempo,
 * ed è il compromesso giusto fra freschezza e richieste al gestionale.
 */
async function fetchRoomOccupancy(roomId: number): Promise<RawLesson[]> {
  if (!isConfigured()) throw new Error('credenziali del gestionale mancanti')
  const out: RawLesson[] = []
  let page = 1
  let lastPage = 1

  do {
    const url = `${HOST}/api/v3/lessons?pagesize=2000&page=${page}&filter[classroomid]=${roomId}`
    const res = await fetch(url, {
      headers: { Authorization: basicAuth(), Accept: 'application/json' },
      // in questa versione di Next fetch NON è in cache di default: senza
      // force-cache esplicito ogni visita ribatterebbe sul gestionale
      cache: 'force-cache',
      next: { revalidate: 300 },
    })
    // ⚠️ MAI degradare in silenzio a "nessuna occupazione": un errore letto
    // come aula libera è peggio che non mostrare niente, perché manda due
    // persone nella stessa sala. Si alza, e la UI dice che il dato non c'è.
    if (!res.ok) throw new Error(`gestionale: HTTP ${res.status} sull'aula ${roomId}`)
    const json = (await res.json()) as Paged
    out.push(...(json.data ?? []))
    lastPage = json.meta?.last_page ?? 1
    page += 1
  } while (page <= lastPage && page <= 20)

  return out
}

/* ---------------------------------------------------------- disponibilità -- */

export type Interval = { from: string; to: string }

export type RoomDay = {
  key: string
  label: string
  group: RoomGroup
  busy: Interval[]
  free: Interval[]
  /** minuti liberi nella fascia di apertura */
  freeMinutes: number
}

export type DayAvailability = {
  date: string
  open: string
  close: string
  /** giorno di chiusura: niente fasce, nessuna richiesta al gestionale */
  closed: boolean
  rooms: RoomDay[]
}

/** unisce gli intervalli che si toccano o si sovrappongono */
function merge(list: Interval[]): Interval[] {
  const sorted = [...list].sort((a, b) => hmToMinutes(a.from) - hmToMinutes(b.from))
  const out: Interval[] = []
  for (const iv of sorted) {
    const last = out[out.length - 1]
    if (last && hmToMinutes(iv.from) <= hmToMinutes(last.to)) {
      if (hmToMinutes(iv.to) > hmToMinutes(last.to)) last.to = iv.to
    } else {
      out.push({ ...iv })
    }
  }
  return out
}

/** complemento degli occupati dentro la fascia di apertura */
function complement(busy: Interval[], openMin: number, closeMin: number): Interval[] {
  const out: Interval[] = []
  let cursor = openMin
  for (const iv of busy) {
    const from = hmToMinutes(iv.from)
    const to = hmToMinutes(iv.to)
    if (from > cursor) out.push({ from: minutesToHm(cursor), to: minutesToHm(Math.min(from, closeMin)) })
    cursor = Math.max(cursor, to)
    if (cursor >= closeMin) break
  }
  if (cursor < closeMin) out.push({ from: minutesToHm(cursor), to: minutesToHm(closeMin) })
  return out.filter((iv) => hmToMinutes(iv.to) > hmToMinutes(iv.from))
}

/**
 * Disponibilità di una o più aule in un giorno (data nel calendario di Roma).
 *
 * Le aule vengono interrogate in parallelo: una richiesta a testa, ~1s, e la
 * cache di Next le tiene per 5 minuti.
 */
export async function getDayAvailability(
  roomKeys: string[],
  date: string,
): Promise<DayAvailability> {
  const openMin = ORARIO.open * 60
  const closeMin = ORARIO.close * 60
  const base = {
    date,
    open: minutesToHm(openMin),
    close: minutesToHm(closeMin),
  }

  const keys = roomKeys.filter(isRoomKey)

  if (ORARIO.closedDays.includes(weekdayOf(date))) {
    return {
      ...base,
      closed: true,
      rooms: keys.map((key) => ({
        key,
        label: ROOMS[key].label,
        group: ROOMS[key].group,
        busy: [],
        free: [],
        freeMinutes: 0,
      })),
    }
  }

  const dayStart = romeToUtc(date, ORARIO.open).getTime()
  const dayEnd = romeToUtc(date, ORARIO.close).getTime()

  const rooms = await Promise.all(
    keys.map(async (key): Promise<RoomDay> => {
      const room = ROOMS[key]
      const raw = await fetchRoomOccupancy(room.id)

      const busy = merge(
        raw
          .filter((l) => l.starttime && l.endtime)
          .map((l) => ({ s: Date.parse(l.starttime as string), e: Date.parse(l.endtime as string) }))
          // si tiene solo ciò che tocca la giornata, poi si taglia sui bordi
          .filter((l) => Number.isFinite(l.s) && Number.isFinite(l.e) && l.e > dayStart && l.s < dayEnd)
          .map((l) => {
            const s = new Date(Math.max(l.s, dayStart))
            const e = new Date(Math.min(l.e, dayEnd))
            return { from: romeFields(s).hm, to: romeFields(e).hm }
          }),
      )

      const free = complement(busy, openMin, closeMin)
      return {
        key,
        label: room.label,
        group: room.group,
        busy,
        free,
        freeMinutes: free.reduce((n, iv) => n + hmToMinutes(iv.to) - hmToMinutes(iv.from), 0),
      }
    }),
  )

  return { ...base, closed: false, rooms }
}

/* ------------------------------------------------------------ feed .ics ---- */

export type BusyEvent = {
  /** id della lezione/prenotazione nel gestionale: uid stabile per il feed */
  id: number
  start: Date
  end: Date
}

/**
 * Occupazioni di un'aula in una finestra di giorni, come istanti assoluti.
 *
 * Diversa da `getDayAvailability` di proposito: qui NON si taglia sulla fascia
 * di apertura e non si uniscono gli intervalli. Un calendario deve dire quando
 * l'aula è occupata davvero, anche alle 7 del mattino, e ogni occupazione resta
 * un evento con il suo id — un uid stabile è ciò che permette al lettore di
 * aggiornare un evento spostato invece di duplicarlo.
 */
export async function getRoomBusyRange(
  roomKey: string,
  fromDate: string,
  days: number,
): Promise<BusyEvent[]> {
  if (!isRoomKey(roomKey)) throw new Error(`aula sconosciuta: ${roomKey}`)

  // la finestra parte a mezzanotte di Roma, non del server
  const from = romeToUtc(fromDate, 0).getTime()
  const to = romeToUtc(addDays(fromDate, days), 0).getTime()

  const raw = await fetchRoomOccupancy(ROOMS[roomKey].id)

  return raw
    .filter((l) => l.starttime && l.endtime)
    .map((l) => ({
      id: l.id,
      s: Date.parse(l.starttime as string),
      e: Date.parse(l.endtime as string),
    }))
    .filter((l) => Number.isFinite(l.s) && Number.isFinite(l.e) && l.e > from && l.s < to)
    .map((l) => ({ id: l.id, start: new Date(l.s), end: new Date(l.e) }))
    .sort((a, b) => a.start.getTime() - b.start.getTime())
}

/**
 * Quello che serve a una pagina per montare la sezione disponibilità: la
 * settimana davanti e il primo giorno già letto sul server.
 *
 * Non alza mai: se il gestionale è muto torna `initial: null` e la sezione
 * scrive che il dato non c'è. Una pagina non deve cadere perché il
 * gestionale è in manutenzione — succede (il pannello pubblico lo era il
 * 27/11) — ma non deve nemmeno far finta che le sale siano libere.
 */
export async function getAvailabilitySection(
  group: RoomGroup,
  days = 7,
): Promise<{ dates: string[]; initial: DayAvailability | null }> {
  const today = romeToday()
  const dates = Array.from({ length: days }, (_, i) => addDays(today, i))

  if (!isConfigured()) return { dates, initial: null }

  try {
    return { dates, initial: await getDayAvailability(roomsOfGroup(group), today) }
  } catch (err) {
    console.error('[availability] primo giorno non letto dal gestionale:', err)
    return { dates, initial: null }
  }
}
