/**
 * Docenti 2026/27 dal PDF del cliente "BIO + CV - docenti 2026 2027",
 * aggiornato col CSV "Qualifiche docenti 2026 2027" (14/12) —
 * idempotente.
 *
 * Fa quattro cose, solo sui 21 docenti del PDF e sui 7 corsi che copre:
 * 1. RUOLO: il campo `role` (it+en) viene dalla colonna "Qualifica sul
 *    sito" del CSV — testo del cliente, verbatim (l'inglese è nostro).
 *    Copre anche Zilocchi, Belli e Duranti (qualifica "ricavata dai
 *    corsi, da verificare" ma da mostrare).
 * 1b. NOME: per Daniela Galli e Luca Jacoboni il CSV chiede di mostrare
 *    anche il nome d'arte → "Daniela Galli (Dhany)", "Luca Jacoboni
 *    (Fosco17)".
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

/* qualifiche 2026/27 dalla colonna "Qualifica sul sito" del CSV */
const RUOLI = {
  'cristiano-santini': {
    it: 'Producer e sound engineer',
    en: 'Producer and sound engineer',
  },
  'nicolo-zilocchi': {
    it: 'Producer e tecnico del suono',
    en: 'Producer and sound technician',
  },
  'martina-torreggiani': {
    it: 'Cantante e cantautrice',
    en: 'Singer and songwriter',
  },
  'stefania-martin': {
    it: 'Cantante e vocalist',
    en: 'Singer and vocalist',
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
    it: 'Batterista',
    en: 'Drummer',
  },
  'michele-suzzi': {
    it: 'Producer e sound engineer',
    en: 'Producer and sound engineer',
  },
  'giacomo-golfieri': {
    it: 'Artist manager e A&R',
    en: 'Artist manager and A&R',
  },
  'matteo-cavallari': {
    it: 'Producer e autore',
    en: 'Producer and songwriter',
  },
  'emanuele-boselli': {
    it: 'Bassista e turnista',
    en: 'Bass player and session musician',
  },
  'andrea-belli': {
    it: 'Musicista e performer',
    en: 'Musician and performer',
  },
  'gianmaria-le-metre': {
    it: "Avvocato, diritto d'autore",
    en: 'Lawyer, copyright',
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
    it: 'Cantautrice e produttrice',
    en: 'Singer-songwriter and producer',
  },
  'paolo-torelli': {
    it: 'Chitarrista e autore',
    en: 'Guitarist and songwriter',
  },
  'lorenzo-duranti': {
    it: 'Musicista e performer',
    en: 'Musician and performer',
  },
  'andrea-ventura': {
    it: 'Batterista e percussionista',
    en: 'Drummer and percussionist',
  },
  'ilaria-ciampolini': {
    it: 'Tastierista e cantante',
    en: 'Keyboard player and singer',
  },
  'andrea-tinti': {
    it: 'Giornalista musicale',
    en: 'Music journalist',
  },
}

/* nomi da mostrare col nome d'arte, come chiede il CSV */
const NOMI = {
  'daniela-galli': 'Daniela Galli (Dhany)',
  'luca-jacoboni': 'Luca Jacoboni (Fosco17)',
}

/* senza bio nel PDF ("da chiedere"): la qualifica ora c'è (dal CSV,
   "ricavata dai corsi, da verificare"), la bio resta assente */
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
  let nNomi = 0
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

    const nomeNuovo = NOMI[slug]
    if (nomeNuovo && doc.name !== nomeNuovo) {
      patch.name = nomeNuovo
      nNomi++
      console.log(`nome   "${doc.name}" → "${nomeNuovo}"`)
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
    console.log(
      `\n[dry-run] ${nRuoli} ruoli, ${nNomi} nomi, ${nBio} bio, ${nCorsi} corsi da aggiornare`
    )
    return
  }
  if (nRuoli + nNomi + nBio + nCorsi === 0) {
    console.log('niente da fare: tutto già allineato')
    return
  }
  await tx.commit()
  console.log(
    `\n✓ aggiornati ${nRuoli} ruoli, ${nNomi} nomi, ${nBio} bio, ${nCorsi} corsi`
  )
}

main().catch((e) => {
  console.error(e.message)
  process.exit(1)
})
