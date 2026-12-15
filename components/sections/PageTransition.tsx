'use client'

import { useRef, useState } from 'react'
import { TransitionRouter } from 'next-transition-router'
import gsap from 'gsap'
import { TransitionLogo } from './TransitionLogo'
import styles from './PageTransition.module.css'

/**
 * Transizione a due andature. Cambiando SEZIONE (primo segmento del
 * path: academy → studios…) salgono dal basso le tre strisce dei colori
 * brand (azzurro, arancio, giallo) e per ultima la nera col logotipo;
 * sulla pagina nuova la pila si sfila verso l'alto. Restando nella
 * stessa sezione, niente tendina: solo un fade+slittamento del main.
 * Regola iOS: il velo fixed è display:none quando inattivo (un overlay
 * fixed lasciato nel layer tree ammazza lo scroll in Safari mobile).
 */
/* Sulla tendina nera il marchio si monta in tre tempi (dic 2026): le
   lettere di "the creative hub" salgono dal basso in stagger — il
   viewBox dell'svg fa da maschera, sotto il bordo sono già clippate —
   poi la cornice della targa si disegna tutt'intorno, infine salgono
   academy, rec.studio e co-work, una riga dopo l'altra. */

const reduced = () => {
  try {
    return matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

/* sezione = primo segmento del path, locale escluso: /academy/corsi e
   /en/academy sono entrambi "academy", la home è '' */
/* le tre unità che hanno una targa dedicata nel manuale del marchio:
   la tendina ci arriva già colorata, con la sua voce in testata */
const AREE: Record<string, { key: string; colore: string }> = {
  academy: { key: 'academy', colore: '#31A7FF' },
  studios: { key: 'studio', colore: '#FF6800' },
  coworking: { key: 'cowork', colore: '#D5FF00' },
}

const sectionOf = (url?: string | null) => {
  if (!url) return null
  let path = url
  try {
    path = new URL(url, window.location.origin).pathname
  } catch {
    /* già un path relativo */
  }
  const segs = path.split('/').filter(Boolean)
  if (segs[0] === 'en') segs.shift()
  return segs[0] ?? ''
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const veilRef = useRef<HTMLDivElement | null>(null)
  const pageRef = useRef<HTMLDivElement | null>(null)
  /* deciso in leave, letto in enter: la tendina col logo parte solo
     cambiando sezione; dentro la stessa sezione basta il fade della
     pagina, senza rifare tutta la solfa del logo */
  const fullRef = useRef(true)
  const [active, setActive] = useState(false)

  const pageMain = () =>
    pageRef.current?.querySelector<HTMLElement>('main') ?? pageRef.current

  const parts = () => {
    const veil = veilRef.current
    if (!veil)
      return {
        stripes: [] as HTMLElement[],
        logo: null as HTMLElement | null,
        glifi: [] as SVGPathElement[],
        cornice: null as SVGPathElement | null,
        voci: [] as SVGGElement[],
        aree: [] as SVGGElement[],
      }
    const q = (sel: string) => Array.from(veil.querySelectorAll<HTMLElement>(sel))
    return {
      stripes: q('[data-stripe]'),
      logo: veil.querySelector<HTMLElement>('[data-logo]'),
      glifi: Array.from(veil.querySelectorAll<SVGPathElement>('[data-logo-path]')),
      cornice: veil.querySelector<SVGPathElement>('[data-logo-frame]'),
      voci: Array.from(veil.querySelectorAll<SVGGElement>('[data-logo-voce]')),
      aree: Array.from(veil.querySelectorAll<SVGGElement>('[data-logo-area]')),
    }
  }

  return (
    <TransitionRouter
      auto
      leave={(next, from, to) => {
        if (reduced()) {
          next()
          return
        }
        const a = sectionOf(from)
        const b = sectionOf(to)
        fullRef.current = a === null || b === null || a !== b
        if (!fullRef.current) {
          /* stessa sezione: si sfuma solo il main della pagina, il
             chrome (nav, topbar) resta fermo */
          const el = pageMain()
          if (!el) {
            next()
            return
          }
          const tl = gsap.timeline({ onComplete: next })
          tl.to(el, { autoAlpha: 0, y: 14, duration: 0.22, ease: 'power2.in' })
          return () => tl.kill()
        }
        setActive(true)
        const { stripes, logo, glifi, cornice, voci, aree } = parts()
        /* dove stiamo andando: se è una delle tre unità, il marchio si
           tinge del colore dell'area — sempre a contorno, mai pieno —
           e in testata va la voce singola al posto delle tre righe */
        const area = b ? AREE[b] : undefined
        const testata = area
          ? aree.filter((g) => g.dataset.logoArea === area.key)
          : voci
        gsap.set([...voci, ...aree], { display: 'none' })
        gsap.set(testata, { display: '' })
        /* la variabile va TOLTA sul marchio generale, non svuotata:
           gsap.set con '' la lascerebbe sporca del colore del viaggio
           prima (cornice azzurra andando su Contattaci dopo Academy) */
        if (logo) {
          if (area) logo.style.setProperty('--targa', area.colore)
          else logo.style.removeProperty('--targa')
        }
        gsap.set(logo, { color: area?.colore ?? '#fafafa' })
        const tl = gsap.timeline({ onComplete: next })
        /* y: 0 obbligatorio — il translateY(100%) del CSS arriva a GSAP
           già risolto in pixel (900px) e verrebbe tenuto come offset fisso
           sotto lo yPercent: la tendina "copriva" restando fuori schermo */
        tl.fromTo(
          stripes,
          { yPercent: 100, y: 0 },
          {
            yPercent: 0,
            duration: 0.55,
            ease: 'power3.inOut',
            stagger: 0.09,
          }
        )
        if (logo) {
          /* il marchio si monta in tre tempi: prima il nome, poi la
             cornice che gli si chiude intorno, infine le tre voci.
             Il contenitore appare secco (set, no fade) */
          tl.set(logo, { autoAlpha: 1 }, '-=0.15')
          /* 1 — le lettere salgono da sotto il bordo del viewBox, che
             le clippa: 150 unità svg bastano a tenerle fuori quadro */
          tl.fromTo(
            glifi,
            { y: 150 },
            /* rev Marco 15/12: montaggio più rapido — lettere e
               stagger accorciati di un terzo */
            { y: 0, duration: 0.24, ease: 'power3.out', stagger: 0.011 },
            '<'
          )
          /* 2 — la cornice si disegna in DUE rami che partono insieme
             dall'angolo in alto a sinistra (il punto di partenza del
             path) e corrono lungo i due lati fino a incontrarsi
             all'estremità opposta. Con pathLength="1" il pattern
             dasharray "L gap L 1" interpolato da GSAP fa esattamente
             questo senza misurare il perimetro: a metà strada i tratti
             visibili sono [0, 0.25] e [0.75, 1]. */
          if (cornice) {
            tl.fromTo(
              cornice,
              {
                strokeDasharray: '0 1 0 1',
                scale: 0.94,
                transformOrigin: '50% 50%',
              },
              {
                strokeDasharray: '0.5 0 0.5 1',
                scale: 1,
                duration: 0.46,
                ease: 'power1.inOut',
              },
              '-=0.1'
            )
          }
          /* 3 — la testata: le tre righe del marchio generale una dopo
             l'altra, o la voce sola dell'area */
          if (testata.length) {
            tl.fromTo(
              testata,
              { yPercent: 60, autoAlpha: 0 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.18,
                ease: 'power2.out',
                stagger: 0.035,
              },
              '-=0.16'
            )
          }
        }
        return () => tl.kill()
      }}
      enter={(next) => {
        if (reduced()) {
          setActive(false)
          next()
          return
        }
        if (!fullRef.current) {
          const el = pageMain()
          if (!el) {
            next()
            return
          }
          const tl = gsap.timeline({ onComplete: next })
          tl.fromTo(
            el,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out' }
          )
          return () => tl.kill()
        }
        const { stripes, logo } = parts()
        const tl = gsap.timeline({
          onComplete: () => {
            setActive(false)
            next()
          },
        })
        if (logo) {
          tl.to(logo, { autoAlpha: 0, duration: 0.16, ease: 'power2.in' })
        }
        /* la pila si sfila verso l'alto: prima i colori sotto, per
           ultima la nera che sta sopra */
        tl.to(
          stripes,
          {
            yPercent: -100,
            y: 0,
            duration: 0.55,
            ease: 'power3.inOut',
            stagger: 0.09,
          },
          '-=0.1'
        )
        return () => tl.kill()
      }}
    >
      <div
        ref={veilRef}
        className={styles.veil}
        style={active ? undefined : { display: 'none' }}
        aria-hidden="true"
      >
        <div className={`${styles.stripe} ${styles.azzurro}`} data-stripe />
        <div className={`${styles.stripe} ${styles.arancio}`} data-stripe />
        <div className={`${styles.stripe} ${styles.giallo}`} data-stripe />
        <div className={`${styles.stripe} ${styles.nero}`} data-stripe>
          <span className={styles.logo} data-logo>
            <TransitionLogo className={styles.logoSvg} />
          </span>
        </div>
      </div>
      <div ref={pageRef}>{children}</div>
    </TransitionRouter>
  )
}
