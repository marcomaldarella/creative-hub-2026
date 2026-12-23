/**
 * Testi delle due landing col PRIMO ANNO ACCELERATO (PDF cliente
 * "Creative_Hub_Landing_primo_anno_accelerato_modifiche", 23/12/2026).
 *
 * Nel PDF sono in giallo i testi che cambiano rispetto alle schede di
 * oggi: qui ci sono per intero, verbatim, pronti da scrivere su un
 * documento corso. Tutto passa dai campi editabili, nessun testo è
 * cablato nel codice — il cliente può poi riscriverli dallo Studio.
 *
 * ⚠️ NON si scrive sulle schede attuali: quelle tengono i prezzi e le
 * date di ottobre. Le due pagine accelerate sono documenti NUOVI, con
 * uno slug loro (il 23/12 nello Studio c'è un duplicato di Urban ancora
 * con lo slug `urban-music-production`: due documenti con lo stesso slug
 * e la pagina ne pesca uno a caso).
 *
 * Uso:
 *   node scripts/testi-primo-anno-accelerato.mjs --corso urban --slug <slug-nuovo>
 *   node scripts/testi-primo-anno-accelerato.mjs --corso urban --slug <slug-nuovo> --apply
 *   ... --id <_id>        scrive su un documento preciso (anche una bozza)
 *   ... --solo-ammissioni scrive solo la sezione Ammissioni
 *
 * Senza --apply non scrive niente: stampa campo per campo cosa farebbe.
 * Idempotente: rilanciarlo riscrive gli stessi valori.
 */

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { createClient } from '@sanity/client'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const env = {}
for (const line of readFileSync(join(root, '.env.local'), 'utf8').split('\n')) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
  if (m) env[m[1]] = m[2].trim()
}

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  token: env.SANITY_WRITE_TOKEN || env.SANITY_API_TOKEN,
  apiVersion: '2026-07-01',
  useCdn: false,
})

/* _key obbligatoria su ogni voce di array scritta via API, se no lo
   Studio non sa tenere l'ordine e il drag&drop impazzisce */
const keyed = (arr, prefisso) =>
  arr.map((v, i) => ({ _key: `${prefisso}-${i + 1}`, ...v }))

const it = (v) => ({ it: v })

/* l'elenco a destra e i due riquadri sono identici sulle due schede:
   nel PDF cambiano solo rispetto a oggi, non fra un corso e l'altro */
const PERKS = keyed(
  [
    { title: it('Tasso zero'), text: it('Nessun interesse sulle rate.') },
    {
      title: it('Borse di studio'),
      linkLabel: it('Chiedi quali sono disponibili'),
      linkOrigin: 'ammissioni_borse',
    },
    {
      title: it('Career Service'),
      text: it('Stage, audizioni e contatti con etichette.'),
    },
    {
      title: it('Tasse universitarie'),
      text: it('Già comprese nella retta.'),
    },
  ],
  'perk'
)

const FEES = {
  title: it('Il tuo percorso, la tua retta'),
  text: it('Prima capisci se il corso fa per te. Poi vediamo insieme costi e agevolazioni.'),
}

const PLANS = keyed(
  [
    {
      label: it('Cosa trovi'),
      big: it('1 a 1'),
      small: it('con i docenti'),
      text: it('Lezioni individuali, laboratori e workshop con professionisti del settore.'),
    },
    {
      label: it('Rette e agevolazioni'),
      big: it('Tasso zero'),
      small: it('sulle rate'),
      text: it("Corso e tasse universitarie in un'unica retta. Ti diamo tutte le cifre prima dell'iscrizione."),
      linkLabel: it('Richiedi rette e agevolazioni'),
      linkOrigin: 'ammissioni_rette',
    },
  ],
  'plan'
)

const BAND = {
  title: it('Venti posti.'),
  text: it('Requisito: diploma di scuola superiore o titolo estero equivalente'),
}

/* nel PDF il secondo messaggio è tagliato dal margine ("Primo anno
   accelerato,"): la frase intera l'ha data Marco il 23/12 */
const MARQUEE = keyed(
  [
    it("Candidature aperte per l'ingresso di febbraio 2027"),
    it("Primo anno accelerato per l'ingresso di febbraio 2027"),
  ],
  'mq'
).map(({ _key, it: v }) => ({ _key, it: v }))

