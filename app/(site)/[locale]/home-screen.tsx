import Link from 'next/link'
import {
  ArrowLink,
  Button,
  Counter,
  CounterRow,
  Reveal,
  RevealGroup,
  SectionHeader,
} from '@/components/ui'
import { SiteChrome } from '@/components/sections/SiteChrome'
import { PartnerGrid } from '@/components/sections/PartnerGrid'
import { ParallaxMedia } from '@/components/sections/ParallaxMedia'
import { HeroSlider } from '@/components/sections/HeroSlider'
import { HighlightsCarousel } from '@/components/sections/HighlightsCarousel'
import { PhotoFull, PhotoSplit } from '@/components/sections/Photo'
import { EcosystemBento } from '@/components/sections/EcosystemBento'
import { MethodCards } from '@/components/sections/MethodCards'
import { NodeCards } from '@/components/sections/NodeCards'
import { ArticleCard } from '@/components/magazine/ArticleCard'
import { EDITORIAL_ATTIVO } from '@/lib/flags'
import { localeHref, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { getHomeData, getSectionImages } from '@/lib/sanity/queries'
import { l } from '@/lib/sanity/l'
import { urlFor } from '@/lib/sanity/image'
import type { StaticImageData } from 'next/image'
import studioSslImg from '@/public/img/foto/studio-ssl.jpg'
import liveBandImg from '@/public/img/foto/live-band.jpg'
import sedeImg from '@/public/img/foto/sede.jpg'
import styles from './page.module.css'

function fmtLocale(locale: Locale): string {
  return locale === 'it' ? 'it-IT' : 'en-GB'
}

function openDayLabel(date: string | undefined, locale: Locale): string | null {
  if (!date) return null
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return null
  const day = new Intl.DateTimeFormat(fmtLocale(locale), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(d)
  const time = new Intl.DateTimeFormat(fmtLocale(locale), {
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
  return `${day} — ${time}`.toLowerCase()
}

/**
 * La home: hero swiper a tre voci su video (modello Indaco, approvato
 * 2026-09-17). L'hero a sfera è passato a /innovazione, /home-2 ora
 * redirige qui.
 */
export async function HomeScreen({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)

  const [home, media, comuni] = await Promise.all([
    getHomeData(),
    getSectionImages('home'),
    getSectionImages('comuni'),
  ])
  const { settings, latestArticles, partners } = home

  /* foto sostituibili dal CMS (Media del sito → Home); senza slot
     compilato resta la foto di repo, col suo blur da import statico */
  const foto = (slot: string, fallback: StaticImageData, w: number, h: number) =>
    media[slot]
      ? urlFor(media[slot]).width(w).height(h).fit('crop').auto('format').url()
      : fallback
  /* una foto, un posto solo: le stesse tre servono anche da fallback
     alle card del magazine, lì serve il path stringa */
  const fotoSsl = foto('studio-ssl', studioSslImg, 1920, 1440)
  const fotoLive = foto('live-band', liveBandImg, 1440, 1920)
  const fotoSede = foto('sede', sedeImg, 1920, 1200)
  const src = (f: StaticImageData | string) =>
    typeof f === 'string' ? f : f.src

  /* slot condivisi (doc "comuni"): il carosello è client e non può
     fetchare, gli URL CMS glieli passa la pagina */
  const comune = (slot: string) =>
    comuni[slot]
      ? urlFor(comuni[slot])
          .width(1200)
          .height(1500)
          .fit('crop')
          .auto('format')
          .url()
      : undefined

  const stats = [
    t.home.stats.students,
    t.home.stats.partners,
    t.home.stats.placement,
    t.home.stats.startups,
  ]

  const partnerNames = partners
    .map((p) => p.name)
    .filter((name): name is string => Boolean(name))

  const openDate = openDayLabel(settings?.openDay?.date, locale)
  const openTitle = l(settings?.openDay?.title, locale)
  /* la CTA open day va su un URL esterno SOLO se impostato nel CMS;
     altrimenti sulla pagina interna /academy/open-day (lo shopUrl di
     fallback puntava a shop.bologna-creativehub.it, dominio inesistente) */
  const openUrl = settings?.openDay?.ctaUrl
  const openExternal = Boolean(openUrl && /^https?:/.test(openUrl))
  const openHref = openExternal
    ? (openUrl as string)
    : localeHref(locale, '/academy/open-day')

  return (
    // niente flag dark: la hero segue il tema, la nav deve invertirsi con lui
    <SiteChrome locale={locale} path="/">
      <main>
        {/* parallasse leggero sulle foto grandi */}
        <ParallaxMedia />
        {/* ————— hero: swiper a tre voci su video con annotazioni,
            approvato dal cliente 2026-09-17 (l'orb è passato a
            /innovazione); le clip sono i cut già in libreria dei nodi */}
        {/* i titoli dello slider sono link: l'h1 della pagina è questo,
            nascosto ma letto da crawler e screen reader */}
        <h1 className="sr-only">{t.home.seoH1}</h1>
        <HeroSlider
            /* il claim "international college" è stato tolto dalla home
               (23/11: in home dava l'idea che l'hub fosse solo
               un'accademia) — vive ora nella testata di /academy */
            annot={['', t.hero.coords]}
            caption={{
              tagline: t.hero.tagline,
              text: t.hero.caption,
              sub: t.hero.captionSub,
            }}
            cta={{ label: t.hero.discover, href: '#manifesto' }}
            slides={[
              {
                title: t.home.bento[0].title,
                text: t.home.bento[0].text,
                href: localeHref(locale, '/academy'),
                video: '/video/node-academy.mp4',
                accent: 'var(--azzurro-ink)',
              },
              {
                title: t.home.bento[1].title,
                text: t.home.bento[1].text,
                href: localeHref(locale, '/studios'),
                video: '/video/node-studio.mp4',
                accent: 'var(--arancio)',
              },
              {
                title: t.home.bento[2].title,
                text: t.home.bento[2].text,
                href: localeHref(locale, '/coworking'),
                video: '/video/node-coworking.mp4',
                accent: 'var(--giallo-fluo)',
              },
              /* 4ª voce (PDF modifiche 02/12): l'incubatore, dopo
                 coworking. La sezione innovazione non ha colore suo
                 (resta in osso come nel mega-menu); clip generica
                 dell'hub finché non c'è una girata dedicata */
              {
                title: t.home.nodeCards[0].title,
                text: t.home.nodeCards[0].text,
                href: localeHref(locale, '/innovazione'),
                video: '/video/creative-hub-8s-02-1920x1080.mp4',
                accent: 'var(--osso)',
              },
            ]}
          />

        {/* ————— manifesto: titolo centrale + statement gigante (ref endzeit) ————— */}
        <section className={styles.sez} id="manifesto">
          <div className={`wrap ${styles.manifestoWrap}`}>
            <Reveal as="span" className={`mono ${styles.manifestoKicker}`}>
              {t.home.manifestoRuleRight}
            </Reveal>
            <Reveal
              as="h2"
              className={`display-black ${styles.manifestoStatement}`}
              delay={60}
            >
              {t.home.manifestoNeg}
            </Reveal>
            <RevealGroup className={styles.manifestoCols}>
              <Reveal as="p" delay={120}>
                {t.home.manifestoCol1}
              </Reveal>
              <Reveal as="div" delay={210}>
                <p>{t.home.manifestoCol2}</p>
                <Link
                  href={localeHref(locale, '/chi-siamo')}
                  className={styles.manifestoCta}
                >
                  <span>{t.home.manifestoCta}</span>
                  <span className={styles.manifestoCtaBall} aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 12h15" />
                      <path d="M13 5.5 19.5 12 13 18.5" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            </RevealGroup>
          </div>
        </section>

        {/* ————— tre nodi ————— */}
        {/* fascia nera unica: dalle tre aree fino a "Storie di mestiere"
            (esclusa) — sfondo nero, testi e cose bianche */}
        <div className="scheme-dark">
        <section className={`${styles.sez} ${styles.nodesSez}`}>
          <div className="wrap">
            <SectionHeader
              kicker={t.home.ecosystemKicker}
              title={t.home.ecosystemTitle}
            />
            <EcosystemBento
              items={t.home.bento}
              hrefs={[
                localeHref(locale, '/academy'),
                localeHref(locale, '/studios'),
                localeHref(locale, '/coworking'),
              ]}
            />
            <NodeCards
              className={styles.minorNodes}
              cards={t.home.nodeCards}
              image={comune('node-incubatore')}
              hrefs={[
                localeHref(locale, '/innovazione'),
                localeHref(locale, '/magazine'),
                localeHref(locale, '/chi-siamo'),
              ]}
            />
          </div>
        </section>

        {/* ————— foto: la regia SSL, a tutta pagina ————— */}
        <PhotoFull
          src={fotoSsl}
          alt="La regia dello studio di registrazione del Creative Hub, con console SSL, monitor da studio e sintetizzatori"
          kicker={t.home.photoStudio.kicker}
          caption={t.home.photoStudio.caption}
          video={{
            src: '/video/hero-5s-1920x1080.mp4',
            portrait: '/video/hero-5s-1080x1920.mp4',
          }}
        />

        {/* ————— metodo (§ 04) ————— */}
        <section className={`${styles.sez} ${styles.methodSez}`}>
          <div className="wrap">
            <Reveal as="span" className={`mono ${styles.methodKicker}`}>
              {t.home.methodKicker}
            </Reveal>
            <Reveal delay={80}>
              <MethodCards title={t.home.methodTitle} items={t.home.method} />
            </Reveal>
          </div>
        </section>

        {/* ————— foto verticale: la live room in funzione ————— */}
        <section className={styles.sez}>
          <PhotoSplit
            src={fotoLive}
            width={1440}
            height={1920}
            alt="Studenti del Creative Hub che suonano dal vivo nella live room: voce, chitarre, batteria e tastiere"
            kicker={t.home.photoLive.kicker}
            title={t.home.photoLive.title}
            text={t.home.photoLive.text}
          />
        </section>

        {/* ————— hi-lights carousel (§ 05) ————— */}
        <HighlightsCarousel
          eyebrow={t.home.highlights.eyebrow}
          slides={t.home.highlights.slides}
          hrefs={[
            localeHref(locale, '/studios'),
            localeHref(locale, '/coworking'),
            `${localeHref(locale, '/academy')}?tipo=custom`,
          ]}
          images={{
            academy: comune('node-academy'),
            studio: comune('node-studio'),
            spazi: comune('node-spazi'),
          }}
        />

        {/* ————— counters: titolo a sinistra (~25%), numeri inline nel resto ————— */}
        <section className={styles.counters}>
          <div className={`wrap ${styles.countersGrid}`}>
            <div>
              <h2 className={`display-black ${styles.countersTitle}`}>
                {t.home.resultsRuleLeft}
              </h2>
              <span className={`mono ${styles.countersYear}`}>
                {t.home.resultsRuleRight}
              </span>
            </div>
            <CounterRow>
              {stats.map((stat) => (
                <Counter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  formatLocale={fmtLocale(locale)}
                />
              ))}
            </CounterRow>
          </div>
        </section>

        {/* ————— network (§ 06): titolo a sinistra, approfondimento + cta partner a destra ————— */}
        {partnerNames.length > 0 && (
          <section className={styles.sez}>
            <div className={`wrap ${styles.networkHead}`}>
              <div>
                <Reveal as="span" className={`mono ${styles.networkKicker}`}>
                  {t.home.networkKicker}
                </Reveal>
                <Reveal
                  as="h2"
                  className={`display-thin ${styles.networkTitle}`}
                  delay={80}
                >
                  {t.home.networkTitle}
                </Reveal>
              </div>
              <Reveal as="div" className={styles.networkSide} delay={160}>
                <p>{t.home.networkText}</p>
                <Link
                  href={localeHref(locale, '/chi-siamo#partner')}
                  className={styles.manifestoCta}
                >
                  <span>{t.home.networkCta}</span>
                  <span className={styles.manifestoCtaBall} aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 12h15" />
                      <path d="M13 5.5 19.5 12 13 18.5" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            </div>
            {/* revisione 24/11: stessa tabella delle griglie interne
                (chi-siamo) — i partner senza logo escono come nome in
                cella, non più concatenati su una riga. 25/11: sei per
                riga e celle 4:3, più marchi a schermo e meno scroll */}
            <div className={`wrap ${styles.partnerTable}`}>
              <PartnerGrid names={partnerNames} columns={6} />
            </div>
            <div className={`wrap ${styles.networkFoot}`}>
              <span className="mono">{t.home.networkRight}</span>
              <span className="mono">{partnerNames.length}</span>
            </div>
          </section>
        )}
        </div>

        {/* ————— magazine: nascosto finché editorial non riapre ————— */}
        {EDITORIAL_ATTIVO && (
        <section className={styles.sez}>
          <div className="wrap">
            <SectionHeader
              kicker={t.home.magazineKicker}
              title={t.home.magazineTitle}
            />
            <RevealGroup className={styles.mag}>
              {latestArticles.map((article, i) => (
                <ArticleCard
                  key={article._id}
                  article={article}
                  locale={locale}
                  reveal
                  /* card piatte senza scatola, e foto di sede al posto
                     dei gradient placeholder */
                  flat
                  fallbackSrc={
                    /* stesse foto (e stessi slot CMS) delle fasce sopra */
                    [src(fotoSsl), src(fotoLive), src(fotoSede)][i % 3]
                  }
                />
              ))}
            </RevealGroup>
            <Reveal className={styles.magAll} delay={180}>
              <ArrowLink href={localeHref(locale, '/magazine')}>
                {t.home.magazineAll}
              </ArrowLink>
            </Reveal>
          </div>
        </section>
        )}

        {/* ————— open day (azzurro) ————— */}
        <section className={`${styles.sez} ${styles.openday}`}>
          <span className={`mono ${styles.frameL}`} aria-hidden="true">
            {t.home.opendayFrameA}
          </span>
          <span className={`mono ${styles.frameR}`} aria-hidden="true">
            {t.home.opendayFrameB}
          </span>
          <div className={`wrap ${styles.opendayIn}`}>
            <div>
              <span className={`mono ${styles.opendayDate}`}>
                {openDate ?? openTitle}
              </span>
              <h2 className={`display-black ${styles.opendayTitle}`}>
                {t.home.opendayTitleLine1}
                <br />
                {t.home.opendayTitleLine2}
              </h2>
            </div>
            <Button href={openHref} external={openExternal} variant="osso">
              {t.home.opendayCta}
            </Button>
          </div>
        </section>

        {/* ————— l'ingresso della sede: ultima immagine prima del footer ————— */}
        <PhotoFull
          src={fotoSede}
          alt="L'ingresso della sede del Creative Hub Bologna in via del Tappezziere 4"
          kicker={t.home.photoSede.kicker}
          caption={t.home.photoSede.caption}
          height="band"
        />
      </main>
    </SiteChrome>
  )
}
