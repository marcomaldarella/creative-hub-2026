import type { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { ArrowLink, Reveal } from '@/components/ui'
import { SiteChrome } from '@/components/sections/SiteChrome'
import { BookingFlow } from '@/components/sections/BookingFlow'
import { Availability } from '@/components/sections/Availability'
import { SectionPagesNav } from '@/components/sections/SectionPagesNav'
import { getAvailabilitySection } from '@/lib/scuolasemplice'
import { isLocale, localeHref } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { pageAlternates } from '@/lib/seo'
import { getSectionImages } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/image'
import { getBookableProducts } from '@/lib/woocommerce'
import styles from './page.module.css'

export const dynamic = 'force-dynamic'

/* voce del flusso → prodotto WooCommerce. Rev Marco 02/12: il wizard
   chiude SEMPRE su una prenotazione col pagamento, MAI su un form-lead
   ("sarà la segreteria a registrare l'anagrafica") — le due voci senza
   prodotto escono sulla loro pagina (ufficio → landing, aula magna →
   sale & eventi). */
const SHOP_SLUGS: Record<string, string> = {
  'day-pass': 'day-pass',
  'dieci-ingressi': 'day-pass-pacchetto-10-ingressi',
  'quick-desk': 'quick-desk',
  'full-desk': 'full-desk',
  'vip-quick-pass': 'vip-quick-pass-annuale',
  'sala-riunioni': 'sala-riunioni',
  'sala-didattica': 'sala-didattica',
  'area-culture': 'area-culture',
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  return {
    title: t.prenota.title,
    description: t.prenota.metaDesc,
    alternates: pageAlternates(locale, '/coworking/prenota'),
  }
}

export default async function PrenotaPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)

  /* catalogo WooCommerce (con fallback locale): serve solo a risolvere i
     permalink reali delle voci che hanno un prodotto sullo shop.
     La disponibilità invece è il dato vero, letto dal gestionale: sono le
     sale per incontrarsi, cioè la categoria "sale" del flusso qui sotto */
  const [products, media, disponibilita] = await Promise.all([
    getBookableProducts(),
    getSectionImages('coworking/prenota'),
    getAvailabilitySection('sale'),
  ])
  /* foto sostituibili dal CMS (Media del sito → Prenota);
     senza slot compilato resta la foto di repo */
  const foto = (slot: string, fallback: string, w: number, h: number) =>
    media[slot]
      ? urlFor(media[slot]).width(w).height(h).fit('crop').auto('format').url()
      : fallback
  const bySlug = new Map(products.map((p) => [p.slug, p.permalink]))
  const shopLinks: Record<string, string> = Object.fromEntries(
    Object.entries(SHOP_SLUGS).map(([id, slug]) => [
      id,
      /* catalogo muto o slug assente: la scheda interna /prenota/<slug>
         c'è comunque, e da lì si arriva al pagamento */
      bySlug.get(slug) ?? localeHref(locale, `/prenota/${slug}`),
    ])
  )
  shopLinks.ufficio = localeHref(locale, '/prenota/ufficio')
  shopLinks['aula-magna'] = localeHref(locale, '/coworking/sale-eventi')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t.prenota.title,
    description: t.prenota.metaDesc,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Creative Hub Bologna',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Via del Tappezziere 4',
        postalCode: '40138',
        addressLocality: 'Bologna',
        addressCountry: 'IT',
      },
      telephone: '+39 051 6313706',
    },
    areaServed: 'Bologna',
  }

  return (
    <SiteChrome locale={locale} path="/coworking/prenota">
      <main className={styles.main}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* ————— barra delle tre pagine della sezione (mockup) ————— */}
        <SectionPagesNav
          locale={locale}
          base="/coworking"
          current="/coworking/prenota"
        />

        <header className={`wrap ${styles.head}`}>
          <Reveal className={styles.back}>
            <ArrowLink href={localeHref(locale, '/coworking')} reverse>
              {t.prenota.back}
            </ArrowLink>
          </Reveal>
          <Reveal as="span" className={`mono ${styles.kicker}`} delay={60}>
            {t.prenota.kicker}
          </Reveal>
          <Reveal as="h1" className={`display-thin ${styles.title}`} delay={120}>
            {t.prenota.title}
          </Reveal>
          <Reveal as="p" className={styles.lede} delay={180}>
            {t.prenota.lede}
          </Reveal>
          <Reveal delay={240}>
            <ul className={styles.facts}>
              {t.prenota.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Reveal>
        </header>

        <section className={`wrap ${styles.sez}`}>
          {/* il flusso legge ?cat=lavoro|sale: Suspense per useSearchParams */}
          <Suspense fallback={null}>
            <BookingFlow
              locale={locale}
              labels={t.prenota.flow}
              privacyHref={localeHref(locale, '/privacy')}
              catImages={{
                lavoro: {
                  src: foto('coworking-lounge', '/img/sections/coworking-lounge.jpg', 1800, 1350),
                  width: 1800,
                  height: 1350,
                  alt: 'La lounge del coworking: sedute e grafiche geometriche alle pareti',
                },
                sale: {
                  src: foto('banano-2', '/img/foto/banano-2.jpg', 1440, 1440),
                  width: 1440,
                  height: 1440,
                  alt: 'Gli spazi comuni: soffitto industriale e grande pianta al centro',
                },
              }}
              shopLinks={shopLinks}
            />
          </Suspense>
        </section>

        <section className={`wrap ${styles.sez}`}>
          <Availability
            labels={t.availability}
            group="sale"
            dates={disponibilita.dates}
            initial={disponibilita.initial}
            locale={locale}
          />
        </section>
      </main>
    </SiteChrome>
  )
}
