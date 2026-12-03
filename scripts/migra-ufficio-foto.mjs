/**
 * Porta le foto della landing /prenota/ufficio DENTRO il doc singleton
 * `ufficioPage` (voce unica "Landing Ufficio" dello Studio), copiando i
 * riferimenti asset dagli slot del doc `sectionMediaUfficio` e gli alt
 * dai dizionari. Nessun re-upload: stessi asset.
 *
 * Idempotente: un gruppo (heroFotos / fotos dei blocchi / zonaFotos /
 * image del rail / ufficiDisponibili) già compilato non viene toccato;
 * --force lo riscrive dagli slot.
 *
 * Uso: node scripts/migra-ufficio-foto.mjs [--dry-run] [--force]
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

const [sm, page, settings] = await Promise.all([
  client.fetch('*[_id == "sectionMediaUfficio"][0]{ slots }'),
  client.getDocument('ufficioPage'),
  client.fetch('*[_id == "siteSettings"][0]{ ufficiDisponibili }'),
])
if (!page) throw new Error('ufficioPage non esiste: lancia prima seed-ufficio-testi.mjs')
const bySlot = new Map((sm?.slots ?? []).map((s) => [s.slot, s.image]))

const LS = (i, e) => ({ _type: 'localeString', it: i ?? '', en: e ?? '' })
const fotoOf = (slot, altIt, altEn, prefix, k) => {
  const image = bySlot.get(slot)
  if (!image?.asset) return null
  return { _key: `${prefix}-${k}`, _type: 'uffFoto', image, alt: LS(altIt, altEn) }
}
const group = (slots, altsIt, altsEn, prefix) =>
  slots.map((slot, k) => fotoOf(slot, altsIt?.[k], altsEn?.[k], prefix, k)).filter(Boolean)

const set = {}

/* hero */
const HERO = ['hero-01-ufficio-postazioni', 'hero-02-ufficio-tavolo-tondo', 'hero-03-ufficio-vetrata', 'hero-04-scrivania-vista-alberi', 'hero-05-ingresso-cw300', 'hero-06-corridoio-cw300', 'hero-07-corridoio-cw301']
if (force || !page.heroFotos?.length)
  set.heroFotos = group(HERO, it.heroAlts, en.heroAlts, 'hero')

/* blocchi vita nell'hub */
const FEAT_SLOTS = [
  ['ristoro-01-vending', 'ristoro-02-angolo-caffe', 'ristoro-03-tavolino-culture'],
  ['riunioni-01-sala-tavolo-vetro', 'riunioni-02-sala-ingresso', 'riunioni-03-brainstorming-room', 'riunioni-04-sala-formazione'],
  ['relax-01-lounge', 'relax-02-divano-parete-3d', 'relax-03-divani', 'relax-04-banano'],
]
const FEAT_ALTS = ['ristoro', 'riunioni', 'relax']
;(page.features ?? []).forEach((f, k) => {
  if (!FEAT_SLOTS[k]) return
  if (!force && f.fotos?.length) return
  set[`features[_key=="${f._key}"].fotos`] = group(
    FEAT_SLOTS[k],
    it.featureAlts[FEAT_ALTS[k]],
    en.featureAlts[FEAT_ALTS[k]],
    `feat-${k}`
  )
})

/* zona */
if (force || !page.zonaFotos?.length)
  set.zonaFotos = group(
    ['zona-01-ingresso-esterno', 'zona-02-facciata'],
    it.zonaPhotoAlts,
    en.zonaPhotoAlts,
    'zona'
  )

/* rail: image dentro le voci esistenti, agganciata per slot */
;(page.rail ?? []).forEach((r) => {
  if (!r.slot) return
  if (!force && r.image?.asset) return
  const image = bySlot.get(r.slot)
  if (image?.asset) set[`rail[_key=="${r._key}"].image`] = image
})

/* disponibilità dal sito */
if (force || typeof page.ufficiDisponibili !== 'number') {
  if (typeof settings?.ufficiDisponibili === 'number')
    set.ufficiDisponibili = settings.ufficiDisponibili
}

if (!Object.keys(set).length) {
  console.log('niente da migrare (tutto già compilato).')
  process.exit(0)
}
if (dry) {
  console.log(Object.keys(set).join('\n'))
  process.exit(0)
}
const res = await client.patch('ufficioPage').set(set).commit()
console.log(`migrati ${Object.keys(set).length} campi (rev ${res._rev})`)