const FAQ_ACCELERATO = {
  title: it('Che cosa significa "primo anno accelerato"?'),
  text: it(
    'Entri a febbraio invece che a ottobre e completi il primo anno entro luglio, con lezioni dedicate. Contenuti e crediti sono gli stessi. Dal secondo anno segui il calendario regolare.'
  ),
}

const CORSI = {
  urban: {
    nome: 'Urban Music Production',
    testata: {
      eyebrow: it('Academy · Corso universitario · Ingresso di febbraio'),
      h1Sub: it('Corso universitario di produzione musicale a Bologna, con primo anno accelerato'),
      subtitle: it(
        "Beatmaking, sound design e mix su hip-hop, trap ed elettronica. Entri a febbraio, completi il primo anno entro luglio e prosegui con chi ha iniziato a ottobre, senza perdere un anno. Esci produttore musicale, con un Bachelor of Arts."
      ),
      duration: it('tre anni, il primo accelerato'),
      startDate: it('febbraio 2027'),
      applicationDeadline: it('31 gennaio 2027'),
      mode: it('in sede e online, a Bologna'),
      marqueeMessages: MARQUEE,
    },
    struttura: {
      structureIntro: it(
        'Il corso dura tre anni full-time, con il primo anno accelerato. Ogni anno unisce laboratorio, teoria e lezioni individuali.'
      ),
      structure: keyed(
        [
          {
            title: it('Primo anno accelerato'),
            text: it(
              'Da febbraio a luglio 2027, con lezioni dedicate, webinar e contenuti online da seguire in autonomia. Fondamenti di beatmaking, teoria applicata alla musica elettronica, primi strumenti DAW e lezioni individuali.'
            ),
          },
          {
            title: it('Secondo anno'),
            text: it(
              "Da ottobre 2027, con le altre classi e il calendario regolare. Sound design avanzato, mix e mastering, primi progetti con artisti del network. Music business e diritto d'autore."
            ),
          },
        ],
        'str'
      ),
    },
    ammissioni: {
      admissionsIntro: it(
        "Si entra con un colloquio, non con un'audizione: non serve saper già suonare o leggere la musica."
      ),
      admissions: keyed(
        [
          {
            title: it('Requisiti di ammissione'),
            text: it(
              "Diploma di scuola superiore, o titolo estero equivalente. Un colloquio motivazionale, non un'audizione: non serve saper già suonare o leggere la musica."
            ),
          },
          {
            title: it('Date del corso e scadenze'),
            text: it('Inizio corso: febbraio 2027. Candidati entro il 31 gennaio. Venti posti.'),
          },
          {
            title: it('Rette e pagamento'),
            text: it(
              "Un anticipo all'iscrizione, poi rate mensili senza interessi. Le tasse universitarie sono già comprese. Ti presentiamo tutte le cifre al colloquio."
            ),
          },
          {
            title: it('Opportunità di finanziamento'),
            text: it(
              'Rate a tasso zero senza interessi. Borse di studio disponibili: scrivici per sapere quali.'
            ),
          },
          {
            title: it('Open day, colloqui e workshop di prova'),
            text: it('Vieni a vedere prima di candidarti. Puoi partecipare anche con i tuoi genitori.'),
          },
        ],
        'amm'
      ),
      admissionsPerks: PERKS,
      admissionsFees: FEES,
      admissionsPlans: PLANS,
      admissionsBand: BAND,
    },
    /* la panoramica è un localeBlock: il paragrafo nuovo è il terzo */
    panoramica: [
      'Non è una scuola di produzione musicale come le altre: da Creative Hub Academy esci con un titolo universitario, non con un attestato di partecipazione.',
      "Ableton, Pro Tools, FL Studio, sintetizzatori e plugin professionali dal primo giorno. Le stesse macchine che trovi negli studi dove andrai a lavorare. La teoria c'è, ma è tarata su hip-hop, rap, R&B ed elettronica — non sul solfeggio. Se non sai leggere uno spartito non è un problema: si parte da come funziona un beat.",
      "Durante il percorso lavori su progetti reali con artisti e aziende del network. Il portfolio te lo costruisci prima del titolo, non dopo. Con l'ingresso di febbraio il primo anno è accelerato: stessi contenuti e stessi crediti, in meno mesi. Il secondo e il terzo anno seguono il calendario regolare.",
    ],
  },

  popular: {
    nome: 'Popular Music Performance & Songwriting',
    testata: {
      eyebrow: it('Academy · Corso universitario · Ingresso di febbraio'),
      h1Sub: it(
        'Corso universitario di canto, strumento e songwriting a Bologna, con primo anno accelerato'
      ),
      subtitle: it(
        "Strumento, musica d'insieme e live showcase: dal palco alla scrittura del brano, con docenti attivi nell'industria. Entri a febbraio, completi il primo anno entro luglio e prosegui con chi ha iniziato a ottobre, senza perdere un anno. Esci artista e autore, con un Bachelor (Hons)."
      ),
      duration: it('tre anni, il primo accelerato'),
      startDate: it('febbraio 2027'),
      applicationDeadline: it('31 gennaio 2027'),
      mode: it('in sede e online, a Bologna'),
      marqueeMessages: MARQUEE,
    },
    struttura: {
      structureIntro: it(
        'La triennale in Popular Music Performance & Songwriting è un percorso che unisce performance, scrittura e tecnologia, con stage nelle industrie creative per portare formazione e carriera più vicine.'
      ),
      structure: keyed(
        [
          {
            title: it('Durata e frequenza'),
            text: it(
              'Durata: 3 anni, con il primo anno accelerato. Come studente full-time, avrai accesso a un percorso formativo comprensivo di ben 1.500 ore di studio, tra lezioni dinamiche e approfondimenti individuali.\n' +
                'Il primo anno va da febbraio a luglio 2027, con lezioni dedicate, webinar e contenuti online da seguire in autonomia. Da ottobre 2027 ti unisci alle altre classi e segui il calendario accademico regolare.\n' +
                'La frequenza ad almeno il 75% delle attività didattiche è essenziale per il tuo successo formativo, con possibilità di accomodamenti su autorizzazione del Direttore per situazioni particolari. Il percorso comprende anche lezioni individuali.'
            ),
          },
        ],
        'str'
      ),
    },
    ammissioni: {
      /* due paragrafi: l'attacco grosso e, sotto, il requisito */
      admissionsIntro: it(
        "L'ammissione è subordinata a colloquio attitudinale ed eventuali verifiche integrative delle esperienze pregresse: discuteremo insieme delle tue motivazioni e aspettative relative al corso, per comprendere meglio i tuoi obiettivi educativi e professionali.\n" +
          "Inoltre, per accedere al corso devi possedere un diploma di scuola secondaria superiore o altro titolo di studio conseguito all'estero e riconosciuto idoneo da Creative Hub Academy."
      ),
      admissions: keyed(
        [
          {
            title: it('Candidati online'),
            text: it('Compili il modulo con i tuoi dati. Ti ricontattiamo per fissare il colloquio.'),
          },
          {
            title: it('Colloquio individuale'),
            text: it(
              'Parliamo di te, di cosa ascolti e di cosa vuoi produrre. Puoi venire anche con i tuoi genitori.'
            ),
          },
          {
            title: it('Conferma il posto'),
            text: it('Ti iscrivi e inizi a febbraio in via del Tappezziere, a Bologna.'),
          },
        ],
        'amm'
      ),
      admissionsPerks: PERKS,
      admissionsFees: FEES,
      admissionsPlans: PLANS,
      admissionsBand: BAND,
    },
    panoramica: [
      "Popular Music Performance & Songwriting è il corso universitario di songwriting e performance di Creative Hub Academy, a Bologna e online. È pensato per chi canta, suona e scrive le proprie canzoni. Lavori su presenza scenica e scrittura del brano, poi sulle tecnologie per produrlo e pubblicarlo. Ti esibisci sul palco dell'Academy e nei locali di Bologna, segui masterclass con artisti affermati e impari a vivere della tua musica. Bachelor of Arts in partnership con Coventry University, venti posti. Con l'ingresso di febbraio il primo anno è accelerato: stessi contenuti e stessi crediti, in meno mesi. Il secondo e il terzo anno seguono il calendario regolare.",
    ],
  },
}

