import { groq } from 'next-sanity'
import { client } from './client'
import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n/dictionaries'

/* Testi della landing /prenota/ufficio dal CMS (doc singleton
   `ufficioPage`), con fallback campo per campo sul dizionario: un campo
   vuoto in Sanity NON buca la pagina, fa tornare il testo di lib/i18n.
   Le label di servizio (form, frecce, alt text) restano SOLO nel
   dizionario: qui passa il contenuto editoriale. */

type UfficioDict = Dictionary['ufficio']

export type LS = { it?: string | null; en?: string | null } | null | undefined

/** stringa localizzata dal doc: locale richiesto, fallback IT */
export function lsPick(v: LS, locale: Locale): string | undefined {
  const raw = locale === 'en' ? (v?.en ?? v?.it) : v?.it
  const trimmed = raw?.trim()
  return trimmed ? trimmed : undefined
}
export type UffImage = { asset?: { _ref?: string } | null } | null | undefined
export type UffFoto = { image?: UffImage; alt?: LS } | null
type Item = { title?: LS; text?: LS } | null
type Pair = { label?: LS; value?: LS } | null
type Stat = { value?: LS; label?: LS } | null
export type RailRow = {
  slot?: string | null
  image?: UffImage
  caption?: LS
  tall?: boolean | null
} | null
type FaqRow = { q?: LS; a?: LS } | null
export type Feature = {
  kicker?: LS
  title?: LS
  text?: LS
  list?: LS[] | null
  fotos?: UffFoto[] | null
} | null

export type UfficioDoc = {
  heroFotos?: UffFoto[] | null
  zonaFotos?: UffFoto[] | null
  ufficiDisponibili?: number | null
  kicker?: LS
  h1?: LS
  price?: LS
  priceNote?: LS
  lede?: LS
  availSome?: LS
  availSomeTail?: LS
  availNone?: LS
  availNoneTail?: LS
  meta?: LS[] | null
  panelTitle?: LS
  panelSub?: LS
  panel?: Pair[] | null
  panelCta?: LS
  includeTitle?: LS
  includeLede?: LS
  amen?: Item[] | null
  stepsTitle?: LS
  stepsLede?: LS
  steps?: Item[] | null
  features?: Feature[] | null
  zonaKicker?: LS
  zonaTitle?: LS
  zonaTitleEm?: LS
  zonaLede?: LS
  zonaList?: Item[] | null
  strutturaTitle?: LS
  strutturaLede?: LS
  stats?: Stat[] | null
  rail?: RailRow[] | null
  faqTitle?: LS
  faq?: FaqRow[] | null
  ctaKicker?: LS
  ctaTitle?: LS
  ctaTitleEm?: LS
  othersKicker?: LS
  othersTitle?: LS
  visitaTitle?: LS
  visitaTitleEm?: LS
  visitaLede?: LS
  visitaName?: LS
  visitaEmail?: LS
  visitaPhone?: LS
  visitaPeople?: LS
  visitaPeoplePh?: LS
  visitaWhen?: LS
  visitaWhenPh?: LS
  visitaMessage?: LS
  visitaMessagePh?: LS
  visitaSubmit?: LS
  visitaSending?: LS
  visitaMissing?: LS
  visitaDone?: LS
  visitaError?: LS
  contact?: LS
  visit?: LS
  bookNote?: LS
  ruleLeft?: LS
  ruleRight?: LS
  zonaDirections?: LS
  zonaVisit?: LS
  zonaPin?: LS
  othersAll?: LS
  seoTitle?: LS
  seoDesc?: LS
} | null

const ufficioPageQuery = groq`*[_id == "ufficioPage"][0]`

export function getUfficioPage(): Promise<UfficioDoc> {
  return client.fetch(ufficioPageQuery)
}

/** merge dei testi CMS sul dizionario: locale richiesto, fallback IT,
    fallback finale = dizionario */
