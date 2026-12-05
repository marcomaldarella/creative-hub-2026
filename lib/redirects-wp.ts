/**
 * Redirect 301 dal vecchio sito WordPress (go-live dic 2026).
 *
 * Gli URL di partenza sono quelli VIVI nella sitemap del WP il 05/12/2026
 * (28 pagine IT + 11 EN): quelli con link esterni, backlink e posizioni su
 * Google. Vanno tenuti in piedi finché esistono, cioè per sempre.
 *
 * ⚠️ FUORI DA QUESTA MAPPA, di proposito:
 * - le pagine del negozio (/negozio, /carrello, /pagamento, /mio-account,
 *   /termini-e-condizioni-di-vendita): dipendono da dove finisce
 *   WooCommerce — restano servite dal WordPress, che al cambio DNS deve
 *   vivere su un sottodominio suo;
 * - i 49 articoli: il magazine è spento (EDITORIAL_ATTIVO) e in Sanity ci
 *   sono solo contenuti demo, quindi non c'è una destinazione 1:1.
 *
 * Il doppio ingresso con e senza barra finale non serve: Next normalizza
 * già /pagina/ in /pagina con un 308 suo.
 */

type Redirect = {
  source: string
  destination: string
  permanent: boolean
}

/** vecchio slug WP → percorso nuovo (senza prefisso lingua) */
const PAGINE_IT: Record<string, string> = {
  /* sezioni: il WP aveva "spazi" e "formazione" dove noi abbiamo
     coworking e academy */
  spazi: '/coworking',
  formazione: '/academy',
  servizi: '/studios',
  'studio-di-registrazione': '/studios',
  'inaugurazione-studio-di-registrazione': '/studios',
  'servizi-per-aziende-e-startup': '/innovazione/aziende',
  bandi: '/innovazione/bandi',
  'cte-cobo': '/innovazione/cte-cobo',
  /* team, contatti e rassegna stampa sono sezioni della pagina chi siamo */
  team: '/chi-siamo#team',
  contatti: '/chi-siamo#contatti',
  'rassegna-stampa': '/chi-siamo',
  /* legali */
  'privacy-policy': '/privacy',
  'cookie-policy': '/cookie',
  'cookie-policy-ue': '/cookie',
  /* pagine di servizio e di eventi passati: non hanno un erede, vanno in
     home invece di morire in un 404 */
  'evento-inaugurazione-creative-hub': '/',
  'programma-dellevento': '/',
  'thank-you-battiti-22-23': '/',
  'prova-form': '/',
  'il-digital-badge-presentazione-interna': '/',
  /* il magazine è spento: le news tornano in home */
  news: '/',
}

/** vecchio slug WP in inglese → percorso nuovo (il prefisso /en lo
    aggiunge la funzione: il WP teneva gli inglesi sotto /en come noi) */
const PAGINE_EN: Record<string, string> = {
  'home-eng': '',
  'about-us': '/chi-siamo',
  'team-eng': '/chi-siamo#team',
  'contact-eng': '/chi-siamo#contatti',
  'press-review': '/chi-siamo',
  'spaces-eng': '/coworking',
  services: '/studios',
  'services-for-companies-and-startups': '/innovazione/aziende',
  calls: '/innovazione/bandi',
  'book-now-eng': '/coworking/prenota',
  'news-eng': '',
}

export const redirectsWordPress: Redirect[] = [
  ...Object.entries(PAGINE_IT).map(([slug, destination]) => ({
    source: `/${slug}`,
    destination,
    permanent: true,
  })),
  ...Object.entries(PAGINE_EN).map(([slug, destination]) => ({
    source: `/en/${slug}`,
    destination: `/en${destination}`,
    permanent: true,
  })),
]
