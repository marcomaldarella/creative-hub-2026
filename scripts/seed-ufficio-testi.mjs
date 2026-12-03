/**
 * Seed del doc singleton `ufficioPage` (testi della landing
 * /prenota/ufficio) a partire dai dizionari lib/i18n/it.json + en.json.
 *
 * Idempotente E sicuro per il cliente: createIfNotExists — se il doc
 * esiste già (il cliente ci ha messo mano) NON viene sovrascritto.
 * Per riallineare ai dizionari: --force (createOrReplace, da usare solo
 * finché il doc non è in mano al cliente).
 *
 * Uso: node scripts/seed-ufficio-testi.mjs [--dry-run] [--force]
 */
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createClient } from '@sanity/client'

const dry = process.argv.includes('--dry-run')
const force = process.argv.includes('--force')

const cliToken = () => {
  try {
    return JSON.parse(
      readFileSync(join(homedir(), '.config/sanity/config.json'), 'utf8')
    ).authToken
  } catch {
    return undefined
  }
}
const client = createClient({
  projectId: 'if3942oc',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: cliToken() ?? process.env.SANITY_API_TOKEN,
  useCdn: false,
})

const it = JSON.parse(readFileSync('lib/i18n/it.json', 'utf8')).ufficio
const en = JSON.parse(readFileSync('lib/i18n/en.json', 'utf8')).ufficio

const LS = (i, e) => ({ _type: 'localeString', it: i ?? '', en: e ?? '' })
const LT = (i, e) => ({ _type: 'localeText', it: i ?? '', en: e ?? '' })

/* coppie [titolo, testo] → oggetto con _key stabile */
const items = (type, prefix, rowsIt, rowsEn, long = true) =>
  rowsIt.map((row, k) => ({
    _key: `${prefix}-${k}`,
    _type: type,
    title: LS(row[0], rowsEn[k]?.[0]),
    text: (long ? LT : LS)(row[1], rowsEn[k]?.[1]),
  }))

