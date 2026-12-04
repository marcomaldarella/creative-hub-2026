import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Impostazioni sito',
  type: 'document',
  fields: [
    defineField({
      name: 'siteName',
      title: 'Nome sito',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shopUrl',
      title: 'URL shop (WooCommerce)',
      type: 'url',
      description: 'Base URL del negozio esterno per iscrizioni e prenotazioni.',
    }),
    defineField({
      name: 'address',
      title: 'Indirizzo',
      type: 'string',
    }),
    defineField({
      name: 'ufficiDisponibili',
      title: 'Uffici disponibili (landing Ufficio)',
      type: 'number',
      description:
        "Quanti uffici liberi nell'ala coworking: compare come \"Ultimi N uffici disponibili\". Con 0 l'avviso diventa \"Al momento tutti occupati\".",
      validation: (rule) => rule.min(0).integer(),
    }),
    defineField({
      name: 'phone',
      title: 'Telefono',
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
    /* Social del piede: UNICO posto da cui si governano, divisi per
       spazio dell'hub (academy / studio / coworking+generali). Ogni
       gruppo diventa un blocchetto della colonna "social" del footer,
       nell'ordine in cui sta qui. */
    defineField({
      name: 'socialGroups',
      title: 'Social (divisi per spazio)',
      description:
        'Un gruppo per spazio dell\'hub: l\'etichetta è la didascalia nel footer, i link sono le voci. L\'ordine dei gruppi e dei link è quello che si vede online.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'socialGroup',
          title: 'Spazio',
          fields: [
            defineField({
              name: 'label',
              title: 'Etichetta spazio',
              type: 'localeString',
              description: 'Minuscolo, come il resto del sito: academy, studio, hub e coworking…',
            }),
            defineField({
              name: 'links',
              title: 'Profili',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'socialLink',
                  title: 'Social link',
                  fields: [
                    defineField({
                      name: 'label',
                      title: 'Etichetta',
                      type: 'string',
                      description: 'Nome della piattaforma in minuscolo: instagram, facebook…',
                    }),
                    defineField({ name: 'url', title: 'URL', type: 'url' }),
                  ],
                  preview: { select: { title: 'label', subtitle: 'url' } },
                },
              ],
            }),
          ],
          preview: {
            select: { title: 'label.it', links: 'links' },
            prepare: ({ title, links }: { title?: string; links?: unknown[] }) => ({
              title: title ?? 'spazio senza etichetta',
              subtitle: `${links?.length ?? 0} profili`,
            }),
          },
        },
      ],
    }),
    defineField({
      name: 'openDay',
      title: 'Open day',
      type: 'object',
      fields: [
        defineField({ name: 'date', title: 'Data', type: 'datetime' }),
        defineField({ name: 'title', title: 'Titolo', type: 'localeString' }),
        defineField({ name: 'ctaUrl', title: 'URL CTA', type: 'url' }),
      ],
    }),
  ],
  preview: {
    select: { title: 'siteName' },
  },
})
