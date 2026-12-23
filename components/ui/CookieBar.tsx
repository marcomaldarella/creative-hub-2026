'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { consentState, setConsent } from '@/lib/tracking'
import styles from './CookieBar.module.css'

export type CookieBarProps = {
  labels: {
    text: string
    privacy: string
    cookie: string
    ok: string
    reject: string
  }
  privacyHref: string
  cookieHref: string
}

/**
 * Barra cookie a tutta larghezza in fondo al viewport, alla vercel:
 * superficie scura appena più chiara del nero, filo sottile sopra,
 * testo a sinistra e azioni a destra.
 *
 * Da quando c'è il pixel Meta la scelta è VERA: accetta o rifiuta, con
 * lo stesso peso visivo del rifiuto (un "ok" solo non è consenso, e il
 * pixel è profilazione). La scelta vive in localStorage; finché non
 * serve (o dopo la scelta) il componente NON è montato — regola iOS:
 * mai lasciare overlay fixed inattivi nel layer tree.
 */
export function CookieBar({ labels, privacyHref, cookieHref }: CookieBarProps) {
  /* parte nascosta anche al primo paint (SSR non conosce localStorage):
     compare solo dopo il check al mount, senza flash */
  const [open, setOpen] = useState(false)

  useEffect(() => {
    /* si riapre solo a chi non ha ancora scelto: un rifiuto è una
       scelta, e riproporre la barra a ogni pagina sarebbe insistere */
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (consentState() === 'unset') setOpen(true)
  }, [])

  if (!open) return null

  /* il pixel Meta ascolta l'evento che parte da setConsent: così si
     accende su questo clic e non alla pagina dopo (e con esso il
     PageView della pagina su cui l'utente è atterrato dalla campagna) */
  const choose = (ok: boolean) => {
    setConsent(ok)
    setOpen(false)
  }

  return (
    <div className={styles.bar} role="region" aria-label="cookie">
      <div className={styles.in}>
        <p className={styles.text}>
          {labels.text}
          {/* i link su una riga propria, sotto il testo */}
          <span className={styles.links}>
            <Link href={privacyHref} className={styles.link}>
              {labels.privacy}
            </Link>
            {' · '}
            <Link href={cookieHref} className={styles.link}>
              {labels.cookie}
            </Link>
          </span>
        </p>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.reject}
            onClick={() => choose(false)}
          >
            {labels.reject}
          </button>
          <button
            type="button"
            className={styles.ok}
            onClick={() => choose(true)}
          >
            {labels.ok}
          </button>
        </div>
      </div>
    </div>
  )
}