const doc = {
  _id: 'ufficioPage',
  _type: 'ufficioPage',
  kicker: LS(it.kicker, en.kicker),
  h1: LS(it.h1, en.h1),
  price: LS(it.price, en.price),
  priceNote: LS(it.priceNote, en.priceNote),
  lede: LT(it.lede, en.lede),
  availSome: LS(it.availSome, en.availSome),
  availSomeTail: LS(it.availSomeTail, en.availSomeTail),
  availNone: LS(it.availNone, en.availNone),
  availNoneTail: LS(it.availNoneTail, en.availNoneTail),
  meta: it.meta.map((m, k) => ({ _key: `meta-${k}`, ...LS(m, en.meta[k]) })),
  panelTitle: LS(it.panelTitle, en.panelTitle),
  panelSub: LS(it.panelSub, en.panelSub),
  panel: it.panel.map((p, k) => ({
    _key: `panel-${k}`,
    _type: 'uffPair',
    label: LS(p[0], en.panel[k]?.[0]),
    value: LS(p[1], en.panel[k]?.[1]),
  })),
  panelCta: LS(it.panelCta, en.panelCta),
  includeTitle: LT(it.includeTitle, en.includeTitle),
  includeLede: LT(it.includeLede, en.includeLede),
  amen: items('uffItem', 'amen', it.amen, en.amen),
  stepsTitle: LT(it.stepsTitle, en.stepsTitle),
  stepsLede: LT(it.stepsLede, en.stepsLede),
  steps: items('uffStep', 'step', it.steps, en.steps),
  features: it.features.map((f, k) => ({
    _key: `feat-${k}`,
    _type: 'uffFeature',
    kicker: LS(f.kicker, en.features[k]?.kicker),
    title: LS(f.title, en.features[k]?.title),
    text: LT(f.text, en.features[k]?.text),
    list: f.list.map((li, j) => ({
      _key: `feat-${k}-li-${j}`,
      ...LS(li, en.features[k]?.list?.[j]),
    })),
  })),
  zonaKicker: LS(it.zonaKicker, en.zonaKicker),
  zonaTitle: LS(it.zonaTitle, en.zonaTitle),
  zonaTitleEm: LS(it.zonaTitleEm, en.zonaTitleEm),
  zonaLede: LT(it.zonaLede, en.zonaLede),
  zonaList: items('uffZona', 'zona', it.zonaList, en.zonaList),
  strutturaTitle: LS(it.strutturaTitle, en.strutturaTitle),
  strutturaLede: LT(it.strutturaLede, en.strutturaLede),
  stats: it.stats.map((s, k) => ({
    _key: `stat-${k}`,
    _type: 'uffStat',
    value: LS(s[0], en.stats[k]?.[0]),
    label: LS(s[1], en.stats[k]?.[1]),
  })),
  rail: it.rail.map((r, k) => ({
    _key: `rail-${String(r[0])}`,
    _type: 'uffRail',
    slot: String(r[0]),
    caption: LS(String(r[1]), String(en.rail[k]?.[1] ?? '')),
    tall: r[2] === true,
  })),
  faqTitle: LT(it.faqTitle, en.faqTitle),
  faq: it.faq.map((f, k) => ({
    _key: `faq-${k}`,
    _type: 'uffFaq',
    q: LS(f[0], en.faq[k]?.[0]),
    a: LT(f[1], en.faq[k]?.[1]),
  })),
  ctaKicker: LS(it.ctaKicker, en.ctaKicker),
  ctaTitle: LS(it.ctaTitle, en.ctaTitle),
  ctaTitleEm: LS(it.ctaTitleEm, en.ctaTitleEm),
  othersKicker: LS(it.othersKicker, en.othersKicker),
  othersTitle: LS(it.othersTitle, en.othersTitle),
  visitaTitle: LS(it.visita.title, en.visita.title),
  visitaTitleEm: LS(it.visita.titleEm, en.visita.titleEm),
  visitaLede: LT(it.visita.lede, en.visita.lede),
  visitaName: LS(it.visita.name, en.visita.name),
  visitaEmail: LS(it.visita.email, en.visita.email),
  visitaPhone: LS(it.visita.phone, en.visita.phone),
  visitaPeople: LS(it.visita.people, en.visita.people),
  visitaPeoplePh: LS(it.visita.peoplePh, en.visita.peoplePh),
  visitaWhen: LS(it.visita.when, en.visita.when),
  visitaWhenPh: LS(it.visita.whenPh, en.visita.whenPh),
  visitaMessage: LS(it.visita.message, en.visita.message),
  visitaMessagePh: LS(it.visita.messagePh, en.visita.messagePh),
  visitaSubmit: LS(it.visita.submit, en.visita.submit),
  visitaSending: LS(it.visita.sending, en.visita.sending),
  visitaMissing: LS(it.visita.missing, en.visita.missing),
  visitaDone: LT(it.visita.done, en.visita.done),
  visitaError: LT(it.visita.error, en.visita.error),
  contact: LS(it.contact, en.contact),
  visit: LS(it.visit, en.visit),
  bookNote: LS(it.bookNote, en.bookNote),
  ruleLeft: LS(it.ruleLeft, en.ruleLeft),
  ruleRight: LS(it.ruleRight, en.ruleRight),
  zonaDirections: LS(it.zonaDirections, en.zonaDirections),
  zonaVisit: LS(it.zonaVisit, en.zonaVisit),
  zonaPin: LS(it.zonaPin, en.zonaPin),
  othersAll: LS(it.othersAll, en.othersAll),
  seoTitle: LS(it.seo.title, en.seo.title),
  seoDesc: LT(it.seo.desc, en.seo.desc),
}

if (dry) {
  console.log(JSON.stringify(doc, null, 2))
  process.exit(0)
}

const existing = await client.getDocument('ufficioPage').catch(() => null)
if (existing && !force) {
  console.log('ufficioPage esiste già: nessuna scrittura (usa --force per riallineare ai dizionari).')
  process.exit(0)
}
const res = force
  ? await client.createOrReplace(doc)
  : await client.createIfNotExists(doc)
console.log(`${force ? 'createOrReplace' : 'createIfNotExists'} ok: ${res._id} (rev ${res._rev})`)
