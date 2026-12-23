/**
 * Tracking Meta (pixel + dataset) del sito.
 *
 * Due dataset distinti, come li ha aperti il cliente in Events Manager:
 * uno per l'Academy (le schede corso, l'open day, la formazione
 * finanziata) e uno per Creative Hub (tutto il resto: coworking,
 * studios, magazine, innovazione). Per tenerli separati davvero ogni
 * evento parte con `trackSingle`/`trackSingleCustom` verso gli id
 * dell'area in cui si trova la pagina — con un `fbq('track', …)` secco
 * l'evento finirebbe su TUTTI i pixel inizializzati, e il dataset
 * Academy si riempirebbe di traffico coworking.
 *
 * Il pixel si carica solo dopo l'ok della barra cookie: prima di quel
 * clic gli eventi finiscono in una coda in memoria e vengono spediti
 * al flush (vedi components/ui/MetaPixel.tsx).
 */

export const META_PIXELS = {
  /* "Dataset Creative Hub" */
  hub: '1567045595189177',
  /* "Dataset Academy" */
  academy: '1330564677600348',
} as const

export type PixelKey = keyof typeof META_PIXELS

/* stessa chiave della barra cookie: il consenso è uno solo.
   '1' = accettato, '0' = rifiutato, assente = non ha ancora scelto (e
   finché non sceglie il pixel non parte) */
export const CONSENT_KEY = 'cookie-ok'
/* la barra lo emette sulla scelta, il pixel lo ascolta per partire
   subito (senza aspettare il cambio pagina) */
export const CONSENT_EVENT = 'ch:consent'

export type ConsentState = 'yes' | 'no' | 'unset'

export function consentState(): ConsentState {
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    return v === '1' ? 'yes' : v === '0' ? 'no' : 'unset'
  } catch {
    /* storage negato (Safari privato): nessuna scelta registrabile,
       quindi nessun consenso */
    return 'unset'
  }
}

export function hasConsent(): boolean {
  return consentState() === 'yes'
}

/**
 * Registra la scelta dell'utente e la annuncia alla pagina.
 *
 * Sul rifiuto (e su una revoca successiva) si cancellano anche i cookie
 * che Meta ha già scritto: senza questo il consenso revocato lascerebbe
 * in giro l'identificativo _fbp, che è esattamente ciò che si revoca.
 */
export function setConsent(ok: boolean) {
  try {
    localStorage.setItem(CONSENT_KEY, ok ? '1' : '0')
  } catch {
    /* senza storage la scelta vale per la pagina */
  }
  if (!ok) clearMetaCookies()
  window.dispatchEvent(new Event(CONSENT_EVENT))
}

/** _fbp e _fbc sono first-party: li cancella il sito, non Meta. */
export function clearMetaCookies() {
  const host = location.hostname
  /* anche sul dominio col punto davanti: il pixel scrive sul dominio
     base, quindi da www non basta cancellarlo su www */
  const domains = ['', `; domain=${host}`, `; domain=.${host.replace(/^www\./, '')}`]
  for (const name of ['_fbp', '_fbc']) {
    for (const d of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
    }
  }
}

/** Il consenso vive fuori da React: localStorage + due eventi. */
export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange)
  /* scelta fatta in un'altra scheda */
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/**
 * Quali dataset competono a un percorso.
 *
 * Il prefisso `/en` non conta: è la stessa pagina in inglese. L'area
 * academy è tutto ciò che sta sotto /academy — comprese le pagine corso
 * e le landing dei "corsi accelerati" quando arriveranno, purché nascano
 * lì sotto. Se una landing di campagna dovesse vivere fuori da /academy
 * va aggiunta qui, altrimenti il dataset Academy non la vede.
 */
export function pixelsFor(pathname: string): PixelKey[] {
  const p = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
  const academy = p === '/academy' || p.startsWith('/academy/')
  return academy ? ['hub', 'academy'] : ['hub']
}

type Params = Record<string, unknown>
type Queued = { kind: 'std' | 'custom'; name: string; params?: Params }

/* eventi arrivati prima del consenso (o prima che fbevents.js sia su):
   il tetto evita che una sessione senza ok tenga in piedi una coda
   infinita */
const queue: Queued[] = []
const QUEUE_MAX = 20

type Fbq = ((...args: unknown[]) => void) & { loaded?: boolean }

function fbq(): Fbq | undefined {
  if (typeof window === 'undefined') return undefined
  return (window as unknown as { fbq?: Fbq }).fbq
}

function gtag(): ((...args: unknown[]) => void) | undefined {
  if (typeof window === 'undefined') return undefined
  return (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
}

/* pixel su cui fbq('init') è già passato: un trackSingle verso un pixel
   non inizializzato viene scartato da fbevents, e succederebbe davvero —
   gli effetti dei componenti di pagina girano prima di quello del
   layout, quindi il ViewContent della scheda corso arriva PRIMA
   dell'init. Finché l'init manca, l'evento resta in coda. */
const inited = new Set<PixelKey>()

export function initPixels(keys: PixelKey[]) {
  const f = fbq()
  if (!f || !hasConsent()) return
  for (const key of keys) {
    if (inited.has(key)) continue
    f('init', META_PIXELS[key])
    inited.add(key)
  }
}

function send(item: Queued) {
  const f = fbq()
  const ids = pixelsFor(window.location.pathname)
  /* il consenso si ricontrolla qui e non solo al caricamento: se un
     domani un altro tag definisse window.fbq per conto suo, l'evento
     partirebbe lo stesso senza l'ok dell'utente */
  if (!f || !hasConsent() || !ids.every((k) => inited.has(k))) {
    if (queue.length < QUEUE_MAX) queue.push(item)
    return
  }
  const method = item.kind === 'std' ? 'trackSingle' : 'trackSingleCustom'
  for (const key of ids) {
    f(method, META_PIXELS[key], item.name, item.params ?? {})
  }
}

/** Evento standard Meta (PageView, ViewContent, Lead, Contact…). */
export function trackStandard(name: string, params?: Params) {
  send({ kind: 'std', name, params })
}

/**
 * Evento custom del sito (apertura_form, invio_form…): va su Meta come
 * trackCustom e su GA4 come event, quando GA4 c'è. Sono questi i nomi
 * su cui il cliente costruirà le conversioni personalizzate.
 */
export function track(name: string, params?: Params) {
  gtag()?.('event', name, params ?? {})
  send({ kind: 'custom', name, params })
}

/**
 * Richiesta inviata da un form del sito: è LA conversione.
 *
 * Parte come `Lead` (evento standard, quello su cui le campagne possono
 * ottimizzare) e in più come `invio_form` custom con l'origine, così in
 * Events Manager si distingue da quale form/sezione è arrivata.
 */
export function trackLead(params?: Params) {
  trackStandard('Lead', params)
  track('invio_form', params)
}

/** Spedisce quello che si era accumulato prima di consenso e init. */
export function flushQueue() {
  if (!fbq() || !hasConsent() || inited.size === 0) return
  const pending = queue.splice(0, queue.length)
  for (const item of pending) send(item)
}
