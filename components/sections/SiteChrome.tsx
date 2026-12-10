import type { ReactNode } from 'react'
import { Footer, Nav, type FooterLogoArea } from '@/components/ui'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { localeHref, type Locale } from '@/lib/i18n/config'
import { getSiteSettings } from '@/lib/sanity/queries'
import { l } from '@/lib/sanity/l'
import { findTopic, topicNascosto, type TopicBase } from '@/lib/topics'
import { EDITORIAL_ATTIVO } from '@/lib/flags'
import type { SiteSettings } from '@/lib/sanity/types'

export type SiteChromeProps = {
  locale: Locale
  /** path corrente SENZA prefisso locale (es. '/', '/academy') */
  path: string
  /** true per pagine con hero petrolio (Nav dark) */
  dark?: boolean
  children: ReactNode
}

/** shopUrl con la catena di fallback del progetto */
export function shopHref(settings: SiteSettings | null | undefined): string {
  return settings?.shopUrl ?? process.env.NEXT_PUBLIC_SHOP_URL ?? '#'
}

/* accento di sezione: --accent per superfici/bordi, --accent-ink per il
   testo (il giallo fluo puro non regge su fondo chiaro: si mixa con l'ink) */
const SECTION_ACCENTS: Record<
  string,
  { accent: string; ink: string; on: string }
> = {
  /* ink = accento come TESTO (il blu brand è scuro: in dark si schiarisce
     via --azzurro-ink) · on = testo SOPRA una superficie in --accent.
     REGOLA CLIENTE: sopra un colore pieno il testo è SEMPRE nero */
  '/academy': {
    accent: 'var(--azzurro-fill)',
    ink: 'var(--azzurro-ink)',
    on: '#000000',
  },
  '/studios': {
    accent: 'var(--arancio)',
    ink: 'var(--arancio-ink)',
    on: '#000000',
  },
  '/coworking': {
    accent: 'var(--giallo-fluo)',
    ink: 'color-mix(in srgb, var(--giallo-fluo) 70%, var(--fg))',
    on: '#000000',
  },
  '/prenota/ufficio': {
    accent: 'var(--giallo-fluo)',
    ink: 'color-mix(in srgb, var(--giallo-fluo) 70%, var(--fg))',
    on: '#000000',
  },
}

function accentOf(path: string) {
  const base = Object.keys(SECTION_ACCENTS).find(
    (b) => path === b || path.startsWith(`${b}/`)
  )
  return base ? SECTION_ACCENTS[base] : undefined
}

/* 2026-09: le 3 sezioni non usano più un accento leggero su fondo
   neutro — TUTTO lo sfondo (nav, contenuto, footer) diventa il colore
   di sezione, testo sempre nero, niente più toggle light/dark (il
   colore è fisso, cambiare tema non farebbe nulla di visibile e
   confonderebbe). I tre colori sono i token brand del PDF colori del
   cliente (set 2026): azzurro/arancio/giallo fluo. */
const FLOOD_SECTIONS: Record<string, string> = {
  '/academy': 'var(--azzurro)',
  '/studios': 'var(--arancio)',
  '/coworking': 'var(--giallo-fluo)',
  /* la landing Ufficio vive sotto /prenota ma è una pagina coworking a
     tutti gli effetti (mockup 02/12): stesso colore pieno di sezione */
  '/prenota/ufficio': 'var(--giallo-fluo)',
}

function floodOf(path: string): string | undefined {
  const base = Object.keys(FLOOD_SECTIONS).find(
    (b) => path === b || path.startsWith(`${b}/`)
  )
  return base ? FLOOD_SECTIONS[base] : undefined
}

/* targa del footer: le tre aree hanno il loro logo dedicato a colori
   (PDF "Logo creative hub def", dic 2026), le altre pagine la targa
   generale in monocromia */
const FOOTER_AREE: Record<string, FooterLogoArea> = {
  '/academy': 'academy',
  '/studios': 'studio',
  '/coworking': 'cowork',
  '/prenota/ufficio': 'cowork',
}

function areaOf(path: string): FooterLogoArea | undefined {
  const base = Object.keys(FOOTER_AREE).find(
    (b) => path === b || path.startsWith(`${b}/`)
  )
  return base ? FOOTER_AREE[base] : undefined
}

