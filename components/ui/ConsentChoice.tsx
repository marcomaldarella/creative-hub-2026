'use client'

import { useSyncExternalStore } from 'react'
import type { Locale } from '@/lib/i18n/config'
import { consentState, setConsent, subscribeConsent } from '@/lib/tracking'
import styles from './ConsentChoice.module.css'

const COPY = {
  it: {
    h: 'La tua scelta',
    yes: 'Hai accettato i cookie di misurazione di Meta.',
    no: 'Hai rifiutato i cookie di misurazione: il pixel di Meta non viene caricato.',
    unset: 'Non hai ancora scelto: il pixel di Meta non viene caricato.',
    accept: 'Accetta',
    revoke: 'Revoca il consenso',
  },
  en: {
    h: 'Your choice',
    yes: "You accepted Meta's measurement cookies.",
    no: 'You refused measurement cookies: the Meta pixel is not loaded.',
    unset: "You haven't chosen yet: the Meta pixel is not loaded.",
    accept: 'Accept',
    revoke: 'Withdraw consent',
  },
} as const

/**
 * Pannello in fondo alla cookie policy: dice che scelta è attiva e la
 * ribalta con un clic.
 *
 * Revocare deve costare quanto accettare, per questo vive qui e non
 * dietro a "svuota i dati del browser". Lo stato si legge da
 * localStorage con useSyncExternalStore, così si aggiorna anche se la
 * scelta arriva dalla barra in fondo o da un'altra scheda.
 *
 * Alla revoca si ricarica la pagina: fbevents.js, una volta in memoria,
 * non si scarica — i suoi cookie li cancella setConsent, ma solo un
 * reload garantisce che nessun evento residuo parta.
 */
export function ConsentChoice({ locale }: { locale: Locale }) {
  const t = COPY[locale]
  const state = useSyncExternalStore(
    subscribeConsent,
    consentState,
    /* sul server non c'è scelta da leggere: si rende lo stato neutro */
    () => 'unset' as const,
  )

  const revoke = () => {
    setConsent(false)
    location.reload()
  }

  return (
    <section className={styles.box}>
      <h2 className={styles.h}>{t.h}</h2>
      <p className={styles.p}>{t[state]}</p>
      {state === 'yes' ? (
        <button type="button" className={styles.btn} onClick={revoke}>
          {t.revoke}
        </button>
      ) : (
        <button
          type="button"
          className={styles.btn}
          onClick={() => setConsent(true)}
        >
          {t.accept}
        </button>
      )}
    </section>
  )
}
