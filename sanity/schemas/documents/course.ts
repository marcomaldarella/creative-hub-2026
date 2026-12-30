import { defineField, defineType } from 'sanity'

/* voce titolo+testo delle sezioni della scheda (competenze, accordion
   struttura/ammissioni/FAQ): nel testo un a-capo = nuovo paragrafo */
const schedaEntry = {
  type: 'object' as const,
  fields: [
    defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
    defineField({ name: 'text', title: 'Testo', type: 'localeText' }),
  ],
  preview: {
    select: { title: 'title.it', subtitle: 'text.it' },
  },
}

export const course = defineType({
  name: 'course',
  title: 'Corso',
  type: 'document',
  fieldsets: [
    {
      name: 'scheda',
      title: 'Scheda corso — sezioni',
      description:
        'Contenuti delle sezioni della pagina corso (competenze, struttura, ammissioni, FAQ). Le sezioni lasciate vuote mostrano la copy di default.',
      options: { collapsible: true, collapsed: true },
    },
    {
      name: 'ammissioni',
      title: 'Scheda corso — Ammissioni',
      description:
        'Tutta la sezione Ammissioni, campo per campo: introduzione, elenco a destra, punti numerati, rette e agevolazioni, i due riquadri e la fascia azzurra. Ogni campo lasciato vuoto mostra la copy di default — i corsi che tengono gli importi non si toccano.',
      options: { collapsible: true, collapsed: true },
    },
    {
      name: 'seo',
      title: 'Testi per la ricerca',
      description:
        'Title, descrizione e occhiello scritti per Google (documento "Testi SEO pagine corso"). Lasciati vuoti, la pagina se li costruisce da sola dal titolo del corso.',
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Titolo',
      type: 'localeString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title.it' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoria',
      type: 'reference',
      to: [{ type: 'courseCategory' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'types',
      title: 'Tipologia',
      description: 'Filtri academy: triennio, magistrale, finanziato, gratuito, custom.',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Triennio', value: 'triennio' },
          { title: 'Primo anno accelerato', value: 'accelerato' },
          { title: 'Magistrale', value: 'magistrale' },
          { title: 'Finanziato', value: 'finanziato' },
          { title: 'Gratuito', value: 'gratuito' },
          { title: 'Custom', value: 'custom' },
        ],
        layout: 'grid',
      },
    }),
    defineField({
      name: 'teachers',
      title: 'Docenti',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'teacher' }] }],
    }),
    defineField({
      name: 'summary',
      title: 'Sommario',
      description:
        'La descrizione nelle griglie corsi. Comincia dalla parola chiave, es. "Corso universitario di produzione musicale. Beatmaking, sound design e mix…".',
      type: 'localeText',
    }),
    /* ————— testi scritti per la ricerca (PDF "Testi SEO pagine corso",
       10/12/2026). Tutti facoltativi: senza, la pagina usa i fallback
       di prima (titolo del corso, sommario, categoria) ————— */
    defineField({
      name: 'noindex',
      title: 'Fuori da Google (noindex)',
      type: 'boolean',
      initialValue: false,
      description:
        'La pagina resta visibile sul sito e leggibile dai crawler (Meta e Google Ads comprese), ma dice ai motori di non indicizzarla ed esce dalla sitemap. Per le pagine delle campagne.',
      fieldset: 'seo',
    }),
    defineField({
      name: 'cardBadge',
      title: 'Badge verde sulla card',
      type: 'localeString',
      description:
        'Se compilato, nella griglia dei corsi la card mostra questo testo in un badge verde sopra il titolo, e la data di inizio va in grassetto. Es. "Primo anno accelerato".',
      fieldset: 'seo',
    }),
    defineField({
      name: 'seoTitle',
      title: 'Title SEO',
      type: 'localeString',
      description:
        'Il <title> della pagina. Se compilato sostituisce per intero quello automatico: niente "— creativehub" aggiunto in fondo. Es. "Corso universitario di produzione musicale a Bologna | Urban Music Production".',
      fieldset: 'seo',
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta description',
      type: 'localeText',
      description: 'Massimo 155 caratteri, mai uguale fra due pagine.',
      validation: (rule) => rule.max(300),
      fieldset: 'seo',
    }),
    defineField({
      name: 'eyebrow',
      title: 'Occhiello',
      type: 'localeString',
      description:
        '"Academy · " seguito dal tipo di corso: Corso universitario, Master, Lezioni su misura, Alta formazione gratuita. Vuoto = calcolato dal tipo di corso.',
      fieldset: 'seo',
    }),
    defineField({
      name: 'h1Sub',
      title: "Riga SEO dell'H1",
      type: 'localeString',
      description:
        'Seconda riga dentro il titolo grande, sotto il nome del corso: "Corso universitario di produzione musicale a Bologna". Solo se compilata.',
      fieldset: 'seo',
    }),
    defineField({
      name: 'subtitle',
      title: 'Sottotitolo',
      type: 'localeText',
      description:
        "Il paragrafo sotto il titolo, in testata. Vuoto = si usa il sommario.",
      fieldset: 'seo',
    }),
    defineField({
      name: 'body',
      title: 'Contenuto',
      type: 'localeBlock',
    }),
    defineField({
      name: 'coverImage',
      title: 'Immagine di copertina',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'gallery',
      title: 'Galleria',
      description: 'Altre foto del corso, oltre alla copertina.',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: { layout: 'grid' },
    }),
    defineField({
      name: 'editionStatus',
      title: 'Stato dell’edizione',
      description:
        'La pillola di stato nelle griglie (formazione finanziata). Vuoto = nessuna pillola.',
      type: 'string',
      options: {
        list: [
          { title: 'Corso in svolgimento', value: 'in-corso' },
          { title: 'Prossima edizione da annunciare', value: 'prossima-edizione' },
          { title: 'Iscrizioni aperte', value: 'iscrizioni-aperte' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'duration',
      title: 'Durata',
      type: 'localeString',
    }),
    defineField({
      name: 'durationShort',
      title: 'Durata — versione breve',
      description:
        'La riga meta della card nelle griglie, es. "3 mesi · 380 ore". Vuoto = si usa la durata estesa.',
      type: 'localeString',
    }),
    defineField({
      name: 'order',
      title: 'Ordine in griglia',
      description:
        'Numero crescente: decide la sequenza delle card. Vuoto = in fondo, in ordine alfabetico.',
      type: 'number',
    }),
    defineField({
      name: 'startDate',
      title: 'Inizio',
      description: 'Testo libero, es. "ottobre 2026".',
      type: 'localeString',
    }),
    defineField({
      name: 'applicationDeadline',
      title: 'Scadenza candidature',
      description:
        'Testo libero, es. "30 giugno 2026". Compilata, compare fra i dati della hero.',
      type: 'localeString',
    }),
    defineField({
      name: 'level',
      title: 'Livello',
      type: 'localeString',
    }),
    defineField({
      name: 'mode',
      title: 'Modalità',
      description: 'In sede / ibrido / online.',
      type: 'localeString',
    }),
    defineField({
      name: 'language',
      title: 'Lingua del corso',
      type: 'localeString',
    }),
    defineField({
      name: 'skillsLede',
      title: 'Competenze — sottotitolo',
      description: 'Il paragrafo sotto "Competenze che svilupperai".',
      type: 'localeText',
      fieldset: 'scheda',
    }),
    defineField({
      name: 'skills',
      title: 'Competenze',
      description:
        'Le card della griglia competenze (nella pagina demo sono 6). Le foto arrivano dalla galleria del corso.',
      type: 'array',
      of: [schedaEntry],
      fieldset: 'scheda',
    }),
    defineField({
      name: 'structureIntro',
      title: 'Struttura — introduzione',
      description:
        'I paragrafi a sinistra dell’accordion (un a-capo = nuovo paragrafo).',
      type: 'localeText',
      fieldset: 'scheda',
    }),
    defineField({
      name: 'structure',
      title: 'Struttura del corso',
      description: 'Le voci dell’accordion (es. Primo anno, Secondo anno…).',
      type: 'array',
      of: [schedaEntry],
      fieldset: 'scheda',
    }),
    defineField({
      name: 'admissionsKeys',
      title: 'Ammissioni — in breve',
      description: 'I punti elenco della colonna "In breve".',
      type: 'array',
      of: [{ type: 'localeString' }],
      fieldset: 'scheda',
    }),
    defineField({
      name: 'studioCards',
      title: 'Il tuo studio di lavoro — le foto',
      description:
        'Le card del carosello "Il tuo studio di lavoro": foto, titolo e descrizione. Vuoto, restano le quattro di default (regia SSL, sala live, cabine B-Ear, aule di produzione) uguali su tutte le schede. Le foto si ritagliano in 4:3.',
      type: 'array',
      of: [
        {
          type: 'object' as const,
          fields: [
            defineField({
              name: 'image',
              title: 'Foto',
              type: 'image',
              options: { hotspot: true },
            }),
            defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
            defineField({ name: 'text', title: 'Descrizione', type: 'localeText' }),
          ],
          preview: { select: { title: 'title.it', subtitle: 'text.it', media: 'image' } },
        },
      ],
      fieldset: 'scheda',
    }),
    defineField({
      name: 'admissions',
      title: 'Ammissioni — punti numerati',
      description:
        'I passaggi della sezione Ammissioni (01, 02, 03…). Quanti ne scrivi, tanti ne stampa: servono almeno tre, sotto non è una sequenza. Lasciato vuoto, restano i tre passaggi di default.',
      type: 'array',
      of: [schedaEntry],
      fieldset: 'ammissioni',
    }),
    defineField({
      name: 'marqueeMessages',
      title: 'Fascia scorrevole sotto la testata',
      description:
        'I messaggi che scorrono nella fascia azzurra sotto la testata (il default annuncia l’A.A. 27/28: su un ingresso di febbraio direbbe la cosa sbagliata). Il bottone "Candidati ora" resta. Vuoto, restano i messaggi di default.',
      type: 'array',
      of: [{ type: 'localeString' }],
      fieldset: 'ammissioni',
    }),
    defineField({
      name: 'admissionsIntro',
      title: 'Ammissioni — introduzione',
      description:
        'La riga sotto il titolo "Ammissioni". Vuota, resta quella di default (il colloquio invece dell’audizione).',
      type: 'localeText',
      fieldset: 'ammissioni',
    }),
    defineField({
      name: 'admissionsPerks',
      title: 'Ammissioni — elenco a destra',
      description:
        'Le voci della colonna a destra (oggi quattro: tasso zero, borse di studio, sconto, certificazione). Al posto del testo una voce può avere un link che apre il form contatti. Vuoto, restano le quattro voci di default.',
      type: 'array',
      of: [
        {
          type: 'object' as const,
          fields: [
            defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
            defineField({ name: 'text', title: 'Testo', type: 'localeText' }),
            defineField({
              name: 'linkLabel',
              title: 'Link al form (facoltativo)',
              description:
                'Compilato, sostituisce il testo con un link che apre il form contatti — es. "Chiedi quali sono disponibili".',
              type: 'localeString',
            }),
            defineField({
              name: 'linkOrigin',
              title: 'Origine del link',
              description:
                'Etichetta con cui la richiesta arriva in segreteria e nei dati delle campagne (es. ammissioni_borse). Senza, vale "ammissioni_voce".',
              type: 'string',
            }),
          ],
          preview: { select: { title: 'title.it', subtitle: 'text.it' } },
        },
      ],
      fieldset: 'ammissioni',
    }),
    defineField({
      name: 'admissionsFees',
      title: 'Ammissioni — blocco "Rette e agevolazioni"',
      description:
        'Titolo e riga di spiegazione a sinistra dei due riquadri. Vuoto, resta quello di default.',
      type: 'object',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
        defineField({ name: 'text', title: 'Testo', type: 'localeText' }),
      ],
      fieldset: 'ammissioni',
    }),
    defineField({
      name: 'admissionsPlans',
      title: 'Ammissioni — i due riquadri',
      description:
        'I riquadri accanto a "Rette e agevolazioni" (oggi full-time e part-time). Il testo grande accetta anche parole, non solo cifre: ci puoi scrivere "Tasso zero". Vuoti, restano i due riquadri con gli importi di default.',
      type: 'array',
      of: [
        {
          type: 'object' as const,
          fields: [
            defineField({
              name: 'label',
              title: 'Etichetta',
              description: 'La riga piccola in alto, es. "full-time · 3 anni".',
              type: 'localeString',
            }),
            defineField({
              name: 'big',
              title: 'Testo grande',
              description: 'Il numero o la parola in evidenza, es. "392€" oppure "Tasso zero".',
              type: 'localeString',
            }),
            defineField({
              name: 'small',
              title: 'Testo piccolo accanto',
              description: 'Sta sulla stessa riga del testo grande, es. "al mese". Facoltativo.',
              type: 'localeString',
            }),
            defineField({ name: 'text', title: 'Descrizione', type: 'localeText' }),
            defineField({
              name: 'linkLabel',
              title: 'Link al form (facoltativo)',
              description:
                'Compare sotto la descrizione e apre il form contatti — es. "Richiedi rette e agevolazioni".',
              type: 'localeString',
            }),
            defineField({
              name: 'linkOrigin',
              title: 'Origine del link',
              description:
                'Etichetta con cui la richiesta arriva in segreteria e nei dati delle campagne (es. ammissioni_rette). Senza, vale "ammissioni_rette".',
              type: 'string',
            }),
          ],
          preview: { select: { title: 'big.it', subtitle: 'label.it' } },
        },
      ],
      validation: (Rule) => Rule.max(2).warning('I riquadri in riga sono due: dal terzo in poi la griglia va a capo.'),
      fieldset: 'ammissioni',
    }),
    defineField({
      name: 'admissionsBand',
      title: 'Ammissioni — fascia azzurra',
      description:
        'La fascia in fondo alla sezione: riga grande e riga piccola sotto. Vuota, resta quella di default (venti posti e requisito di diploma).',
      type: 'object',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
        defineField({ name: 'text', title: 'Testo', type: 'localeString' }),
      ],
      fieldset: 'ammissioni',
    }),
    defineField({
      name: 'enrollment',
      title: 'Iscrizione',
      description:
        'Le voci dell’accordion "Iscrizione." dei corsi finanziati (scadenza, come iscriversi, costo). La sezione compare solo se compilata.',
      type: 'array',
      of: [schedaEntry],
      fieldset: 'scheda',
    }),
    defineField({
      name: 'selectionLede',
      title: 'Selezione — introduzione',
      description:
        'Il paragrafo sotto "Come funziona la selezione." — la sezione compare solo se le voci pesate sono compilate.',
      type: 'localeText',
      fieldset: 'scheda',
    }),
    defineField({
      name: 'selection',
      title: 'Selezione — voci pesate',
      description:
        'Le voci della sezione "Come funziona la selezione." (corsi finanziati): il peso è l’etichetta grossa, es. "55%".',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'weight',
              title: 'Peso',
              description: 'Es. "55%".',
              type: 'string',
            }),
            defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
            defineField({ name: 'text', title: 'Testo', type: 'localeText' }),
          ],
          preview: {
            select: { title: 'weight', subtitle: 'title.it' },
          },
        },
      ],
      fieldset: 'scheda',
    }),
    defineField({
      name: 'networkLede',
      title: 'Rete — introduzione',
      description: 'Il paragrafo sotto "Con chi lavori."',
      type: 'localeText',
      fieldset: 'scheda',
    }),
    defineField({
      name: 'network',
      title: 'Rete del corso',
      description:
        'Le colonne della sezione "Con chi lavori." (es. soggetti attuatori / soggetti promotori): nomi separati da " · " nel testo.',
      type: 'array',
      of: [schedaEntry],
      fieldset: 'scheda',
    }),
    defineField({
      name: 'faq',
      title: 'Domande frequenti',
      description: 'Domanda nel titolo, risposta nel testo.',
      type: 'array',
      of: [schedaEntry],
      fieldset: 'scheda',
    }),
    defineField({
      name: 'packages',
      title: 'Pacchetti e prezzi',
      description:
        'Le card prezzo delle lezioni su misura (es. prova 0€ / Smart / Standard). La sezione compare solo se ci sono pacchetti.',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Nome', type: 'localeString' }),
            defineField({
              name: 'price',
              title: 'Prezzo',
              description: 'Testo libero, es. "96€".',
              type: 'string',
            }),
            defineField({
              name: 'per',
              title: 'Periodo',
              description: 'Es. "/ mese".',
              type: 'localeString',
            }),
            defineField({
              name: 'unitNote',
              title: 'Nota unitaria',
              description: 'Es. "circa 24€ a lezione".',
              type: 'localeString',
            }),
            defineField({ name: 'note', title: 'Nota', type: 'localeString' }),
            defineField({
              name: 'badge',
              title: 'Badge',
              description: 'Etichetta discreta sulla card, es. "Si parte da qui".',
              type: 'localeString',
            }),
            defineField({
              name: 'features',
              title: 'Cosa include',
              type: 'array',
              of: [{ type: 'localeString' }],
            }),
            defineField({
              name: 'plan',
              title: 'Piano (valore per il form)',
              description:
                'Preselezionato nel form di prenotazione, es. "Smart". Vuoto per la lezione di prova.',
              type: 'string',
            }),
          ],
          preview: {
            select: { title: 'name.it', subtitle: 'price' },
          },
        },
      ],
      fieldset: 'scheda',
    }),
    defineField({
      name: 'packagesTerms',
      title: 'Pacchetti — condizioni',
      description:
        'Righe sotto le card prezzo (es. "Puoi cambiare pacchetto in qualsiasi momento").',
      type: 'array',
      of: [{ type: 'localeString' }],
      fieldset: 'scheda',
    }),
    defineField({
      name: 'shopUrl',
      title: 'URL iscrizione (override)',
      type: 'url',
      description: 'Se impostato, sostituisce lo shopUrl generale per il CTA di iscrizione.',
    }),
    defineField({
      name: 'syllabus',
      title: 'Piano di studi (PDF)',
      type: 'file',
      options: { accept: 'application/pdf' },
      description:
        'Il PDF che si scarica dalla testata del corso. Sui corsi universitari sostituisce del tutto il tasto dello shop: senza PDF la testata resta col solo "Contattaci".',
    }),
    defineField({
      name: 'featured',
      title: 'In evidenza',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'title.it', subtitle: 'category.title.it', media: 'coverImage' },
  },
})
