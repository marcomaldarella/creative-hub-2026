/**
 * Docenti 2026/27 dal PDF del cliente "BIO + CV - docenti 2026 2027" —
 * idempotente.
 *
 * Fa tre cose, solo sui 21 docenti del PDF e sui 7 corsi che il PDF copre:
 * 1. RUOLO: il campo `role` torna a essere un ruolo (it+en), non la
 *    colonna "insegna nei Corsi" che un giro precedente ci aveva
 *    riversato dentro. I ruoli sono ricavati dalle bio del PDF.
 *    Zilocchi, Belli e Duranti nel PDF non hanno bio ("da chiedere"):
 *    il loro ruolo NON si tocca.
 * 2. CORSI: gli array `teachers` dei corsi nominati dal PDF vengono
 *    riscritti nell'ordine delle righe del documento. Mappa dei nomi:
 *    Production → urban-music-production, Music Technology →
 *    music-technology, Professional Prod. and SD →
 *    professional-production-sound-design, Popular Music Perf. →
 *    popular-music-performance-songwriting, Creative Musicianship →
 *    creative-musicianship, Professional Comp. →
 *    professional-arrangement-composition, Music Business →
 *    music-business. Gli altri corsi (custom, finanziati, film,
 *    musical direction) NON vengono toccati.
 * 3. BIO: dalle bio già caricate si tolgono i marcatori markdown
 *    (**grassetto** e *corsivo*) rimasti come testo letterale.
 *
 * Uso: node scripts/docenti-2026-27.mjs [--dry-run]
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createClient } from '@sanity/client'

const dry = process.argv.includes('--dry-run')

/* il token in .env.local è in sola lettura: per scrivere serve quello
   del CLI (come gli altri seed del repo) */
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

/* ruoli dei docenti 2026/27, ricavati dalle bio del PDF */
const RUOLI = {
  'cristiano-santini': {
    it: 'Producer e sound engineer, Morphing Studio',
    en: 'Producer and sound engineer, Morphing Studio',
  },
  'martina-torreggiani': {
    it: 'Cantante, cantautrice e docente di canto',
    en: 'Singer, songwriter and vocal teacher',
  },
  'stefania-martin': {
    it: 'Cantante e vocalist, docente di canto pop-rock',
    en: 'Singer and vocalist, pop-rock vocal teacher',
  },
  'daniela-galli': {
    it: 'Cantante e autrice',
    en: 'Singer and songwriter',
  },
  'flavio-grilli': {
    it: 'Comunicazione e music business',
    en: 'Communications and music business',
  },
  'simone-giubbilei': {
    it: 'Batterista e musicista',
    en: 'Drummer and musician',
  },
  'michele-suzzi': {
    it: 'Producer e sound engineer',
    en: 'Producer and sound engineer',
  },
  'giacomo-golfieri': {
    it: 'Manager e A&R',
    en: 'Manager and A&R',
  },
  'matteo-cavallari': {
    it: 'Producer e autore',
    en: 'Producer and songwriter',
  },
  'emanuele-boselli': {
    it: 'Bassista, educational director',
    en: 'Bass player, educational director',
  },
  'gianmaria-le-metre': {
    it: "Avvocato, diritto d'autore e proprietà intellettuale",
    en: 'Lawyer, copyright and intellectual property',
  },
  'matteo-caselli': {
    it: 'Sound designer per videogiochi',
    en: 'Video game sound designer',
  },
  'luca-jacoboni': {
    it: 'Cantautore e producer',
    en: 'Singer-songwriter and producer',
  },
  'gaia-banfi': {
    it: 'Cantautrice, musicista e produttrice',
    en: 'Singer-songwriter, musician and producer',
  },
  'paolo-torelli': {
    it: 'Chitarrista e autore',
    en: 'Guitarist and songwriter',
  },
  'andrea-ventura': {
    it: 'Batterista',
    en: 'Drummer',
  },
  'ilaria-ciampolini': {
    it: 'Tastierista e cantante',
    en: 'Keyboard player and singer',
  },
  'andrea-tinti': {
    it: 'Giornalista e autore',
    en: 'Journalist and author',
  },
}

/* senza bio nel PDF ("da chiedere"): fanno parte della lista corsi ma il
   ruolo resta quello che c'è */
const SENZA_BIO = ['nicolo-zilocchi', 'andrea-belli', 'lorenzo-duranti']

