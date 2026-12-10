/**
 * Testi SEO delle pagine corso — dal PDF del cliente "Testi SEO pagine
 * corso" (10/12/2026) e dal mockup "Urban Music Production - mockup e
 * specifiche SEO".
 *
 *   node scripts/seo-corsi.mjs            scrive su Sanity
 *   node scripts/seo-corsi.mjs --dry-run  stampa soltanto
 *
 * Idempotente: riscrive sempre gli stessi valori. I testi sono italiani
 * (il documento non ne ha di inglesi): sui campi nuovi scriviamo solo
 * `it` e la versione EN eredita l'italiano dal fallback di `l()`. Date e
 * modalità, che in inglese esistono già, le aggiorniamo in entrambe le
 * lingue per non lasciare "15 febbraio 2027" in mezzo a una pagina EN.
 */
import { readFileSync } from 'node:fs'

const env = Object.fromEntries(
  readFileSync(new URL('../.env.local', import.meta.url), 'utf8')
    .split('\n')
    .map((r) => r.match(/^([A-Z_]+)=(.*)$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2].trim().replace(/^"|"$/g, '')]),
)
const PID = env.SANITY_PROJECT_ID ?? 'if3942oc'
const DS = env.SANITY_DATASET ?? 'production'
const TOKEN = env.SANITY_WRITE_TOKEN
const BASE = `https://${PID}.api.sanity.io/v2023-05-03`
const DRY = process.argv.includes('--dry-run')

/* ————— occhielli ————— */
const UNI = 'Academy · Corso universitario'
const MASTER = 'Academy · Master'
const CUSTOM = 'Academy · Lezioni su misura'
const GRATIS = 'Academy · Alta formazione gratuita'

/* ————— calendario (pagina 9 del documento) ————— */
const FEB = { it: '15 febbraio 2027', en: '15 February 2027' }
const FEB_SCAD = { it: '31 gennaio 2027', en: '31 January 2027' }
const OTT = { it: '10 ottobre 2027', en: '10 October 2027' }
const OTT_SCAD = { it: '30 settembre 2027', en: '30 September 2027' }
/* "in sede, a Bologna" ovunque: pagine e schede */
const SEDE = { it: 'in sede, a Bologna', en: 'on site, in Bologna' }