/**
 * Chrome condiviso del sito: Nav fixed in alto, Footer in basso,
 * la pagina in mezzo. Server component: carica siteSettings e dizionario.
 */
export async function SiteChrome({
  locale,
  path,
  dark = false,
  children,
}: SiteChromeProps) {
  const t = getDictionary(locale)
  const settings = await getSiteSettings()

  // mega-menu: ancore stabili (non localizzate) per voce, nell'ordine
  // di t.nav.sub[key].items; null = link alla sezione senza hash
  type SectionKey = keyof typeof t.nav.sub
  type Section = {
    key: SectionKey
    label: string
    base: string
    anchors: (string | null)[]
    cross?: Record<number, SectionKey>
  }
  /* una voce di menu può portare a: la sua pagina (lib/topics), un'ancora
     su una sezione reale della pagina indice, o la pagina indice stessa */
  const hrefSub = (base: string, anchor: string | null) => {
    if (!anchor) return base
    /* percorso assoluto: voce che vive fuori dalla sezione (es. /prenota) */
    if (anchor.startsWith('/')) return anchor
    /* già un percorso (es. categoria/…) oppure una voce con pagina propria */
    if (anchor.includes('/') || findTopic(base as TopicBase, anchor)) {
      return `${base}/${anchor}`
    }
    return `${base}#${anchor}`
  }

  const sections: Section[] = [
    {
      key: 'academy',
      label: t.nav.academy,
      base: '/academy',
      /* ordine a colonne del pannello (flow column, 3 righe): le prime 3
         sono l'offerta formativa (colonna sinistra, in evidenza), le
         altre 3 i servizi (colonna destra) */
      anchors: [
        'corsi-universitari',
        'corsi-custom',
        'formazione-finanziata',
        'open-day',
        'stage-placement',
        'servizi-studenti',
      ],
    },
    {
      key: 'studio',
      label: t.nav.studio,
      base: '/studios',
      anchors: [
        'registrazione',
        'mix-mastering',
        'dolby-atmos',
        'sound-design',
        'podcast',
        'affitto-studio',
      ],
    },
    {
      key: 'coworking',
      label: t.nav.coworking,
      base: '/coworking',
      /* la voce "Studio di registrazione" è uscita dal pannello: lo
         studio ha la sua macrovoce, qui era un rimando che riportava
         alla stessa pagina */
      /* "Co-playing" porta alla sezione degli spazi prenotabili oltre le
         scrivanie (box podcasting/production/drum, palco): il cliente non
         trovava da dove si prenota un box (feedback 8/11) */
      anchors: [
        'coworking',
        'co-playing',
        '/coworking/prenota',
        'sale-eventi',
        'metaverso',
      ],
    },
    {
      key: 'innovation',
      label: t.nav.innovation,
      base: '/innovazione',
      anchors: ['incubazione-accelerazione', 'aziende', 'bandi', 'cte-cobo'],
    },
    {
      key: 'magazine',
      label: t.nav.magazine,
      base: '/magazine',
      /* le quattro linee editoriali sono pagine categoria vere */
      anchors: [
        'categoria/produzione-musicale',
        'categoria/industrie-creative',
        'categoria/formazione-carriera',
        'categoria/eventi-news',
      ],
      cross: { 0: 'studio', 1: 'innovation', 2: 'academy', 3: 'coworking' },
    },
    {
      key: 'about',
      label: t.nav.about,
      base: '/chi-siamo',
      anchors: ['ecosistema', 'governance', 'contatti', 'team', 'partner'],
    },
  ]

  /**
   * Le voci di un pannello: le etichette stanno nei dizionari e le
   * ancore qui, appaiate per indice. Una voce spenta da flag
   * (lib/topics) va tolta DALLA COPPIA: filtrare solo le ancore
   * farebbe slittare le etichette su quelle sbagliate.
   */
  const voci = (s: Section) => {
    const cross: Partial<Record<number, SectionKey>> = s.cross ?? {}
    return t.nav.sub[s.key].items
      .map((label, i) => ({ label, anchor: s.anchors[i], crossKey: cross[i] }))
      .filter(
        ({ anchor }) =>
          !(
            anchor &&
            !anchor.startsWith('/') &&
            topicNascosto(s.base as TopicBase, anchor)
          )
      )
  }

  /* editorial spento: sparisce da menu e footer, e dal cross-link delle
     altre voci che ci puntavano */
  const sezioniVisibili = EDITORIAL_ATTIVO
    ? sections
    : sections.filter((s) => s.key !== 'magazine')

  const baseOf = Object.fromEntries(sections.map((s) => [s.key, s.base]))
  const labelOf = Object.fromEntries(sections.map((s) => [s.key, s.label]))

  const clean = path.startsWith('/') ? path : `/${path}`
  const flood = floodOf(clean)

  const items = sezioniVisibili.map((s) => {
    const sub = t.nav.sub[s.key]
    /* da una pagina a colore pieno, solo il pannello della SEZIONE
       CORRENTE resta nel colore; gli altri vanno in fascia scura
       (nero, testi chiari) via darkPanel. L'inline style di NavItem è
       più vicino nel DOM del wrapper flood e vince, quindi l'accento
       va passato esplicito in entrambi i casi */
    const isCurrent = clean === s.base || clean.startsWith(`${s.base}/`)
    return {
      label: s.label,
      href: localeHref(locale, s.base),
      /* pannelli: quello della sezione corrente su pagina flood è a
         colore pieno con inchiostro nero; TUTTI gli altri sono neri con
         eyebrow e titolo nel colore pieno della LORO sezione (le voci
         senza colore — innovazione, editorial, chi siamo — in osso) */
      accent:
        flood && isCurrent
          ? { accent: flood, ink: '#000000', on: '#000000' }
          : {
              accent: FLOOD_SECTIONS[s.base] ?? 'var(--osso)',
              ink: FLOOD_SECTIONS[s.base] ?? 'var(--osso)',
              on: '#000000',
            },
      /* solo la voce della sezione corrente dipinge il suo pannello nel
         colore pieno; le altre restano nere (e fanno scivolare a nero
         anche la barra, vedi barToBlack in Nav) */
      floodPanel: flood && isCurrent ? flood : undefined,
      sub: {
        eyebrow: `/${s.label.toLowerCase()}`,
        desc: sub.desc,
        explore: t.nav.explore,
        entries: voci(s).map(({ label, anchor, crossKey }, i, tutte) => {
          return {
            label,
            /* se la voce ha una pagina propria (lib/topics) si va lì;
               altrimenti resta l'ancora, che punta a una sezione vera
               della pagina indice */
            href: localeHref(locale, hrefSub(s.base, anchor)),
            /* Academy, Studio e Coworking: la prima colonna del pannello
               (metà voci, flow column) pesa di più, anche nell'overlay
               mobile — come l'offerta formativa di Academy */
            strong:
              ['academy', 'studio', 'coworking'].includes(s.key) &&
              i < Math.ceil(tutte.length / 2)
                ? true
                : undefined,
            cross: crossKey
              ? {
                  label: `/${labelOf[crossKey]}`,
                  href: localeHref(locale, baseOf[crossKey]),
                }
              : undefined,
          }
        }),
      },
    }
  })

  const pageAccent = accentOf(clean)
  const langHrefs = {
    it: clean,
    en: clean === '/' ? '/en' : `/en${clean}`,
  }

  const indirizzo = settings?.address ?? t.footer.address
  /* l'indirizzo del piede apre la mappa (rev Marco 04/12) */
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Creative Hub Bologna, ${indirizzo}`
  )}`

  /* social: UNICO posto da cui si governano (siteSettings.socialGroups in
     Sanity), divisi per spazio dell'hub. La vecchia lista piatta resta
     come fallback finché il doc non è migrato */
  const vociSocial = (links: SiteSettings['social']) =>
    links
      ?.filter((s) => s.label && s.url)
      .map((s) => ({
        label: s.label as string,
        href: s.url as string,
        external: true,
      })) ?? []

  const socialGroups = settings?.socialGroups
    ?.map((g) => ({ label: l(g.label, locale), links: vociSocial(g.links) }))
    .filter((g) => g.links.length > 0)

  const social = vociSocial(settings?.social)

  const nav = (
    <Nav
      items={items}
      locale={locale}
      langHrefs={langHrefs}
      /* brief 28/09: la CTA header è "Contattaci" (i contatti veri stanno
         in chi-siamo); la prenotazione spazi passa dalla sezione Studio.
         Sulle schede corso il click viene intercettato via [data-nav-cta]
         e apre il popup contatti con origine "header" */
      bookHref={localeHref(locale, '/chi-siamo') + '#contatti'}
      bookLabel={t.nav.contact}
      homeHref={localeHref(locale, '/')}
      dark={dark}
      menuLabel={t.nav.menu}
      langLabel={t.nav.lang}
      topbar={{
        left: t.nav.topbar.left,
        middle: t.nav.topbar.middle,
        cta: t.nav.topbar.cta,
        /* la label è "prenota l'open day": si va alla pagina open day,
           non allo shop (lo shopUrl generico resta per le CTA corso) */
        ctaHref: localeHref(locale, '/academy/open-day'),
        phone: settings?.phone,
        email: settings?.email,
      }}
    />
  )

  const footer = (
    <Footer
      /* ogni area si chiude con la sua targa a colori */
      logoArea={areaOf(path)}
      contact={{
        address: indirizzo,
        phone: settings?.phone,
        email: settings?.email,
      }}
      mapHref={mapHref}
      groups={[
        { title: t.footer.colHub, links: items.slice(0, 3) },
        { title: t.footer.colEco, links: items.slice(3) },
      ]}
      socialGroups={socialGroups}
      social={social}
      socialTitle={t.footer.colSocial}
      copyright={t.footer.copyright}
      legalTitle={t.footer.colLegal}
      legal={[
        { label: t.footer.privacy, href: localeHref(locale, '/privacy') },
        { label: t.footer.cookie, href: localeHref(locale, '/cookie') },
        { label: t.footer.transparency, href: localeHref(locale, '/trasparenza') },
        {
          label: 'Whistleblowing',
          href: 'https://creativehub.bolognaavvocati.it/',
          external: true,
        },
      ]}
      /* marchi istituzionali del piede (must cliente 23/11): lockup
         coordinato FSE+ (Coesione 21-27 / UE / Repubblica / Regione),
         partner accademici e certificazione */
      institutional={[
        {
          /* versione "piallata" del lockup (luminanza→alpha): le bandiere
             restano leggibili in mono, cosa che l'svg originale non fa */
          src: `/img/funding/fse-mono${locale === 'en' ? '-en' : ''}.png`,
          alt:
            locale === 'en'
              ? 'Cohesion Italy 21-27 — co-funded by the European Union, Italian Republic, Emilia-Romagna Region'
              : 'Coesione Italia 21-27 — cofinanziato dall’Unione europea, Repubblica Italiana, Regione Emilia-Romagna',
          h: 62,
          ratio: 5,
        },
        { src: '/img/partners/pearson.svg', alt: 'Pearson', h: 34, ratio: 4.99 },
        {
          src: '/img/partners/coventry.svg',
          alt: 'Coventry University',
          h: 44,
          ratio: 3.57,
        },
        {
          src: '/img/funding/iso-9001.png',
          alt: 'Certified ISO 9001:2015 company',
          h: 54,
          ratio: 1,
        },
        { src: '/img/funding/erasmus-mono.png', alt: 'Erasmus+', h: 44, ratio: 3.43 },
      ]}
      /* le due entità operative, sintetiche (PDF modifiche 02/12): spazi
         a CREATIBO Srl, attività accademica a MPDA Aps */
      /* rev Marco 04/12: i dati fiscali vanno a capo rispetto alla frase
         e si separano con la barra, non col punto medio (il "\n" lo
         rende il Footer) */
      corporate={[
        'Creative Hub Bologna è uno spazio di coworking gestito da CREATIBO Srl Società unipersonale\nP. IVA / C.F. 04062541208 | PEC creatibo@pec.it',
        "L'attività accademica e istituzionale è gestita da MPDA Aps — Ente di Formazione Accreditato Regione ER (DGR 1931 | Codice Organismo 11128)\nC.F. 91333740370 | P. IVA 03154561207 | PEC mpda@pec.it",
      ]}
      homeHref={localeHref(locale, '/')}
    />
  )

  if (flood) {
    /* pagina "a colore pieno": nav, contenuto e footer condividono lo
       stesso wrapper, così --bg/--fg/--surface/--line ridipingono TUTTO
       (Nav e Footer leggono già questi token, non serve toccarli).
       Niente qui dentro crea un containing block per il Nav fixed
       (solo custom properties): la barra resta ancorata al viewport. */
    return (
      <div
        style={
          {
            /* ⚠️ non bastano le custom property: <body>, sopra questo
               div nell'albero, dipinge il SUO sfondo con --bg del tema
               root (bianco/nero) — le custom property non risalgono.
               Senza un background VERO qui, ogni spazio vuoto di questa
               pagina (i gap tra le sezioni, sotto l'ultima) mostrava il
               nero di sfondo del body invece del colore di sezione. */
            background: flood,
            /* stesso motivo dello sfondo: il `color` va dichiarato QUI,
               non solo come custom property — altrimenti i titoli senza
               un `color: var(--fg)` esplicito (SectionHeader, Card…)
               ereditano il colore già calcolato su <body> (bianco, se il
               tema è dark) invece di rileggere il mio override */
            color: '#000000',
            minHeight: '100dvh',
            '--bg': flood,
            /* schede: STESSO colore dello sfondo (richiesta 2026-09-08) —
               a definirle basta il bordo in --line */
            '--surface': flood,
            '--panel': `color-mix(in srgb, #000000 24%, ${flood})`,
            '--fg': '#000000',
            /* testo secondario: nero SOLIDO (non trasparente) — un nero
               al 60% di opacità sopra --surface (già scurito) si fondeva
               nello sfondo invece di leggersi come testo */
            '--fg-2': '#141414',
            /* bordi/linee: nero a opacità ridotta — stesso "nero" del
               testo, non bianco (era la prima versione, sbagliata) e
               non nero pieno (troppo duro sulle superfici già scure) */
            '--line': 'rgba(0, 0, 0, 0.28)',
            /* --accent resta il colore di sezione PIENO (è il fill di
               CTA/pillOn esistenti, es. coworking "prenota un day pass":
               usarlo come nero rompeva quei componenti, che aspettano
               una superficie colorata con testo scuro sopra) */
            '--accent': flood,
            '--accent-ink': '#000000',
            '--accent-on': '#000000',
            /* la parola-link del marquee in topbar ("prenota l'open day"):
               fuori dal flood è azzurra, ma sull'azzurro/arancio/giallo
               pieni delle pagine interne deve leggere in nero */
            '--topbar-cta': '#000000',
            /* didascalie delle foto piena pagina (Photo.tsx): normalmente
               chiare fisse su overlay scuro, qui devono restare nere */
            '--photo-caption': '#000000',
            /* testo sopra le superfici d'inchiostro (pastiglie attive,
               chip selezionati, fasce nere): qui NON può essere --bg,
               che è il colore pieno della pagina — un box nero con i
               testi in azzurro/arancio/giallo. Chiaro neutro, come il
               #fff dei mockup sugli stessi stati selezionati. */
            '--su-inchiostro': '#FAFAFA',
          } as React.CSSProperties
        }
      >
        {nav}
        {children}
        {/* il footer NON segue il colore pieno: torna nero con i testi
            chiari e il wordmark gigante nel colore della sezione — cosi'
            la pagina si chiude invece di sfumare nel colore */}
        <div
          className="scheme-dark"
          style={{ '--giant': flood } as React.CSSProperties}
        >
          {footer}
        </div>
      </div>
    )
  }

  return (
    <>
      {/* schema fisso (niente più toggle): il menu è SEMPRE in fascia
          scura sulle pagine neutre — il wrapper non crea containing
          block per il Nav fixed (solo classe, niente transform) */}
      <div className="scheme-dark">{nav}</div>
      {pageAccent ? (
        /* div NORMALE, non display:contents: senza box Next salta lo
           scroll-to-top alla navigazione e si resta a fondo pagina */
        <div
          style={
            {
              '--accent': pageAccent.accent,
              '--accent-ink': pageAccent.ink,
              '--accent-on': pageAccent.on,
            } as React.CSSProperties
          }
        >
          {children}
        </div>
      ) : (
        children
      )}
      {/* footer sempre nero, come il menu. In HOME il logo riquadrato va
          in bianco (PDF modifiche 02/12): --giant pilota la tinta del
          logo e del wordmark gigante, qui vale solo per la home — sulle
          pagine flood continua a portare il colore di sezione */}
      <div
        className="scheme-dark"
        style={path === '/' ? ({ '--giant': '#FFFFFF' } as React.CSSProperties) : undefined}
      >
        {footer}
      </div>
    </>
  )
}
