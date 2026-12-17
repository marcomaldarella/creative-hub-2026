/**
 * Interruttori di contenuto del sito.
 *
 * Servono a tenere fuori dalla navigazione una sezione che esiste ma non
 * è ancora pronta da mostrare: le route restano in piedi (chi ha il link
 * la apre), ma non compare nel menu, nel footer, nelle fasce di rimando
 * né nella sitemap, e dice ai motori di non indicizzarla.
 */

/**
 * Editorial/magazine: riacceso il 17/12/2026.
 *
 * Era nascosto da ottobre perché dentro c'erano solo sei articoli di
 * prova con firme inventate. Ora contiene i 44 articoli veri del
 * vecchio sito — recuperati dall'archivio con le loro date originali,
 * dal 2022 al 2026 — e i vecchi indirizzi ci rimandano uno a uno, che
 * è quello che il cliente ha chiesto: i contenuti che Google aveva
 * indicizzato devono tornare raggiungibili, sul dominio nuovo.
 */
export const EDITORIAL_ATTIVO = true

/** Metaverso: fuori dalle sezioni su richiesta del cliente (ott 2026) */
export const METAVERSO_ATTIVO = false