const CORSI = {
  /* ——————————————— corsi universitari ——————————————— */
  'urban-music-production': {
    eyebrow: UNI,
    seoTitle:
      'Corso universitario di produzione musicale a Bologna | Urban Music Production',
    metaDescription:
      'Diventa produttore musicale con il Bachelor of Arts in Urban Music Production: beat, mix e release in studio, a Bologna.',
    h1Sub: 'Corso universitario di produzione musicale a Bologna',
    subtitle:
      'Beatmaking, sound design e mix su hip-hop, trap ed elettronica. Esci produttore musicale, con un Bachelor of Arts.',
    summary:
      'Corso universitario di produzione musicale. Beatmaking, sound design e mix su hip-hop, trap ed elettronica.',
    startDate: FEB,
    applicationDeadline: FEB_SCAD,
    mode: SEDE,
  },
  'music-technology': {
    eyebrow: UNI,
    seoTitle: 'Corso per tecnico del suono a Bologna | Music Technology',
    metaDescription:
      'Diventa tecnico del suono e fonico: registrazione, mix e live in uno studio SSL. Corso universitario internazionale a Bologna, dal 1999.',
    h1Sub: 'Corso universitario per tecnico del suono a Bologna',
    subtitle:
      'Registrazione, mix e tecnologie audio per creare brani con standard professionali. Esci tecnico del suono, con un titolo universitario.',
    summary:
      'Corso universitario per tecnico del suono. Strumenti audio e metodi di produzione per registrare e mixare con standard professionali.',
    startDate: OTT,
    applicationDeadline: OTT_SCAD,
    mode: SEDE,
  },
  'music-business': {
    eyebrow: UNI,
    seoTitle: 'Corso universitario di business musicale a Bologna | Music Business',
    metaDescription:
      'Management, editoria, distribuzione, live e diritti: il mestiere dietro la musica. Corso universitario a Bologna.',
    h1Sub: 'Corso universitario di business musicale a Bologna',
    subtitle:
      "Gestione artisti, edizioni, distribuzione, concerti e diritti: le professioni dietro la musica. Esci pronto a lavorare nell'industria musicale.",
    summary:
      'Corso universitario di business musicale. Gestione artisti, edizioni, distribuzione, concerti e tutela dei diritti.',
    startDate: OTT,
    applicationDeadline: OTT_SCAD,
    mode: SEDE,
  },
  'creative-musicianship': {
    eyebrow: UNI,
    seoTitle:
      'Corso universitario di canto e strumento a Bologna | Creative Musicianship',
    metaDescription:
      "Canto, chitarra, pianoforte, basso, batteria, fiati e archi: una lezione individuale a settimana e musica d'insieme. A Bologna.",
    h1Sub: 'Corso universitario di canto e strumento a Bologna',
    subtitle:
      "Canto e quasi tutti gli strumenti, con una lezione individuale a settimana e musica d'insieme. Esci musicista professionista, con un titolo universitario.",
    summary:
      'Corso universitario di canto e strumento. Voce e quasi tutti gli strumenti, con una lezione individuale a settimana e pratica di gruppo.',
    startDate: OTT,
    applicationDeadline: OTT_SCAD,
    mode: SEDE,
  },
  'popular-music-performance-songwriting': {
    eyebrow: UNI,
    seoTitle:
      'Corso di songwriting e performance a Bologna | Popular Music Performance & Songwriting',
    metaDescription:
      "Esibizione dal vivo e scrittura di brani, con produzioni reali e docenti attivi nell'industria. Corso universitario a Bologna.",
    h1Sub: 'Corso universitario di canto, strumento e songwriting a Bologna',
    subtitle:
      "Strumento, musica d'insieme e live showcase: dal palco alla scrittura del brano, con docenti attivi nell'industria. Esci artista e autore, con un Bachelor (Hons).",
    summary:
      'Corso universitario di performance e songwriting. Esibizione dal vivo e scrittura di brani, con produzioni reali.',
    startDate: FEB,
    applicationDeadline: FEB_SCAD,
    mode: SEDE,
  },
  'film-production': {
    eyebrow: UNI,
    seoTitle: 'Corso universitario di cinema a Bologna | Film Production',
    metaDescription:
      'Regia, riprese, montaggio e post-produzione, dalla sceneggiatura al film finito. Corso universitario di cinema a Bologna.',
    h1Sub: 'Corso universitario di cinema e produzione video a Bologna',
    subtitle:
      'Regia, riprese, montaggio e post-produzione, dalla sceneggiatura alla copia finale. Esci filmmaker, con un titolo universitario.',
    summary:
      'Corso universitario di cinema. Regia, riprese, montaggio e post-produzione, dalla sceneggiatura al film finito.',
    startDate: OTT,
    applicationDeadline: OTT_SCAD,
    mode: SEDE,
  },

  /* ——————————————— master ——————————————— */
  'professional-production-sound-design': {
    eyebrow: MASTER,
    seoTitle:
      'Master in produzione musicale e sound design a Bologna | Creative Hub',
    metaDescription:
      'Produzione avanzata e sound design, dalla fase artistica al master, con la dotazione dello studio SSL. Master a Bologna.',
    h1Sub: 'Master in produzione musicale e sound design a Bologna',
    subtitle:
      "Tecniche avanzate di produzione e progettazione sonora, dall'idea al master, con la dotazione tecnica dello studio.",
    summary:
      'Master in produzione musicale e sound design. Produzione avanzata e progettazione sonora, dalla fase artistica al master.',
    startDate: OTT,
    applicationDeadline: OTT_SCAD,
    mode: SEDE,
  },
  'professional-arrangement-composition': {
    eyebrow: MASTER,
    seoTitle: 'Master in arrangiamento e composizione a Bologna | Creative Hub',
    metaDescription:
      'Arrangiamenti e composizioni per dischi, spettacoli e produzioni audiovisive. Master in arrangiamento e composizione a Bologna.',
    h1Sub: 'Master in arrangiamento e composizione a Bologna',
    subtitle:
      'Scrivi arrangiamenti e composizioni per dischi, spettacoli e produzioni audiovisive.',
    summary:
      'Master in arrangiamento e composizione. Scrittura per dischi, spettacoli e produzioni audiovisive.',
    startDate: OTT,
    applicationDeadline: OTT_SCAD,
    mode: SEDE,
  },
  'musical-direction-planning-leadership': {
    eyebrow: MASTER,
    seoTitle: 'Master in direzione musicale a Bologna | Creative Hub',
    metaDescription:
      'Da esecutore a guida: dirigi un ensemble, progetta produzioni e gestisci un team. Master in direzione musicale a Bologna.',
    h1Sub: 'Master in direzione musicale a Bologna',
    subtitle:
      'Il passaggio da esecutore a guida: dirigi un ensemble, progetta produzioni e gestisci un team.',
    summary:
      'Master in direzione musicale. Da esecutore a guida di un ensemble, con la progettazione di produzioni e la gestione di un team.',
    startDate: OTT,
    applicationDeadline: OTT_SCAD,
    mode: SEDE,
  },

  /* ——————————————— lezioni su misura ———————————————
     H1 e struttura restano quelli di oggi: cambiano occhiello e, dove il
     documento li riscrive, title e description */
  'corso-custom-canto': {
    eyebrow: CUSTOM,
    seoTitle: 'Lezioni di canto a Bologna e online | Scuola di canto Creative Hub',
    metaDescription:
      'Lezioni di canto a Bologna e online, per tutti i livelli, anche se non hai mai cantato. Individuali e musica d’insieme. Prima lezione gratuita.',
  },
  'corso-custom-batteria-percussioni': {
    eyebrow: CUSTOM,
    seoTitle: 'Lezioni di batteria a Bologna, anche per adulti | Creative Hub',
    metaDescription:
      'Lezioni di batteria e percussioni a Bologna, anche di sera. Pacchetti da 4, 20 o 40 lezioni, sale e strumenti inclusi. Prima lezione gratuita.',
  },
  'corso-custom-dj': {
    eyebrow: CUSTOM,
    seoTitle: 'Corso DJ a Bologna, lezioni individuali | Creative Hub',
    metaDescription:
      'Impara a mixare in console: lezioni di DJ a Bologna, anche di sera, con attrezzatura inclusa. Pacchetti da 4, 20 o 40 lezioni. Prima lezione gratuita.',
  },
  'corso-custom-chitarra': { eyebrow: CUSTOM },
  'corso-custom-basso': { eyebrow: CUSTOM },
  'corso-custom-pianoforte-tastiere': { eyebrow: CUSTOM },
  'corso-custom-produzione-musicale': { eyebrow: CUSTOM },

  /* ——————————————— alta formazione gratuita ———————————————
     la parola "gratuito" oggi non compare in nessuna pagina: va in
     title, riga SEO e description */
  'tecnico-modellatore-3d': {
    eyebrow: GRATIS,
    seoTitle:
      'Corso di alta formazione gratuito in modellazione 3D a Bologna | Tecnico Modellatore 3D',
    metaDescription:
      'Corso IFTS di alta formazione gratuito a Bologna: personaggi e mondi virtuali con Blender e Unreal Engine, motion capture e VR. Finanziato dalla Regione.',
    h1Sub: 'Corso di alta formazione gratuito in modellazione 3D a Bologna',
  },
  'multimedia-sound-designer': {
    eyebrow: GRATIS,
    seoTitle:
      'Corso di alta formazione gratuito in sound design a Bologna | Multimedia Sound Designer',
    metaDescription:
      'Corso di alta formazione gratuito a Bologna: progetta e ottimizza l’audio di ambienti digitali, interattivi e immersivi. Finanziato dalla Regione.',
    h1Sub: 'Corso di alta formazione gratuito in sound design a Bologna',
  },
  'sound-design-immersivo': {
    eyebrow: GRATIS,
    seoTitle:
      'Corso di alta formazione gratuito in sound design immersivo a Bologna | Creative Hub',
    metaDescription:
      'Corso di alta formazione gratuito a Bologna: audio spaziale, Dolby Atmos e intelligenza artificiale per cinema, streaming e gaming.',
    h1Sub: 'Corso di alta formazione gratuito in sound design immersivo a Bologna',
  },
  'produzione-audio-spaziale-e-suoni-immersivi': {
    eyebrow: GRATIS,
    seoTitle:
      'Corso di alta formazione gratuito in audio immersivo e Dolby Atmos a Bologna | Creative Hub',
    metaDescription:
      'Corso di alta formazione gratuito a Bologna: audio immersivo in Dolby Atmos e surround 5.1 per cinema, TV e audiovisivo. Finanziato dalla Regione.',
    h1Sub:
      'Corso di alta formazione gratuito in audio immersivo e Dolby Atmos a Bologna',
  },
  'digital-composer-and-producer': {
    eyebrow: GRATIS,
    seoTitle:
      'Corso di alta formazione gratuito in composizione e produzione a Bologna | Digital Composer and Producer',
    metaDescription:
      'Corso di alta formazione gratuito a Bologna: composizione e produzione digitale con DAW, MIDI e strumenti virtuali. Finanziato dalla Regione.',
    h1Sub:
      'Corso di alta formazione gratuito in composizione e produzione musicale a Bologna',
  },
  'songwriter-and-vocal-artist': {
    eyebrow: GRATIS,
    seoTitle:
      'Corso di alta formazione gratuito in songwriting a Bologna | Songwriter and Vocal Artist',
    metaDescription:
      'Corso di alta formazione gratuito a Bologna: scrittura su commissione, co-writing e sync per pubblicità, cinema e audiovisivo. Finanziato dalla Regione.',
    h1Sub: 'Corso di alta formazione gratuito in songwriting e canto a Bologna',
  },
  'music-data-analyst-and-strategist': {
    eyebrow: GRATIS,
    seoTitle:
      'Corso di alta formazione gratuito in data analysis per la musica a Bologna | Music Data Analyst',
    metaDescription:
      'Corso di alta formazione gratuito a Bologna: dai dati di streaming e social alle strategie per artisti ed etichette. 380 ore, finanziate dalla Regione.',
    h1Sub:
      'Corso di alta formazione gratuito in analisi dei dati per la musica a Bologna',
  },
}

