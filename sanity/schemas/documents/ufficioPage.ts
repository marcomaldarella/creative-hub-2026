import { defineField, defineType } from 'sanity'

/* Testi della landing /prenota/ufficio, modificabili dal cliente.
   La pagina fa merge su lib/i18n/*.json (t.ufficio): un campo lasciato
   vuoto qui fa tornare il testo del dizionario, quindi niente può
   "sparire" per un publish a metà. Le FOTO della pagina restano in
   Media del sito → Foto delle pagine (doc sectionMediaUfficio); le
   icone di meta/servizi/liste sono fisse nel codice, per questo
   l'ordine delle voci va mantenuto. */

const itemPreview = {
  select: { title: 'title.it', subtitle: 'text.it' },
}

/** foto con didascalia alternativa (per screen reader e Google) */
export const uffFoto = defineType({
  name: 'uffFoto',
  title: 'Foto',
  type: 'object',
  fields: [
    defineField({ name: 'image', title: 'Immagine', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'alt', title: 'Descrizione per chi non vede la foto', type: 'localeString' }),
  ],
  preview: { select: { media: 'image', title: 'alt.it' } },
})

export const ufficioPage = defineType({
  name: 'ufficioPage',
  title: 'Landing Ufficio',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Testata', default: true },
    { name: 'panel', title: 'Su misura' },
    { name: 'include', title: 'Cosa include' },
    { name: 'steps', title: 'Tre passi' },
    { name: 'features', title: 'Vita nell’hub' },
    { name: 'zona', title: 'La zona' },
    { name: 'struttura', title: 'La struttura' },
    { name: 'faq', title: 'FAQ' },
    { name: 'visita', title: 'Form visita' },
    { name: 'labels', title: 'Bottoni & etichette' },
    { name: 'coda', title: 'Chiusura & SEO' },
  ],
  fields: [
    /* ---------- testata ---------- */
    defineField({
      name: 'heroFotos',
      title: 'Foto del carosello in testata',
      type: 'array',
      group: 'hero',
      of: [{ type: 'uffFoto' }],
      description: 'L’ordine qui è l’ordine del carosello.',
    }),
    defineField({
      name: 'ufficiDisponibili',
      title: 'Uffici disponibili',
      type: 'number',
      group: 'hero',
      description: '0 = "al momento tutti occupati". Vuoto = si usa il valore di Impostazioni sito.',
    }),
    defineField({ name: 'kicker', title: 'Occhiello', type: 'localeString', group: 'hero' }),
    defineField({ name: 'h1', title: 'Titolo (H1)', type: 'localeString', group: 'hero' }),
    defineField({ name: 'price', title: 'Prezzo', type: 'localeString', group: 'hero', description: 'Es. "su richiesta" oppure una cifra.' }),
    defineField({ name: 'priceNote', title: 'Nota sotto il prezzo', type: 'localeString', group: 'hero' }),
    defineField({ name: 'lede', title: 'Sottotitolo', type: 'localeText', group: 'hero' }),
    defineField({
      name: 'availSome',
      title: 'Disponibilità — uffici liberi',
      type: 'localeString',
      group: 'hero',
      description: 'Usa {n} dove va il numero (da Impostazioni sito → uffici disponibili).',
    }),
    defineField({ name: 'availSomeTail', title: 'Disponibilità — coda frase (liberi)', type: 'localeString', group: 'hero' }),
    defineField({ name: 'availNone', title: 'Disponibilità — tutti occupati', type: 'localeString', group: 'hero' }),
    defineField({ name: 'availNoneTail', title: 'Disponibilità — coda frase (occupati)', type: 'localeString', group: 'hero' }),
    defineField({
      name: 'meta',
      title: 'Voci sotto il titolo',
      type: 'array',
      group: 'hero',
      of: [{ type: 'localeString' }],
      description: '4 voci; le icone (posizione, wifi, persone, parcheggio) sono fisse in quest’ordine.',
    }),

    /* ---------- pannello "su misura" ---------- */
    defineField({ name: 'panelTitle', title: 'Titolo pannello', type: 'localeString', group: 'panel' }),
    defineField({ name: 'panelSub', title: 'Sottotitolo pannello', type: 'localeString', group: 'panel' }),
    defineField({
      name: 'panel',
      title: 'Righe del pannello',
      type: 'array',
      group: 'panel',
      of: [
        {
          type: 'object',
          name: 'uffPair',
          title: 'Riga',
          fields: [
            defineField({ name: 'label', title: 'Etichetta', type: 'localeString' }),
            defineField({ name: 'value', title: 'Valore', type: 'localeString' }),
          ],
          preview: { select: { title: 'label.it', subtitle: 'value.it' } },
        },
      ],
    }),
    defineField({ name: 'panelCta', title: 'Testo bottone pannello', type: 'localeString', group: 'panel' }),

    /* ---------- cosa include ---------- */
    defineField({ name: 'includeTitle', title: 'Titolo sezione', type: 'localeText', group: 'include', description: 'Un a-capo nel campo = a-capo nel titolo.' }),
    defineField({ name: 'includeLede', title: 'Introduzione', type: 'localeText', group: 'include' }),
    defineField({
      name: 'amen',
      title: 'Servizi inclusi',
      type: 'array',
      group: 'include',
      of: [
        {
          type: 'object',
          name: 'uffItem',
          title: 'Voce',
          fields: [
            defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
            defineField({ name: 'text', title: 'Testo', type: 'localeText' }),
          ],
          preview: itemPreview,
        },
      ],
      description: '8 voci; le icone sono fisse in quest’ordine (wifi, sale riunioni, stampa, posta, caffè, verde, badge, scrivania).',
    }),

    /* ---------- tre passi ---------- */
    defineField({ name: 'stepsTitle', title: 'Titolo sezione', type: 'localeText', group: 'steps' }),
    defineField({ name: 'stepsLede', title: 'Introduzione', type: 'localeText', group: 'steps' }),
    defineField({
      name: 'steps',
      title: 'I tre passi',
      type: 'array',
      group: 'steps',
      of: [
        {
          type: 'object',
          name: 'uffStep',
          title: 'Passo',
          fields: [
            defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
            defineField({ name: 'text', title: 'Testo', type: 'localeText' }),
          ],
          preview: itemPreview,
        },
      ],
    }),

    /* ---------- vita nell'hub (ristoro / riunioni / relax) ---------- */
    defineField({
      name: 'features',
      title: 'Blocchi "vita nell’hub"',
      type: 'array',
      group: 'features',
      of: [
        {
          type: 'object',
          name: 'uffFeature',
          title: 'Blocco',
          fields: [
            defineField({ name: 'kicker', title: 'Occhiello', type: 'localeString' }),
            defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
            defineField({ name: 'text', title: 'Testo', type: 'localeText' }),
            defineField({ name: 'list', title: 'Punti elenco', type: 'array', of: [{ type: 'localeString' }] }),
            defineField({ name: 'fotos', title: 'Foto del blocco', type: 'array', of: [{ type: 'uffFoto' }] }),
          ],
          preview: { select: { title: 'title.it', subtitle: 'kicker.it' } },
        },
      ],
      description: '3 blocchi (ristoro, riunioni, relax).',
    }),

    /* ---------- la zona ---------- */
    defineField({ name: 'zonaKicker', title: 'Occhiello', type: 'localeString', group: 'zona' }),
    defineField({ name: 'zonaTitle', title: 'Titolo', type: 'localeString', group: 'zona' }),
    defineField({ name: 'zonaTitleEm', title: 'Titolo — parte evidenziata', type: 'localeString', group: 'zona' }),
    defineField({ name: 'zonaLede', title: 'Introduzione', type: 'localeText', group: 'zona' }),
    defineField({
      name: 'zonaList',
      title: 'Punti della zona',
      type: 'array',
      group: 'zona',
      of: [
        {
          type: 'object',
          name: 'uffZona',
          title: 'Punto',
          fields: [
            defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
            defineField({ name: 'text', title: 'Testo', type: 'localeText' }),
          ],
          preview: itemPreview,
        },
      ],
      description: '4 voci; icone fisse (auto, treno, posizione, telefono).',
    }),
    defineField({
      name: 'zonaFotos',
      title: 'Foto della zona',
      type: 'array',
      group: 'zona',
      of: [{ type: 'uffFoto' }],
      description: '2 foto accanto alla mappa.',
    }),

    /* ---------- la struttura ---------- */
    defineField({ name: 'strutturaTitle', title: 'Titolo', type: 'localeString', group: 'struttura' }),
    defineField({ name: 'strutturaLede', title: 'Introduzione', type: 'localeText', group: 'struttura' }),
    defineField({
      name: 'stats',
      title: 'Numeri',
      type: 'array',
      group: 'struttura',
      of: [
        {
          type: 'object',
          name: 'uffStat',
          title: 'Numero',
          fields: [
            defineField({ name: 'value', title: 'Valore (es. 2.500 m²)', type: 'localeString' }),
            defineField({ name: 'label', title: 'Etichetta', type: 'localeString' }),
          ],
          preview: { select: { title: 'value.it', subtitle: 'label.it' } },
        },
      ],
    }),
    defineField({
      name: 'rail',
      title: 'Nastro foto',
      type: 'array',
      group: 'struttura',
      of: [
        {
          type: 'object',
          name: 'uffRail',
          title: 'Foto',
          fields: [
            defineField({ name: 'image', title: 'Immagine', type: 'image', options: { hotspot: true } }),
            defineField({ name: 'caption', title: 'Didascalia', type: 'localeString' }),
            defineField({ name: 'tall', title: 'Foto verticale', type: 'boolean' }),
            defineField({ name: 'slot', title: 'Id tecnico', type: 'string', readOnly: true, hidden: true }),
          ],
          preview: { select: { media: 'image', title: 'caption.it' } },
        },
      ],
      description: 'Foto e didascalia insieme; l’ordine qui è l’ordine del nastro.',
    }),

    /* ---------- faq ---------- */
    defineField({ name: 'faqTitle', title: 'Titolo FAQ', type: 'localeText', group: 'faq' }),
    defineField({
      name: 'faq',
      title: 'Domande',
      type: 'array',
      group: 'faq',
      of: [
        {
          type: 'object',
          name: 'uffFaq',
          title: 'Domanda',
          fields: [
            defineField({ name: 'q', title: 'Domanda', type: 'localeString' }),
            defineField({ name: 'a', title: 'Risposta', type: 'localeText' }),
          ],
          preview: { select: { title: 'q.it', subtitle: 'a.it' } },
        },
      ],
    }),

    /* ---------- chiusura, altri spazi, visita, seo ---------- */
    defineField({ name: 'ctaKicker', title: 'CTA finale — occhiello', type: 'localeString', group: 'coda' }),
    defineField({ name: 'ctaTitle', title: 'CTA finale — titolo', type: 'localeString', group: 'coda' }),
    defineField({ name: 'ctaTitleEm', title: 'CTA finale — parte evidenziata', type: 'localeString', group: 'coda' }),
    defineField({ name: 'othersKicker', title: 'Altri spazi — occhiello', type: 'localeString', group: 'coda' }),
    defineField({ name: 'othersTitle', title: 'Altri spazi — titolo', type: 'localeString', group: 'coda', description: 'I prezzi degli altri spazi arrivano dal catalogo, non si toccano qui.' }),
    defineField({ name: 'visitaTitle', title: 'Titolo', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaTitleEm', title: 'Titolo — parte evidenziata', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaLede', title: 'Introduzione', type: 'localeText', group: 'visita' }),
    defineField({ name: 'visitaName', title: 'Campo nome — etichetta', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaEmail', title: 'Campo email — etichetta', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaPhone', title: 'Campo telefono — etichetta', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaPeople', title: 'Campo "quante persone" — etichetta', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaPeoplePh', title: 'Campo "quante persone" — esempio', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaWhen', title: 'Campo "quando" — etichetta', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaWhenPh', title: 'Campo "quando" — esempio', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaMessage', title: 'Campo messaggio — etichetta', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaMessagePh', title: 'Campo messaggio — esempio', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaSubmit', title: 'Bottone invio', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaSending', title: 'Bottone durante l’invio', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaMissing', title: 'Avviso campi mancanti', type: 'localeString', group: 'visita' }),
    defineField({ name: 'visitaDone', title: 'Messaggio di conferma', type: 'localeText', group: 'visita' }),
    defineField({ name: 'visitaError', title: 'Messaggio di errore', type: 'localeText', group: 'visita' }),
    defineField({ name: 'contact', title: 'Bottone "Contattaci"', type: 'localeString', group: 'labels' }),
    defineField({ name: 'visit', title: 'Bottone "Vieni a vederlo"', type: 'localeString', group: 'labels' }),
    defineField({ name: 'bookNote', title: 'Nota sotto i bottoni in testata', type: 'localeString', group: 'labels' }),
    defineField({ name: 'ruleLeft', title: 'Etichetta riga divisoria — sinistra', type: 'localeString', group: 'labels' }),
    defineField({ name: 'ruleRight', title: 'Etichetta riga divisoria — destra', type: 'localeString', group: 'labels' }),
    defineField({ name: 'zonaDirections', title: 'Link "Indicazioni stradali"', type: 'localeString', group: 'labels' }),
    defineField({ name: 'zonaVisit', title: 'Bottone "Prenota una visita" (zona)', type: 'localeString', group: 'labels' }),
    defineField({ name: 'zonaPin', title: 'Etichetta pin sulla mappa', type: 'localeString', group: 'labels' }),
    defineField({ name: 'othersAll', title: 'Link "Tutti gli spazi"', type: 'localeString', group: 'labels' }),
    defineField({ name: 'seoTitle', title: 'SEO — titolo (tab del browser e Google)', type: 'localeString', group: 'coda' }),
    defineField({ name: 'seoDesc', title: 'SEO — descrizione', type: 'localeText', group: 'coda' }),
  ],
  preview: {
    prepare: () => ({ title: 'Pagina Ufficio (testi)' }),
  },
})
