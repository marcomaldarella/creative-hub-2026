'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import {
  flushQueue,
  hasConsent,
  initPixels,
  pixelsFor,
  subscribeConsent,
  trackStandard,
} from '@/lib/tracking'

/* eslint-disable @typescript-eslint/no-explicit-any */
/* lo snippet ufficiale di Meta, riscritto in TS: definisce la coda
   window.fbq e tira giù fbevents.js. Gira solo DOPO l'ok cookie */
function loadFbevents() {
  const w = window as unknown as { fbq?: any; _fbq?: any }
  if (w.fbq) return
  const n: any = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args)
    else n.queue.push(args)
  }
  if (!w._fbq) w._fbq = n
  n.push = n
  n.loaded = true
  n.version = '2.0'
  n.queue = []
  w.fbq = n
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(s)
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/**
 * Meta pixel dei due dataset (Academy e Creative Hub).
 *
 * Tre regole, nell'ordine in cui contano:
 *
 * 1. CONSENSO — niente script finché la barra cookie non ha l'ok. La
 *    barra emette CONSENT_EVENT così il pixel parte sullo stesso clic,
 *    senza aspettare un cambio pagina. Per lo stesso motivo non c'è il
 *    <noscript><img> del snippet classico: sarebbe una chiamata a Meta
 *    impossibile da subordinare al consenso.
 * 2. DATASET SEPARATI — si inizializza solo il pixel dell'area in cui si
 *    sta (vedi pixelsFor) e ogni evento parte con trackSingle: così il
 *    dataset Academy contiene l'Academy e basta.
 * 3. SPA — il PageView va rimandato a mano a ogni navigazione client,
 *    perché fbevents.js lo manda una volta sola al caricamento. Si usa
 *    il solo pathname: leggere anche la query con useSearchParams
 *    costringerebbe tutto il ramo al render lato client.
 */
export function MetaPixel() {
  const pathname = usePathname()
  const ok = useSyncExternalStore(
    subscribeConsent,
    hasConsent,
    /* sul server non c'è consenso da leggere */
    () => false,
  )
  /* ultimo percorso per cui è partito un PageView: in dev StrictMode
     l'effetto gira due volte, e un PageView doppio è un PageView falso */
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    if (!ok || !pathname) return
    loadFbevents()
    /* init dei soli pixel dell'area, poi la coda: ci finisce tutto
       quello che è successo prima — il consenso appena dato, ma anche il
       ViewContent della scheda corso, che parte prima di questo effetto */
    initPixels(pixelsFor(pathname))
    flushQueue()

    if (lastPath.current !== pathname) {
      lastPath.current = pathname
      trackStandard('PageView')
    }
  }, [ok, pathname])

  return null
}