/* corsi → docenti, nell'ordine delle righe del PDF */
const CORSI = {
  'urban-music-production': [
    'cristiano-santini',
    'nicolo-zilocchi',
    'simone-giubbilei',
    'michele-suzzi',
    'matteo-cavallari',
    'matteo-caselli',
    'luca-jacoboni',
    'andrea-tinti',
  ],
  'music-technology': [
    'cristiano-santini',
    'nicolo-zilocchi',
    'simone-giubbilei',
    'michele-suzzi',
    'matteo-cavallari',
    'matteo-caselli',
    'luca-jacoboni',
    'andrea-tinti',
  ],
  'professional-production-sound-design': ['cristiano-santini'],
  'popular-music-performance-songwriting': [
    'martina-torreggiani',
    'stefania-martin',
    'daniela-galli',
    'emanuele-boselli',
    'andrea-belli',
    'gaia-banfi',
    'paolo-torelli',
    'lorenzo-duranti',
    'andrea-ventura',
    'ilaria-ciampolini',
    'andrea-tinti',
  ],
  'creative-musicianship': [
    'martina-torreggiani',
    'stefania-martin',
    'daniela-galli',
    'emanuele-boselli',
    'andrea-belli',
    'gaia-banfi',
    'paolo-torelli',
    'lorenzo-duranti',
    'andrea-ventura',
    'ilaria-ciampolini',
    'andrea-tinti',
  ],
  'professional-arrangement-composition': [
    'martina-torreggiani',
    'stefania-martin',
    'daniela-galli',
  ],
  'music-business': ['flavio-grilli', 'giacomo-golfieri', 'gianmaria-le-metre'],
}

const idOf = (slug) => `teacher-${slug}`

async function main() {
  const slugs = [...new Set([...Object.keys(RUOLI), ...SENZA_BIO])]
  const docs = await client.fetch(
    '*[_type == "teacher" && _id in $ids]{_id, name, role, "bioIt": bio.it, "bioEn": bio.en}',
    { ids: slugs.map(idOf) }
  )
  const byId = new Map(docs.map((d) => [d._id, d]))

  const mancanti = slugs.filter((s) => !byId.has(idOf(s)))
  if (mancanti.length) {
    console.error('✗ docenti non trovati in Sanity:', mancanti.join(', '))
    process.exit(1)
  }

  const tx = client.transaction()
  let nRuoli = 0
  let nBio = 0

  for (const [slug, ruolo] of Object.entries(RUOLI)) {
    const doc = byId.get(idOf(slug))
    const patch = {}

    const vecchio = doc.role ?? {}
    if (vecchio.it !== ruolo.it || vecchio.en !== ruolo.en) {
      patch.role = { _type: 'localeString', ...ruolo }
      nRuoli++
      console.log(
        `ruolo  ${doc.name}: ${JSON.stringify(vecchio.it ?? null)} → "${ruolo.it}"`
      )
    }

    /* via i marcatori markdown rimasti nel testo piatto */
    for (const [campo, testo] of [
      ['bio.it', doc.bioIt],
      ['bio.en', doc.bioEn],
    ]) {
      if (testo && /\*/.test(testo)) {
        patch[campo] = testo.replace(/\*{1,2}([^*]+)\*{1,2}/g, '$1')
        nBio++
        console.log(`bio    ${doc.name}: tolti i marcatori * da ${campo}`)
      }
    }

    if (Object.keys(patch).length && !dry) {
      tx.patch(idOf(slug), (p) => p.set(patch))
    }
  }

  let nCorsi = 0
  for (const [corso, docenti] of Object.entries(CORSI)) {
    const attuale = await client.fetch(
      '*[_type == "course" && slug.current == $s][0]{_id, "t": teachers[]._ref}',
      { s: corso }
    )
    if (!attuale?._id) {
      console.error(`✗ corso non trovato: ${corso}`)
      process.exit(1)
    }
    const nuovi = docenti.map(idOf)
    if (JSON.stringify(attuale.t ?? []) !== JSON.stringify(nuovi)) {
      nCorsi++
      console.log(`corso  ${corso}: ${(attuale.t ?? []).length} → ${nuovi.length} docenti`)
      if (!dry) {
        tx.patch(attuale._id, (p) =>
          p.set({
            teachers: nuovi.map((id) => ({
              _key: id,
              _type: 'reference',
              _ref: id,
            })),
          })
        )
      }
    }
  }

  if (dry) {
    console.log(`\n[dry-run] ${nRuoli} ruoli, ${nBio} bio, ${nCorsi} corsi da aggiornare`)
    return
  }
  if (nRuoli + nBio + nCorsi === 0) {
    console.log('niente da fare: tutto già allineato')
    return
  }
  await tx.commit()
  console.log(`\n✓ aggiornati ${nRuoli} ruoli, ${nBio} bio, ${nCorsi} corsi`)
}

main().catch((e) => {
  console.error(e.message)
  process.exit(1)
})
