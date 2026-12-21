/**
 * Toglie i link morti dai contenuti Sanity (21/12/2026).
 *
 * Sono tutti eredità dell'import da WordPress: allegati che vivevano su
 * bologna-creativehub.it/wp-content (il vecchio dominio oggi reindirizza
 * al sito nuovo, che quei file non li ha) e pagine di terzi sparite
 * (bolognatechweek.com, mugbo.it, itsadrianolivetti.it: il dominio non
 * risolve nemmeno più).
 *
 * In tutti i casi il paragrafo ERA il link: non c'è testo da salvare, e
 * lasciarlo scritto in chiaro vorrebbe dire lasciare in pagina un
 * "SCARICA IL REGOLAMENTO" che non scarica niente. Quindi via il blocco
 * intero, e via anche la riga che lo annunciava ("ISCRIZIONI QUI:") dove
 * resterebbe appesa nel vuoto.
 *
 * Idempotente: se i blocchi non ci sono più non fa nulla.
 * Esegui: node scripts/patch-link-morti.mjs [--apply]
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createClient } from '@sanity/client'

function writeToken() {
  if (process.env.SANITY_WRITE_TOKEN) return process.env.SANITY_WRITE_TOKEN
  try {
    const cfg = JSON.parse(
      readFileSync(join(homedir(), '.config/sanity/config.json'), 'utf8'),
    )
    if (cfg.authToken) return cfg.authToken
  } catch {}
  return process.env.SANITY_API_TOKEN
}

const APPLY = process.argv.includes('--apply')

const client = createClient({
  projectId: 'if3942oc',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: writeToken(),
})

/* gli url verificati morti, uno per uno, anche con un browser vero:
   i 403 che arrivano dal vecchio dominio non sono anti-bot, è il sito
   nuovo che risponde al posto suo e quei file non ce li ha */
const MORTI = [
  'https://bologna-creativehub.it/wp-content/uploads/2022/09/Approfondimenti-e-regolamento-1.pdf',
  'https://bologna-creativehub.it/wp-content/uploads/2022/09/All-1.docx.pdf',
  'https://bologna-creativehub.it/wp-content/uploads/2022/09/All-2.-BAT21_piano-dei-conti-call.xlsx',
  'http://bologna-creativehub.it/wp-content/uploads/2024/10/REGOLAMENTO.pdf',
  'https://www.mugbo.it/progetti/battiti',
  'https://bolognatechweek.com/next/scheda-evento/ecommerce-ideas/',
  'https://bolognatechweek.com/next/scheda-evento/fantamusica/',
]

/* le righe che esistevano solo per introdurre il link appena tolto */
const INTRO_ORFANE = {
  'article-wp-cherry-un-bando-tira-laltro-e-arsoluta': ['p6_b0'],
  'article-wp-ecommerce-ideas-a-cura-di-maria-luisa-durso-9-dicembre-2024': ['p3_b0'],
  'article-wp-fantamusica-presentazione-a-cura-di-bubble-11-dicembre-2024': ['p3_b0'],
}

const PARTNER_URL_MORTO = {
  id: 'partner-its-academy-adriano-olivetti',
  url: 'https://www.itsadrianolivetti.it/',
}

const testo = (b) => (b.children ?? []).map((c) => c.text ?? '').join('')
const haLinkMorto = (b) =>
  (b.markDefs ?? []).some((d) => d._type === 'link' && MORTI.includes(d.href))

let toccati = 0

const articoli = await client.fetch(`*[_type == 'article' && defined(body)]{_id, body}`)

for (const doc of articoli) {
  const patch = {}
  let descrizione = []

  for (const [locale, blocks] of Object.entries(doc.body ?? {})) {
    if (!Array.isArray(blocks)) continue

    const daTogliere = new Set()
    for (const b of blocks) {
      if (!haLinkMorto(b)) continue
      /* sicurezza: si rimuove il blocco solo se è tutto lì dentro il link.
         Se un giorno un link morto comparisse in mezzo a una frase vera,
         qui ci si ferma e lo si segnala invece di mangiarsi il testo. */
      const soloLink = (b.children ?? []).every(
        (c) => (c.marks ?? []).some((m) =>
          (b.markDefs ?? []).some((d) => d._key === m && MORTI.includes(d.href)),
        ),
      )
      if (soloLink) daTogliere.add(b._key)
      else console.warn(`  !! ${doc._id} [${locale}] ${b._key}: link morto dentro una frase, lasciato a mano → ${JSON.stringify(testo(b).slice(0, 90))}`)
    }
    for (const k of INTRO_ORFANE[doc._id] ?? []) {
      if (blocks.some((b) => b._key === k)) daTogliere.add(k)
    }
    if (!daTogliere.size) continue

    patch[`body.${locale}`] = blocks.filter((b) => !daTogliere.has(b._key))
    descrizione.push(
      ...blocks
        .filter((b) => daTogliere.has(b._key))
        .map((b) => `    [${locale}] ${JSON.stringify(testo(b).slice(0, 80))}`),
    )
  }

  if (!Object.keys(patch).length) continue
  toccati++
  console.log(`\n${doc._id}`)
  console.log(descrizione.join('\n'))
  if (APPLY) await client.patch(doc._id).set(patch).commit()
}

/* il partner: la url non è cliccabile da nessuna parte nel sito, ma è
   comunque un indirizzo morto salvato nei contenuti */
const partner = await client.fetch(`*[_id == $id][0]{_id, name, url}`, {
  id: PARTNER_URL_MORTO.id,
})
if (partner?.url === PARTNER_URL_MORTO.url) {
  toccati++
  console.log(`\n${partner._id}\n    url rimossa: ${partner.url} (dominio non risolve)`)
  if (APPLY) await client.patch(partner._id).unset(['url']).commit()
}

console.log(
  `\n${toccati} documenti ${APPLY ? 'aggiornati' : 'da aggiornare'}` +
    (APPLY ? '' : ' — rilancia con --apply per scrivere'),
)
