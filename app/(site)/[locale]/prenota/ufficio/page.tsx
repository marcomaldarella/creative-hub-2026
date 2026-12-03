import type { Metadata } from 'next'
import Link from 'next/link'
import { Fragment } from 'react'
import { notFound } from 'next/navigation'
import { Button, Reveal, RevealGroup, Rule } from '@/components/ui'
import { SectionPagesNav } from '@/components/sections/SectionPagesNav'
import { SiteChrome } from '@/components/sections/SiteChrome'
import { UfficioCarousel, type UfficioSlide } from '@/components/sections/UfficioCarousel'
import { UfficioRail } from '@/components/sections/UfficioRail'
import { UfficioVisitForm } from '@/components/sections/UfficioVisitForm'
import { isLocale, localeHref } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { pageAlternates } from '@/lib/seo'
import { urlFor } from '@/lib/sanity/image'
import { getSectionImages, getSiteSettings } from '@/lib/sanity/queries'
import { getUfficioPage, lsPick, mergeUfficio, type UffFoto } from '@/lib/sanity/ufficioPage'
import { formatPrice, getBookableProducts } from '@/lib/woocommerce'
import styles from './page.module.css'

export const dynamic = 'force-dynamic'

/**
 * Landing Ufficio (mockup cliente 02/12): prende il posto della scheda
 * prodotto generica su /prenota/ufficio — il segmento statico vince
 * sulla route [slug]. Contenuti del mockup, chrome del sito (nav vera,
 * subnav coworking, flood giallo di sezione), foto da Sanity
 * (sectionMedia "ufficio").
 */

/* icone del mockup: sprite lineare, stroke 1.6 (stile della pagina
   coworking). Un componente solo, path per nome. */