/* ————— riga di comando ————— */
const argv = process.argv.slice(2)
const flag = (n) => {
  const i = argv.indexOf(n)
  return i >= 0 ? argv[i + 1] : undefined
}
const corso = flag('--corso')
const slug = flag('--slug')
const id = flag('--id')
const apply = argv.includes('--apply')
const soloAmm = argv.includes('--solo-ammissioni')

if (!CORSI[corso] || (!slug && !id)) {
  console.error('Uso: --corso urban|popular (--slug <slug> | --id <_id>) [--apply] [--solo-ammissioni]')
  process.exit(1)
}

const dati = CORSI[corso]

/* perspective 'raw': il client 7 di default vede solo i pubblicati, e
   così un duplicato ancora in bozza (che è esattamente il caso di
   queste due pagine) non verrebbe fuori */
const raw = { perspective: 'raw' }
const doc = id
  ? await client.fetch('*[_id == $id][0]{_id, "slug": slug.current, "titolo": title.it}', { id }, raw)
  : await client.fetch(
      '*[_type == "course" && slug.current == $slug]{_id, "slug": slug.current, "titolo": title.it}',
      { slug },
      raw
    )
const trovati = Array.isArray(doc) ? doc : doc ? [doc] : []

if (!trovati.length) {
  console.error(`Nessun documento per ${id ? `_id ${id}` : `slug ${slug}`}.`)
  process.exit(1)
}
if (trovati.length > 1) {
  console.error(`Attenzione: ${trovati.length} documenti con lo slug "${slug}" —`)
  for (const d of trovati) console.error(`  ${d._id}`)
  console.error('Dai alla pagina accelerata uno slug suo, oppure passa --id.')
  process.exit(1)
}