/* ————— campi nuovi: si scrive l'oggetto intero (solo `it`).
   Campi che esistono già in due lingue: si scrive dentro, chiave per
   chiave, per non cancellare l'inglese buono. ————— */
const NUOVI = {
  seoTitle: 'localeString',
  metaDescription: 'localeText',
  eyebrow: 'localeString',
  h1Sub: 'localeString',
}
const BILINGUI = ['startDate', 'applicationDeadline', 'mode']

async function api(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`)
  return res.json()
}

const q = encodeURIComponent(
  '*[_type=="course" && defined(slug.current)]{_id,"s":slug.current}',
)
const { result: docs } = await api(`/data/query/${DS}?query=${q}`)
const byslug = Object.fromEntries(docs.map((d) => [d.s, d._id]))

const mutations = []
let mancanti = 0
for (const [slug, testi] of Object.entries(CORSI)) {
  const id = byslug[slug]
  if (!id) {
    console.log(`!! nessun corso con slug ${slug}`)
    mancanti++
    continue
  }
  const set = {}
  for (const [campo, tipo] of Object.entries(NUOVI)) {
    if (testi[campo]) set[campo] = { _type: tipo, it: testi[campo] }
  }
  if (testi.subtitle) set.subtitle = { _type: 'localeText', it: testi.subtitle }
  /* il sommario è la descrizione nelle griglie: solo l'italiano, l'inglese
     resta quello già tradotto */
  if (testi.summary) set['summary.it'] = testi.summary
  for (const campo of BILINGUI) {
    if (!testi[campo]) continue
    set[`${campo}.it`] = testi[campo].it
    set[`${campo}.en`] = testi[campo].en
  }
  mutations.push({ patch: { id, set } })
  console.log(`${slug.padEnd(44)} ${Object.keys(set).length} campi`)
}

if (DRY) {
  console.log(`\n(dry run) ${mutations.length} corsi, ${mancanti} slug non trovati`)
} else {
  const res = await api(`/data/mutate/${DS}?returnIds=true`, { mutations })
  console.log(
    `\nscritti ${res.results?.length ?? 0} corsi, ${mancanti} slug non trovati`,
  )
}
