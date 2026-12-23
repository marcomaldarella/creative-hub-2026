import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Archivo, Zalando_Sans } from 'next/font/google'
import localFont from 'next/font/local'
import { locales, isLocale, localeHref } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { PageTransition } from '@/components/sections/PageTransition'
import { CookieBar } from '@/components/ui/CookieBar'
import { MetaPixel } from '@/components/ui/MetaPixel'
import '@/app/globals.css'

const display = Archivo({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['wdth'],
  variable: '--font-display',
  display: 'swap',
})

/* Zalando Sans è IL font del sito (28/10): corpo, nav e display-thin
   passano tutti da --font-body — via Geist, via Helvetica */
const body = Zalando_Sans({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-body',
  display: 'swap',
})

// FreeFat — il display ultra-fat dei titoli giganti (dal design di riferimento)
const fat = localFont({
  src: '../../fonts/FreeFat-Regular.woff',
  variable: '--font-fat',
  display: 'swap',
})

// Zalando Sans (Google Fonts, 28/10) — display svizzero al posto di
// Helvetica Neue: licenza libera, niente più nodo Monotype al go-live
const swiss = Zalando_Sans({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-swiss',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://thecreativehub-bologna.com'),
  title: {
    default: 'creativehub — bologna',
    template: '%s — creativehub',
  },
  description:
    "International college of music, sound, multimedia & visual. L'infrastruttura che trasforma suono, immagine e codice in professione. Bologna, dal 1999.",
  openGraph: {
    type: 'website',
    siteName: 'creativehub — bologna',
    /* ?v= : gli scraper social tengono in cache l'immagine per URL —
       al cambio di artwork basta alzare la versione */
    images: [{ url: '/og.png?v=2', width: 1200, height: 630 }],
    locale: 'it_IT',
    alternateLocale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og.png?v=2'],
  },
  /* NIENTE alternates qui: canonical e hreflang sono per-pagina
     (lib/seo.ts pageAlternates) — un canonical globale '/' canonicalizzava
     tutto il sito alla home */
}

/* La barra del browser (Safari iOS in testa) si tinge di theme-color.
   Lo schema è fisso (niente più switch): in cima alla pagina ci sono
   sempre nav e hero neri, quindi la barra è nera. */
export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'light',
}

// JSON-LD Organization (dati reali del sito live)
const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Creative Hub Bologna',
  url: 'https://thecreativehub-bologna.com',
  email: 'hello@bologna-creativehub.it',
  telephone: '+39 051 6313706',
  foundingDate: '1999',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'via del Tappezziere 4',
    postalCode: '40138',
    addressLocality: 'Bologna',
    addressCountry: 'IT',
  },
  /* tutti i profili dei tre spazi: a Google serve l'elenco completo per
     legare i canali all'organizzazione (gli stessi link del footer, che
     però vengono da Sanity) */
  sameAs: [
    'https://www.instagram.com/creative.hub.bologna/',
    'https://www.facebook.com/Bolognacreativehub',
    'https://www.linkedin.com/company/bologna-creativehub/',
    'https://www.youtube.com/channel/UC7m00ZO8tAk5VV1GTP1alrA',
    'https://www.instagram.com/creative.hub.academy/',
    'https://www.facebook.com/creative.hub.academy.bologna',
    'https://www.linkedin.com/company/creative-hub-academy-bologna/',
    'https://www.youtube.com/@creative.hub.academy',
    'https://www.instagram.com/creativehubsslrecordingstudio/',
    'https://www.facebook.com/CreativeHubSSLRecordingStudio',
  ],
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)

  return (
    <html lang={locale}>
      <body
        className={`${display.variable} ${body.variable} ${fat.variable} ${swiss.variable}`}
      >
        {/* La splash dell'orb (script data-boot + HeroBoot/GSAP) è stata
            dismessa col nuovo hero swiper approvato 2026-09-17: l'orb
            vive ora su /innovazione, senza preloader. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
        {/* transizione di pagina: tendine dei tre colori brand + nera
            col logotipo (vedi PageTransition) */}
        <PageTransition>{children}</PageTransition>
        {/* pixel Meta dei due dataset (Academy / Creative Hub): si carica
            solo dopo l'ok della barra qui sotto, e rimanda il PageView a
            ogni navigazione client */}
        <MetaPixel />
        {/* barra cookie alla vercel: compare finché manca la scelta in
            localStorage, poi si smonta (regola iOS sui fixed) */}
        <CookieBar
          labels={t.cookieBar}
          privacyHref={localeHref(locale, '/privacy')}
          cookieHref={localeHref(locale, '/cookie')}
        />
      </body>
    </html>
  )
}