const target = trovati[0]

/* rete di sicurezza: le schede di oggi tengono i prezzi e le date di
   ottobre, e sono LIVE. Ci si scrive sopra solo dicendolo per esteso */
const SCHEDE_ATTUALI = [
  'course-uni-urban-music-production',
  'course-uni-popular-music',
]
if (
  SCHEDE_ATTUALI.includes(target._id.replace(/^drafts\./, '')) &&
  !argv.includes('--anche-sulle-schede-attuali')
) {
  console.error(
    `${target._id} è la scheda attuale, quella con i prezzi e l'ingresso di ottobre.\n` +
      'Le pagine accelerate sono documenti nuovi, con uno slug loro.\n' +
      'Se vuoi davvero sovrascrivere questa: --anche-sulle-schede-attuali'
  )
  process.exit(1)
}

/* blocchi del body: il localeBlock vuole _key e _type su ogni paragrafo */
const blocchi = (paragrafi) =>
  paragrafi.map((testo, i) => ({
    _key: `pan-${i + 1}`,
    _type: 'block',
    style: 'normal',
    markDefs: [],
    children: [{ _key: `pan-${i + 1}-0`, _type: 'span', marks: [], text: testo }],
  }))

const patch = soloAmm
  ? { ...dati.ammissioni }
  : {
      ...dati.testata,
      ...dati.struttura,
      ...dati.ammissioni,
      'body.it': blocchi(dati.panoramica),
    }

console.log(`${dati.nome} → ${target._id} (${target.titolo})\n`)
for (const [campo, valore] of Object.entries(patch)) {
  const anteprima =
    typeof valore === 'object' && valore?.it
      ? valore.it
      : Array.isArray(valore)
        ? `${valore.length} voci`
        : JSON.stringify(valore).slice(0, 80)
  console.log(`  ${campo.padEnd(22)} ${String(anteprima).slice(0, 96)}`)
}

/* la FAQ nuova va IN CIMA e solo se non c'è già */
const faqAttuali = await client.fetch('*[_id == $id][0].faq', { id: target._id })
const giaC = (faqAttuali ?? []).some((f) => f?.title?.it === FAQ_ACCELERATO.title.it)
console.log(
  `\n  faq                    ${giaC ? 'già presente, non la ritocco' : 'aggiungo in cima "Che cosa significa…"'}`
)

if (!apply) {
  console.log('\nDry-run: non ho scritto niente. Rilancia con --apply.')
  process.exit(0)
}

let tx = client.patch(target._id).set(patch)
if (!giaC) {
  tx = tx.setIfMissing({ faq: [] }).insert('before', 'faq[0]', [{ _key: 'faq-accelerato', ...FAQ_ACCELERATO }])
}
await tx.commit()
console.log('\nScritto.')
