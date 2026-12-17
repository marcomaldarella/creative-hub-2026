import type { StructureResolver } from 'sanity/structure'

/** Struttura dello studio (/admin): singleton in cima, poi i gruppi
 *  tematici nell'ordine delle sezioni del sito. I corsi hanno viste
 *  filtrate per tipologia (stesso campo `types` dei filtri di /academy).
 *  NB: il catalogo prenotabile (prezzi, day pass, sale) NON vive qui —
 *  arriva dalla Store API WooCommerce del sito WordPress (lib/woocommerce). */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenuti')
    .items([
      S.listItem()
        .title('Impostazioni sito')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Impostazioni sito')
        ),
      S.divider(),
      S.listItem()
        .title('Academy')
        .child(
          S.list()
            .title('Academy')
            .items([
              S.documentTypeListItem('course').title('Tutti i corsi'),
              S.listItem()
                .title('Corsi universitari')
                .id('corsi-universitari')
                .child(
                  S.documentList()
                    .title('Corsi universitari')
                    .filter(
                      '_type == "course" && ("triennio" in types || "magistrale" in types)'
                    )
                ),
              S.listItem()
                .title('Corsi custom')
                .id('corsi-custom')
                .child(
                  S.documentList()
                    .title('Corsi custom')
                    .filter('_type == "course" && "custom" in types')
                ),
              S.listItem()
                .title('Formazione finanziata')
                .id('corsi-finanziati')
                .child(
                  S.documentList()
                    .title('Formazione finanziata')
                    .filter(
                      '_type == "course" && ("finanziato" in types || "gratuito" in types)'
                    )
                ),
              S.divider(),
              S.documentTypeListItem('courseCategory').title('Categorie corsi'),
              S.documentTypeListItem('teacher').title('Docenti'),
            ])
        ),
      S.listItem()
        .title('Magazine')
        .child(
          S.list()
            .title('Magazine')
            .items([
              S.listItem()
                .title('Tutti gli articoli')
                .id('articoli-tutti')
                .child(
                  S.documentList()
                    .title('Tutti gli articoli')
                    .filter('_type == "article"')
                    .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])
                ),
              S.listItem()
                .title('Per categoria')
                .id('articoli-per-categoria')
                /* la lista delle categorie è quella vera dei documenti,
                   non un elenco scritto a mano: se ne aggiungi una dallo
                   studio compare qui da sola */
                .child(
                  S.documentTypeList('category')
                    .title('Per categoria')
                    .child((categoryId) =>
                      S.documentList()
                        .title('Articoli della categoria')
                        .filter('_type == "article" && $categoryId in categories[]._ref')
                        .params({ categoryId })
                        .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])
                    )
                ),
              S.listItem()
                .title('Per anno')
                .id('articoli-per-anno')
                .child(
                  S.list()
                    .title('Per anno')
                    .items(
                      /* dall'anno del pezzo più vecchio recuperato fino a
                         quello corrente, calcolati al volo: nessuna lista
                         da aggiornare a gennaio */
                      Array.from(
                        { length: new Date().getFullYear() - 2022 + 1 },
                        (_, i) => 2022 + i
                      )
                        .reverse()
                        .map((anno) =>
                          S.listItem()
                            .title(String(anno))
                            .id(`articoli-${anno}`)
                            .child(
                              S.documentList()
                                .title(`Articoli ${anno}`)
                                .filter(
                                  '_type == "article" && publishedAt >= $da && publishedAt < $a'
                                )
                                .params({ da: `${anno}-01-01`, a: `${anno + 1}-01-01` })
                                .defaultOrdering([
                                  { field: 'publishedAt', direction: 'desc' },
                                ])
                            )
                        )
                    )
                ),
              S.divider(),
              S.listItem()
                .title('Senza copertina')
                .id('articoli-senza-copertina')
                /* la lista di lavoro: i pezzi recuperati dal vecchio sito
                   che una foto non ce l'avevano. Si aprono da qui e si
                   trascina l'immagine nel campo Copertina */
                .child(
                  S.documentList()
                    .title('Senza copertina')
                    .filter('_type == "article" && !defined(coverImage)')
                    .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])
                ),
              S.listItem()
                .title('In evidenza')
                .id('articoli-in-evidenza')
                .child(
                  S.documentList()
                    .title('In evidenza')
                    .filter('_type == "article" && featured == true')
                    .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])
                ),
              S.divider(),
              S.documentTypeListItem('category').title('Categorie'),
              S.documentTypeListItem('author').title('Autori'),
            ])
        ),
      S.listItem()
        .title('Spazi (studio & coworking)')
        .id('spazi')
        .child(
          S.list()
            .title('Spazi')
            .items([
              S.listItem()
                .title('Coworking')
                .id('spazi-coworking')
                .child(
                  S.documentList()
                    .title('Spazi coworking')
                    .filter('_type == "space" && kind == "coworking"')
                ),
              S.listItem()
                .title('Studio')
                .id('spazi-studio')
                .child(
                  S.documentList()
                    .title('Spazi studio')
                    .filter('_type == "space" && kind == "studio"')
                ),
              S.documentTypeListItem('space').title('Tutti gli spazi'),
            ])
        ),
      S.listItem()
        .title('Media del sito')
        .id('media-sito')
        .child(
          S.list()
            .title('Media del sito')
            .items([
              S.listItem()
                .title('Foto delle pagine')
                .id('foto-pagine')
                .child(
                  /* la landing ufficio ha la sua voce unica (Landing
                     Ufficio): il suo doc foto resta fuori per non
                     avere due posti dove cambiare le stesse immagini */
                  S.documentList()
                    .title('Foto delle pagine')
                    .filter('_type == "sectionMedia" && _id != "sectionMediaUfficio"')
                ),
              S.listItem()
                .title('Archivio media (download)')
                .id('mediaKit-sito')
                .child(
                  S.document()
                    .schemaType('mediaKit')
                    .documentId('mediaKit-sito')
                    .title('Archivio media (download)')
                ),
            ])
        ),
      S.documentTypeListItem('teamMember').title('Team (le persone)'),
      S.documentTypeListItem('partner').title('Partner'),
      S.documentTypeListItem('page').title('Pagine (hero & corpi)'),
      S.listItem()
        .title('Landing Ufficio')
        .id('ufficioPage')
        .child(
          S.document()
            .schemaType('ufficioPage')
            .documentId('ufficioPage')
            .title('Landing Ufficio')
        ),
      S.divider(),
      S.listItem()
        .title('Richieste dai form')
        .id('richieste-form')
        .child(
          S.documentList()
            .title('Richieste dai form')
            .filter('_type == "formSubmission"')
            .defaultOrdering([{ field: 'date', direction: 'desc' }])
        ),
    ])