const ICON_PATHS: Record<string, React.ReactNode> = {
  wifi: (<><path d="M5 12.5a10 10 0 0 1 14 0" /><path d="M8.5 16a5 5 0 0 1 7 0" /><path d="M2 9a15 15 0 0 1 20 0" /><circle cx="12" cy="19.5" r=".8" fill="currentColor" /></>),
  meet: (<><rect x="3" y="9" width="18" height="6" rx="3" /><path d="M7 9V6.5M12 9V6.5M17 9V6.5M7 15v2.5M12 15v2.5M17 15v2.5" /></>),
  print: (<><path d="M7 9V3h10v6" /><rect x="3" y="9" width="18" height="8" rx="1.5" /><path d="M7 14h10v7H7z" /><path d="M17.5 12h.01" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 6 8.5 7 8.5-7" /></>),
  coffee: (<><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" /><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" /><path d="M8 2.5c-.6.8-.6 1.7 0 2.5M12 2.5c-.6.8-.6 1.7 0 2.5" /></>),
  leaf: (<><path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15z" /><path d="M5 19 13 11" /></>),
  desk: (<><path d="M3 8h18M5 8v12M19 8v12M5 13h6v7" /><path d="M14 4h4v4" /></>),
  badge: (<><rect x="4" y="3" width="16" height="18" rx="1.5" /><circle cx="12" cy="10" r="3" /><path d="M8 17c.8-1.8 2.2-2.6 4-2.6s3.2.8 4 2.6" /></>),
  pin: (<><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></>),
  users: (<><circle cx="9" cy="8" r="3.2" /><path d="M3 19c.8-3.2 3.1-5 6-5s5.2 1.8 6 5" /><path d="M15.5 4.8a3.2 3.2 0 0 1 0 6.4M17.5 14.3c1.8.6 3 2.2 3.5 4.7" /></>),
  car: (<><path d="M5 16V11l2-5h10l2 5v5" /><path d="M3 16h18v3H3z" /><circle cx="7.5" cy="13.5" r=".8" fill="currentColor" /><circle cx="16.5" cy="13.5" r=".8" fill="currentColor" /><path d="M4 11h16" /></>),
  train: (<><rect x="5" y="3" width="14" height="14" rx="3" /><path d="M5 11h14M9 21l-2-3M15 21l2-3" /><circle cx="9" cy="14" r=".8" fill="currentColor" /><circle cx="15" cy="14" r=".8" fill="currentColor" /></>),
  phone: (<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />),
  arrow: (<path d="M5 12h14M13 6l6 6-6 6" />),
  plus: (<path d="M12 5v14M5 12h14" />),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  snow: (<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11" />),
}

function Ico({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? styles.ico} aria-hidden="true">
      {ICON_PATHS[name]}
    </svg>
  )
}

/* icone della griglia servizi e della riga meta, nell'ordine dei testi */
const AMEN_ICONS = ['wifi', 'meet', 'print', 'mail', 'coffee', 'leaf', 'badge', 'desk']
const META_ICONS = ['pin', 'wifi', 'users', 'car']
const FEAT_LIST_ICONS: string[][] = [
  ['coffee', 'leaf', 'users'],
  ['meet', 'users', 'clock'],
  ['leaf', 'users', 'snow'],
]
const ZONA_ICONS = ['car', 'train', 'pin', 'phone']

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  const u = mergeUfficio(t.ufficio, await getUfficioPage().catch(() => null), locale)
  return {
    title: u.seo.title,
    description: u.seo.desc,
    alternates: pageAlternates(locale, '/prenota/ufficio'),
  }
}

export default async function UfficioPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)

  const [media, settings, products, cms] = await Promise.all([
    getSectionImages('ufficio'),
    getSiteSettings(),
    getBookableProducts().catch(() => []),
    getUfficioPage().catch(() => null),
  ])
  /* testi dal CMS (Pagina Ufficio), campo vuoto = dizionario */
  const u = mergeUfficio(t.ufficio, cms, locale)

  const foto = (slot: string, w = 1400): string | null =>
    media[slot] ? urlFor(media[slot]).width(w).auto('format').quality(80).url() : null

  /* foto dal doc Landing Ufficio: se un gruppo è compilato lì vince,
     altrimenti si torna agli slot storici di Media del sito */
  const cmsSrc = (f: NonNullable<UffFoto>, w: number): string | null =>
    f.image?.asset
      ? urlFor(f.image as Parameters<typeof urlFor>[0]).width(w).auto('format').quality(80).url()
      : null
  const slidesCms = (fotos: UffFoto[] | null | undefined, w = 1400): UfficioSlide[] =>
    (fotos ?? [])
      .map((f) => (f ? { src: cmsSrc(f, w), alt: lsPick(f.alt, locale) ?? '' } : { src: null, alt: '' }))
      .filter((s): s is UfficioSlide => Boolean(s.src))

  const slidesOf = (slots: string[], alts: string[]): UfficioSlide[] =>
    slots
      .map((slot, k) => ({ src: foto(slot), alt: alts[k] ?? '' }))
      .filter((s): s is UfficioSlide => Boolean(s.src))

  const heroCms = slidesCms(cms?.heroFotos)
  const heroSlides = heroCms.length
    ? heroCms
    : slidesOf(
        ['hero-01-ufficio-postazioni', 'hero-02-ufficio-tavolo-tondo', 'hero-03-ufficio-vetrata', 'hero-04-scrivania-vista-alberi', 'hero-05-ingresso-cw300', 'hero-06-corridoio-cw300', 'hero-07-corridoio-cw301'],
        u.heroAlts,
      )
  const featFallback: UfficioSlide[][] = [
    slidesOf(['ristoro-01-vending', 'ristoro-02-angolo-caffe', 'ristoro-03-tavolino-culture'], u.featureAlts.ristoro),
    slidesOf(['riunioni-01-sala-tavolo-vetro', 'riunioni-02-sala-ingresso', 'riunioni-03-brainstorming-room', 'riunioni-04-sala-formazione'], u.featureAlts.riunioni),
    slidesOf(['relax-01-lounge', 'relax-02-divano-parete-3d', 'relax-03-divani', 'relax-04-banano'], u.featureAlts.relax),
  ]
  const featSlides: UfficioSlide[][] = featFallback.map((fallback, k) => {
    const own = slidesCms(cms?.features?.[k]?.fotos)
    return own.length ? own : fallback
  })
  const railCms = (cms?.rail ?? [])
    .map((r) => {
      if (!r) return null
      const src = (r.image?.asset ? cmsSrc({ image: r.image }, 1100) : null) ?? (r.slot ? foto(r.slot, 1100) : null)
      return src
        ? { src, caption: lsPick(r.caption, locale) ?? '', tall: r.tall === true }
        : null
    })
    .filter((it): it is { src: string; caption: string; tall: boolean } => it !== null)
  const railItems = railCms.length
    ? railCms
    : u.rail
        .map((row) => ({
          src: foto(String(row[0]), 1100),
          caption: String(row[1]),
          tall: row[2] === true,
        }))
        .filter((it): it is { src: string; caption: string; tall: boolean } => Boolean(it.src))
  const zonaCms = slidesCms(cms?.zonaFotos, 900)

  /* disponibilità: nel doc della landing, con fallback su Impostazioni sito */
  const nUffici = cms?.ufficiDisponibili ?? settings?.ufficiDisponibili
  const availOn = typeof nUffici === 'number' && nUffici > 0

  /* altri spazi: gli stessi tre del mockup, coi prezzi veri del catalogo */
  const otherSlugs = ['day-pass', 'day-pass-pacchetto-10-ingressi', 'sala-riunioni']
  const others = otherSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  const contatti = localeHref(locale, '/chi-siamo') + '#contatti'
  const carLabels = { prev: u.carPrev, next: u.carNext, thumb: u.carThumb, label: u.h1 }

  const br = (s: string) =>
    s.split('\n').map((line, k) => (
      <span key={k}>
        {k > 0 && <br />}
        {line}
      </span>
    ))

  return (
    <SiteChrome locale={locale} path="/prenota/ufficio">
      <SectionPagesNav locale={locale} base="/coworking" current="/coworking/prenota" />
      <main className={styles.main}>
        {/* ————— hero: slideshow + prenota ————— */}
        <header className={styles.hero}>
          <div className={styles.heroMedia}>
            <UfficioCarousel slides={heroSlides} auto={5000} thumbs labels={carLabels} aspect="4 / 3.1" />
          </div>
          <div className={styles.heroText}>
            <Reveal as="span" className={`${styles.titoletto} ${styles.kicker}`}>
              {u.kicker}
            </Reveal>
            <Reveal as="h1" className={styles.title} delay={60}>
              {u.h1}
            </Reveal>
            <Reveal as="p" className={styles.price} delay={120}>
              {u.price} <small>{u.priceNote}</small>
            </Reveal>
            {typeof nUffici === 'number' && (
              <Reveal as="p" className={styles.avail} delay={150}>
                <span className={styles.dot} aria-hidden="true" />
                {availOn ? (
                  <span>
                    <b>{u.availSome.replace('{n}', String(nUffici))}</b> {u.availSomeTail}
                  </span>
                ) : (
                  <span>
                    <b>{u.availNone}</b> {u.availNoneTail}
                  </span>
                )}
              </Reveal>
            )}
            <Reveal as="p" className={styles.lede} delay={180}>
              {u.lede}
            </Reveal>
            <Reveal as="ul" className={styles.meta} delay={220}>
              {u.meta.map((m, k) => (
                <li key={m}>
                  <Ico name={META_ICONS[k]} />
                  {m}
                </li>
              ))}
            </Reveal>
            <Reveal className={styles.ctas} delay={260}>
              <Button href={contatti}>{u.contact}</Button>
              <Button href="#visita" variant="ghost">
                {u.visit}
              </Button>
            </Reveal>
            <Reveal as="p" className={styles.bookNote} delay={300}>
              {u.bookNote}
            </Reveal>

            <Reveal className={styles.panel} delay={340}>
              <div className={styles.panelHead}>
                <b>{u.panelTitle}</b>
                <span>{u.panelSub}</span>
              </div>
              <dl>
                {u.panel.map(([dt, dd]) => (
                  <Fragment key={dt}>
                    <dt>{dt}</dt>
                    <dd>{dd}</dd>
                  </Fragment>
                ))}
              </dl>
              <a className={styles.panelCta} href={contatti}>
                {u.panelCta} <Ico name="arrow" />
              </a>
            </Reveal>
          </div>
        </header>

        <Rule left={u.ruleLeft} right={u.ruleRight} />

        {/* ————— cosa include ————— */}
        <section className={styles.sez} id="include">
          <div className={styles.sezHead}>
            <Reveal as="h2" className={styles.h2}>
              {br(u.includeTitle)}
            </Reveal>
            <Reveal as="p" className={styles.lede} delay={80}>
              {u.includeLede}
            </Reveal>
          </div>
          <RevealGroup as="ul" className={styles.amen}>
            {u.amen.map(([title, text], k) => (
              <li key={title} className="rv" style={{ transitionDelay: `${(k % 4) * 60}ms` }}>
                <span className={styles.badge}>
                  <Ico name={AMEN_ICONS[k]} />
                </span>
                <div>
                  <b>{title}</b>
                  <span>{text}</span>
                </div>
              </li>
            ))}
          </RevealGroup>
        </section>

        {/* ————— su misura, in tre passi ————— */}
        <section className={`${styles.sez} ${styles.sezTight}`}>
          <div className={styles.sezHead}>
            <Reveal as="h2" className={styles.h2}>
              {br(u.stepsTitle)}
            </Reveal>
            <Reveal as="p" className={styles.lede} delay={80}>
              {u.stepsLede}
            </Reveal>
          </div>
          <RevealGroup as="ol" className={styles.steps}>
            {u.steps.map(([title, text], k) => (
              <li key={title} className={`rv ${styles.step}`} style={{ transitionDelay: `${k * 90}ms` }}>
                <span className={styles.n}>0{k + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </RevealGroup>
        </section>

        {/* ————— spazi comuni ————— */}
        <section aria-label={u.othersTitle}>
          {u.features.map((f, k) => (
            <article key={f.kicker} className={k % 2 === 1 ? `${styles.feat} ${styles.featFlip}` : styles.feat}>
              <Reveal className={styles.featMedia}>
                <UfficioCarousel slides={featSlides[k]} labels={{ ...carLabels, label: f.kicker }} aspect="4 / 3" />
              </Reveal>
              <div className={styles.featText}>
                <Reveal as="span" className={styles.titoletto}>
                  {f.kicker}
                </Reveal>
                <Reveal as="h3" className={styles.h3} delay={60}>
                  {f.title}
                </Reveal>
                <Reveal as="p" delay={120}>
                  {f.text}
                </Reveal>
                <Reveal as="ul" className={styles.featList} delay={180}>
                  {f.list.map((li, j) => (
                    <li key={li}>
                      <Ico name={FEAT_LIST_ICONS[k][j]} />
                      {li}
                    </li>
                  ))}
                </Reveal>
                {'cta' in f && f.cta && (
                  <Reveal className={styles.featCta} delay={240}>
                    <Button href={localeHref(locale, '/prenota/sala-riunioni')} variant="ghost">
                      {f.cta}
                    </Button>
                  </Reveal>
                )}
              </div>
            </article>
          ))}
        </section>

        {/* ————— la zona ————— */}
        <section className={`${styles.sez} ${styles.dark}`} id="zona">
          <div className={styles.zona}>
            <div>
              <Reveal as="span" className={styles.titoletto}>
                {u.zonaKicker}
              </Reveal>
              <Reveal as="h2" className={styles.zonaBig} delay={60}>
                {u.zonaTitle} <em>{u.zonaTitleEm}</em>
              </Reveal>
              <Reveal as="p" className={styles.lede} delay={120}>
                {u.zonaLede}
              </Reveal>
              <Reveal as="ul" className={styles.zonaList} delay={180}>
                {u.zonaList.map(([b, s], k) => (
                  <li key={b}>
                    <span className={styles.zonaBadge}>
                      <Ico name={ZONA_ICONS[k]} />
                    </span>
                    <div>
                      <b>{b}</b>
                      <span>{s}</span>
                    </div>
                  </li>
                ))}
              </Reveal>
              <Reveal className={`${styles.ctas} ${styles.zonaCtas}`} delay={240}>
                <a
                  className={styles.btnLight}
                  href="https://www.google.com/maps/dir/?api=1&destination=Via+del+Tappezziere+4,+Bologna"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {u.zonaDirections} <Ico name="arrow" />
                </a>
                <a className={styles.btnOutlineLight} href="#visita">
                  {u.zonaVisit}
                </a>
              </Reveal>
            </div>
            <Reveal className={styles.zonaMedia} delay={120}>
              <div className={styles.map}>
                <iframe
                  title={u.zonaMapTitle}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Via+del+Tappezziere+4,+40138+Bologna&z=15&output=embed"
                />
                <span className={styles.mapPin}>
                  <Ico name="pin" />
                  {u.zonaPin}
                </span>
              </div>
              <div className={styles.zonaPhotos}>
                {zonaCms.length
                  ? zonaCms.map((s, k) => (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img key={k} src={s.src} alt={s.alt} loading="lazy" />
                    ))
                  : (['zona-01-ingresso-esterno', 'zona-02-facciata'] as const).map((slot, k) => {
                      const src = foto(slot, 900)
                      return src ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img key={slot} src={src} alt={u.zonaPhotoAlts[k]} loading="lazy" />
                      ) : null
                    })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ————— la struttura ————— */}
        <section className={styles.sez} id="struttura">
          <div className={styles.sezHead}>
            <Reveal as="h2" className={styles.h2}>
              {u.strutturaTitle}
            </Reveal>
            <Reveal as="p" className={styles.lede} delay={80}>
              {u.strutturaLede}
            </Reveal>
          </div>
          <Reveal className={styles.stats}>
            {u.stats.map(([b, s]) => (
              <div key={b}>
                <b>{b}</b>
                <span>{s}</span>
              </div>
            ))}
          </Reveal>
          <Reveal delay={100}>
            <UfficioRail items={railItems} labels={{ prev: u.railPrev, next: u.railNext }} />
          </Reveal>
        </section>

        {/* ————— FAQ ————— */}
        <section className={`${styles.sez} ${styles.sezTight}`}>
          <div className={styles.faq}>
            <Reveal as="h2" className={styles.h2}>
              {br(u.faqTitle)}
            </Reveal>
            <Reveal delay={80}>
              {u.faq.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <span className={styles.plus}>
                      <Ico name="plus" className={`${styles.ico} ${styles.plusIco}`} />
                    </span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ————— prenota una visita: il form ————— */}
        <section className={`${styles.sez} ${styles.dark}`} id="visita">
          <div className={styles.visita}>
            <div>
              <Reveal as="span" className={styles.titoletto}>
                {u.visita.kicker}
              </Reveal>
              <Reveal as="h2" className={styles.h2} delay={60} style={{ marginTop: 18 }}>
                {u.visita.title} <em className={styles.visitaEm}>{u.visita.titleEm}</em>
              </Reveal>
              <Reveal as="p" className={styles.lede} delay={120} style={{ marginTop: 20 }}>
                {u.visita.lede}
              </Reveal>
            </div>
            <Reveal delay={140}>
              <UfficioVisitForm
                labels={u.visita}
                privacyHref={localeHref(locale, '/privacy')}
              />
            </Reveal>
          </div>
        </section>

        {/* ————— CTA finale ————— */}
        <section className={`${styles.sez} ${styles.dark}`} id="contatti">
          <div className={styles.ctaBand}>
            <div>
              <Reveal as="span" className={styles.titoletto}>
                {u.ctaKicker}
              </Reveal>
              <Reveal as="h2" className={styles.h2} delay={60}>
                {u.ctaTitle}
                <br />
                <em>{u.ctaTitleEm}</em>
              </Reveal>
              <Reveal className={styles.ctas} delay={140}>
                <a className={styles.btnLight} href={contatti}>
                  {u.contact} <Ico name="arrow" />
                </a>
                <a className={styles.btnOutlineLight} href="#visita">
                  {u.zonaVisit}
                </a>
              </Reveal>
            </div>
            <Reveal className={styles.contacts} delay={120}>
              <a className={styles.contactRow} href="tel:+390516313706">
                <span>051 631 3706, interno 1</span>
                <Ico name="phone" />
              </a>
              <a className={styles.contactRow} href="mailto:hello@bologna-creativehub.it">
                <span>hello@bologna-creativehub.it</span>
                <Ico name="mail" />
              </a>
              <a className={styles.contactRow} href="#zona">
                <span>Via del Tappezziere 4, Bologna</span>
                <Ico name="pin" />
              </a>
            </Reveal>
          </div>
        </section>

        {/* ————— altri spazi ————— */}
        {others.length > 0 && (
          <section className={`${styles.sez} ${styles.dark}`} style={{ paddingTop: 0 }}>
            <div className={styles.sep} />
            <div className={styles.othersHead}>
              <div>
                <span className="mono">{u.othersKicker}</span>
                <h2 className={styles.h3} style={{ marginTop: 8 }}>
                  {u.othersTitle}
                </h2>
              </div>
              <Link className={`mono ${styles.othersAll}`} href={localeHref(locale, '/coworking/prenota')}>
                {u.othersAll}
              </Link>
            </div>
            <RevealGroup className={styles.othersGrid}>
              {others.map((p, k) => (
                <Link
                  key={p.id}
                  href={localeHref(locale, `/prenota/${p.slug}`)}
                  className={`rv ${styles.oc}`}
                  style={{ transitionDelay: `${k * 80}ms` }}
                >
                  <div className={styles.m}>
                    {p.image && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={p.image.src} alt={p.image.alt || p.name} loading="lazy" />
                    )}
                  </div>
                  <div className={styles.b}>
                    {p.name}
                    <span>{formatPrice(p.price, locale) || t.prenota.onRequest}</span>
                  </div>
                </Link>
              ))}
            </RevealGroup>
          </section>
        )}
      </main>
    </SiteChrome>
  )
}