export function mergeUfficio(
  dict: UfficioDict,
  doc: UfficioDoc,
  locale: Locale
): UfficioDict {
  if (!doc) return dict

  const s = (v: LS): string | undefined => lsPick(v, locale)
  /* array dal CMS valido solo se ha almeno una voce compilata */
  const arr = <T, O>(rows: (T | null)[] | null | undefined, map: (r: T) => O | null): O[] | undefined => {
    const out = (rows ?? [])
      .map((r) => (r ? map(r) : null))
      .filter((r): r is O => r !== null)
    return out.length ? out : undefined
  }

  const u: UfficioDict = { ...dict }
  const set = <K extends keyof UfficioDict>(k: K, v: UfficioDict[K] | undefined) => {
    if (v !== undefined) u[k] = v
  }

  set('kicker', s(doc.kicker))
  set('h1', s(doc.h1))
  set('price', s(doc.price))
  set('priceNote', s(doc.priceNote))
  set('lede', s(doc.lede))
  set('availSome', s(doc.availSome))
  set('availSomeTail', s(doc.availSomeTail))
  set('availNone', s(doc.availNone))
  set('availNoneTail', s(doc.availNoneTail))
  set('meta', arr(doc.meta, (m) => s(m) ?? null))
  set('panelTitle', s(doc.panelTitle))
  set('panelSub', s(doc.panelSub))
  set('panel', arr(doc.panel, (p) => {
    const label = s(p.label)
    return label ? [label, s(p.value) ?? ''] : null
  }))
  set('panelCta', s(doc.panelCta))
  set('includeTitle', s(doc.includeTitle))
  set('includeLede', s(doc.includeLede))
  set('amen', arr(doc.amen, (a) => {
    const title = s(a.title)
    return title ? [title, s(a.text) ?? ''] : null
  }))
  set('stepsTitle', s(doc.stepsTitle))
  set('stepsLede', s(doc.stepsLede))
  set('steps', arr(doc.steps, (st) => {
    const title = s(st.title)
    return title ? [title, s(st.text) ?? ''] : null
  }))
  set('features', arr(doc.features, (f) => {
    const title = s(f.title)
    if (!title) return null
    return {
      kicker: s(f.kicker) ?? '',
      title,
      text: s(f.text) ?? '',
      list: (f.list ?? []).map((li) => s(li)).filter((li): li is string => Boolean(li)),
    }
  }))
  set('zonaKicker', s(doc.zonaKicker))
  set('zonaTitle', s(doc.zonaTitle))
  set('zonaTitleEm', s(doc.zonaTitleEm))
  set('zonaLede', s(doc.zonaLede))
  set('zonaList', arr(doc.zonaList, (z) => {
    const title = s(z.title)
    return title ? [title, s(z.text) ?? ''] : null
  }))
  set('strutturaTitle', s(doc.strutturaTitle))
  set('strutturaLede', s(doc.strutturaLede))
  set('stats', arr(doc.stats, (st) => {
    const value = s(st.value)
    return value ? [value, s(st.label) ?? ''] : null
  }))
  set('rail', arr(doc.rail, (r) =>
    r.slot ? [r.slot, s(r.caption) ?? '', r.tall === true] : null
  ))
  set('faqTitle', s(doc.faqTitle))
  set('faq', arr(doc.faq, (f) => {
    const q = s(f.q)
    return q ? [q, s(f.a) ?? ''] : null
  }))
  set('ctaKicker', s(doc.ctaKicker))
  set('ctaTitle', s(doc.ctaTitle))
  set('ctaTitleEm', s(doc.ctaTitleEm))
  set('othersKicker', s(doc.othersKicker))
  set('othersTitle', s(doc.othersTitle))
  set('othersAll', s(doc.othersAll))
  set('contact', s(doc.contact))
  set('visit', s(doc.visit))
  set('bookNote', s(doc.bookNote))
  set('ruleLeft', s(doc.ruleLeft))
  set('ruleRight', s(doc.ruleRight))
  set('zonaDirections', s(doc.zonaDirections))
  set('zonaVisit', s(doc.zonaVisit))
  set('zonaPin', s(doc.zonaPin))

  u.seo = {
    ...dict.seo,
    ...(s(doc.seoTitle) ? { title: s(doc.seoTitle)! } : {}),
    ...(s(doc.seoDesc) ? { desc: s(doc.seoDesc)! } : {}),
  }
  const vis = (k: keyof UfficioDict['visita'], v: LS) => {
    const val = s(v)
    return val ? { [k]: val } : {}
  }
  u.visita = {
    ...dict.visita,
    ...vis('title', doc.visitaTitle),
    ...vis('titleEm', doc.visitaTitleEm),
    ...vis('lede', doc.visitaLede),
    ...vis('name', doc.visitaName),
    ...vis('email', doc.visitaEmail),
    ...vis('phone', doc.visitaPhone),
    ...vis('people', doc.visitaPeople),
    ...vis('peoplePh', doc.visitaPeoplePh),
    ...vis('when', doc.visitaWhen),
    ...vis('whenPh', doc.visitaWhenPh),
    ...vis('message', doc.visitaMessage),
    ...vis('messagePh', doc.visitaMessagePh),
    ...vis('submit', doc.visitaSubmit),
    ...vis('sending', doc.visitaSending),
    ...vis('missing', doc.visitaMissing),
    ...vis('done', doc.visitaDone),
    ...vis('error', doc.visitaError),
  }

  return u
}
