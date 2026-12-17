import type { Metadata } from 'next'
import { EDITORIAL_ATTIVO } from './flags'
import { localeHref, type Locale } from './i18n/config'
import { getDictionary } from './i18n/dictionaries'
import type { Topic, TopicBase } from './topics'

/** dominio del sito live: serve negli @id assoluti dello structured data */
export const SITE_URL = 'https://thecreativehub-bologna.com'

/**
 * Il noindex del magazine, da spargere nelle sue tre route.
 *
 * lib/flags prometteva già che una sezione spenta "dice ai motori di non
 * indicizzarla", ma per l'editorial il meta non è mai esistito: la
 * sezione era solo fuori da menu e sitemap, e intanto restava
 * indicizzabile. Non è un dettaglio, perché 62 regole di redirect del
 * file cliente ci portavano dentro i vecchi URL delle news.
 *
 * Resta come seconda rete: da quando il magazine spento risponde 404
 * (vedi `magazineSpento`) il meta non viene quasi mai servito, ma se un
 * giorno si decidesse di riaprire le route senza riaccendere la sezione
 * il noindex sarebbe di nuovo l'unica difesa.
 *
 * `follow: true` di proposito: la pagina non va in indice ma i suoi link
 * verso le sezioni vive vanno seguiti.
 */
export const robotsEditorial: Pick<Metadata, 'robots'> = EDITORIAL_ATTIVO
  ? {}
  : { robots: { index: false, follow: true } }

/**
 * Col magazine spento le sue pagine non devono nemmeno aprirsi.
 *
 * lib/flags prevedeva che le route di una sezione spenta restassero in
 * piedi "per chi ha il link". Reggeva finché su quel link non ci
 * arrivava nessuno: col dominio nuovo la gente ci arrivava davvero, dai
 * vecchi risultati Google, e trovava una pagina categoria con dentro un
 * solo articolo demo. Una pagina vuota è peggio di un 404 — per chi
 * legge e per Google, che su un 404 pulito toglie la URL dall'indice
 * invece di tenersela.
 *
 * Si riapre da sé riaccendendo EDITORIAL_ATTIVO.
 */
export const magazineSpento = !EDITORIAL_ATTIVO

/* canonical + hreflang PER PAGINA. Il layout non definisce più alternates
   globali: con un canonical fisso '/' tutto il sito si canonicalizzava
   alla home e Google avrebbe de-indicizzato le pagine interne. */

/** path SENZA prefisso locale (es. '/', '/academy', `/magazine/${slug}`) */
export function pageAlternates(
  locale: Locale,
  path: string
): NonNullable<Metadata['alternates']> {
  const clean = path.startsWith('/') ? path : `/${path}`
  const it = clean
  const en = clean === '/' ? '/en' : `/en${clean}`
  return {
    canonical: locale === 'it' ? it : en,
    languages: { it, en, 'x-default': it },
  }
}

/* ————— BreadcrumbList ————— */

/** una briciola: il nome mostrato e il percorso SENZA prefisso locale */
export type Crumb = { name: string; path: string }

/**
 * JSON-LD BreadcrumbList da emettere in pagina con
 * `<script type="application/ld+json" dangerouslySetInnerHTML={...} />`,
 * come già fa l'Organization nel layout e il Service di /coworking/prenota.
 *
 * Gli `item` sono URL assoluti e localizzati (EN con prefisso /en), così
 * la catena inglese non rimanda alle pagine italiane.
 */
export function breadcrumbJsonLd(locale: Locale, crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: `${SITE_URL}${localeHref(locale, crumb.path)}`,
    })),
  }
}

/** la voce di menu a cui appartiene ogni sezione: dà il nome alla briciola */
const NAV_KEY: Record<TopicBase, 'academy' | 'studio' | 'coworking' | 'innovation' | 'about'> =
  {
    '/academy': 'academy',
    '/studios': 'studio',
    '/coworking': 'coworking',
    '/innovazione': 'innovation',
    '/chi-siamo': 'about',
  }

/** prima lettera maiuscola: l'eyebrow in pagina è minuscolo per scelta di
    design, ma dentro un breadcrumb il nome della pagina va capitalizzato */
function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

/**
 * BreadcrumbList di una voce di menu con pagina propria (lib/topics):
 * home → sezione → pagina. Il nome della pagina viene dall'eyebrow del
 * topic, che è la stessa dicitura della voce di menu (es. «stage &
 * placement» → «Stage & placement»).
 *
 * Torna `null` quando il topic non ha copy nel dizionario (gli slug che
 * vivono solo per nav e sitemap): meglio nessuno structured data che uno
 * con il nome sbagliato.
 */
export function topicBreadcrumbJsonLd(locale: Locale, topic: Topic) {
  const t = getDictionary(locale)
  const copy = t.topics[topic.key as keyof typeof t.topics] as
    | { title?: string; eyebrow?: string }
    | undefined
  const name = copy?.eyebrow ?? copy?.title?.split('\n')[0]
  if (!name) return null

  return breadcrumbJsonLd(locale, [
    { name: t.nav.home, path: '/' },
    { name: t.nav[NAV_KEY[topic.base]], path: topic.base },
    { name: capitalize(name.trim()), path: `${topic.base}/${topic.slug}` },
  ])
}
