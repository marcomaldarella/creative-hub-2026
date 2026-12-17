/**
 * Redirect 301 dai VECCHI DOMINI Creative Hub e dai vecchi URL WordPress
 * sull'apex — dal file del cliente ~/Downloads/redirects-creative-hub.js
 * (dic 2026), con una sola correzione concordata col piano go-live:
 * le pagine transazionali del negozio (prodotto, carrello, pagamento,
 * mio-account, negozio, yith_booking_service, termini di vendita) NON
 * vanno al wizard di prenotazione ma al WordPress vivo su
 * shop.bologna-creativehub.it: ci sono ordini, account e prenotazioni
 * veri che devono continuare a funzionare.
 *
 * SECONDA CORREZIONE (17/12/2026), dopo una segnalazione dal vivo: 62
 * regole — i vecchi URL delle news — portavano dentro /magazine, che
 * allora era spento e conteneva solo articoli di prova. Chi cliccava un
 * vecchio risultato su Google (es. «wow presenta bruno germano»)
 * atterrava su una pagina categoria praticamente vuota, quindi ognuna
 * fu dirottata sulla sezione viva che le somigliava.
 *
 * TERZA CORREZIONE (17/12/2026, stesso giorno): il cliente ha chiesto
 * di riavere online i contenuti che Google aveva indicizzato. I 44
 * articoli sono stati recuperati dall'archivio e rimessi in Sanity con
 * le loro date, quindi 59 di quelle regole non puntano più a una
 * sezione ma all'ARTICOLO vero, uno a uno. È anche la soluzione
 * migliore per Google: un vecchio indirizzo che rimanda allo stesso
 * contenuto di prima gli fa trasferire il posizionamento, mentre un
 * rimando a una pagina diversa glielo fa buttare via.
 *
 * Restano sulla sezione solo indici, feed e archivi per categoria, che
 * un articolo corrispondente non ce l'hanno, e le tre landing page
 * dell'evento inaugurale, che erano pagine Divi a sezioni e non post.
 *
 * Le regole con `has` host scattano solo quando quel dominio è
 * agganciato al progetto Vercel; fino ad allora sono inerti.
 * I catch-all dei vecchi domini stanno in fondo, come nel file del
 * cliente; sull'apex non ci sono catch-all di proposito.
 */

type Rule = {
  source: string
  destination: string
  statusCode: number
  has?: { type: 'host'; value: string }[]
}

export const redirectsVecchiDomini: Rule[] = [
  {
    "source": "/",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/corsi-universitari",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/popular-music-performance-and-songwriting",
    "destination": "https://thecreativehub-bologna.com/academy/popular-music-performance-songwriting",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/urban-music-production",
    "destination": "https://thecreativehub-bologna.com/academy/urban-music-production",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/music-technology",
    "destination": "https://thecreativehub-bologna.com/academy/music-technology",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/film-production",
    "destination": "https://thecreativehub-bologna.com/academy/film-production",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/music-business",
    "destination": "https://thecreativehub-bologna.com/academy/music-business",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/discipline-delle-arti-della-musica-e-dello-spettacolo",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/creative-musicianship-archi",
    "destination": "https://thecreativehub-bologna.com/academy/creative-musicianship",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/creative-musicianship-basso",
    "destination": "https://thecreativehub-bologna.com/academy/creative-musicianship",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/creative-musicianship-batteria-e-percussioni",
    "destination": "https://thecreativehub-bologna.com/academy/creative-musicianship",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/creative-musicianship-chitarra",
    "destination": "https://thecreativehub-bologna.com/academy/creative-musicianship",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/creative-musicianship-fiati",
    "destination": "https://thecreativehub-bologna.com/academy/creative-musicianship",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/creative-musicianship-pianoforte-e-tastiere",
    "destination": "https://thecreativehub-bologna.com/academy/creative-musicianship",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/creative-musicianship-canto",
    "destination": "https://thecreativehub-bologna.com/academy/creative-musicianship",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/musical-direction-planning-and-leadership",
    "destination": "https://thecreativehub-bologna.com/academy/musical-direction-planning-leadership",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/professional-arrangement-and-composition",
    "destination": "https://thecreativehub-bologna.com/academy/professional-arrangement-composition",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/professional-production-and-sound-design",
    "destination": "https://thecreativehub-bologna.com/academy/professional-production-sound-design",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/corsi-brevi-e-lezioni-individuali",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-custom",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/canto",
    "destination": "https://thecreativehub-bologna.com/academy/corso-custom-canto",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/formazione-emilia-romagna",
    "destination": "https://thecreativehub-bologna.com/academy/formazione-finanziata",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/digital-composer-and-producer",
    "destination": "https://thecreativehub-bologna.com/academy/formazione-finanziata/digital-composer-and-producer",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/songwriter-and-vocal-artist",
    "destination": "https://thecreativehub-bologna.com/academy/formazione-finanziata/songwriter-and-vocal-artist",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/produzione-audio-spaziale-e-suoni-immersivi",
    "destination": "https://thecreativehub-bologna.com/academy/formazione-finanziata/produzione-audio-spaziale-e-suoni-immersivi",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/tecnico-modellatore-3d",
    "destination": "https://thecreativehub-bologna.com/academy/formazione-finanziata/tecnico-modellatore-3d",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/multimedia-sound-designer",
    "destination": "https://thecreativehub-bologna.com/academy/formazione-finanziata/multimedia-sound-designer",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/music-data-analyst-and-strategist",
    "destination": "https://thecreativehub-bologna.com/academy/formazione-finanziata/music-data-analyst-and-strategist",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/sistemi-di-suono-immersivo",
    "destination": "https://thecreativehub-bologna.com/academy/formazione-finanziata/sound-design-immersivo",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/open-day",
    "destination": "https://thecreativehub-bologna.com/academy/open-day",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/open-day-custom",
    "destination": "https://thecreativehub-bologna.com/academy/open-day",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/career-service",
    "destination": "https://thecreativehub-bologna.com/academy/stage-placement",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/stage",
    "destination": "https://thecreativehub-bologna.com/academy/stage-placement",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/servizi-agli-studenti",
    "destination": "https://thecreativehub-bologna.com/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/borse-di-studio",
    "destination": "https://thecreativehub-bologna.com/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/erasmus",
    "destination": "https://thecreativehub-bologna.com/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/international",
    "destination": "https://thecreativehub-bologna.com/en/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/testimonianze",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/centro-estivo",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-custom",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/governance",
    "destination": "https://thecreativehub-bologna.com/chi-siamo/governance",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/contatti",
    "destination": "https://thecreativehub-bologna.com/chi-siamo",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-custom",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "custom\\.creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/chitarra",
    "destination": "https://thecreativehub-bologna.com/academy/corso-custom-chitarra",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "custom\\.creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/basso",
    "destination": "https://thecreativehub-bologna.com/academy/corso-custom-basso",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "custom\\.creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/pianoforte-e-tastiere",
    "destination": "https://thecreativehub-bologna.com/academy/corso-custom-pianoforte-tastiere",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "custom\\.creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/batteria",
    "destination": "https://thecreativehub-bologna.com/academy/corso-custom-batteria-percussioni",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "custom\\.creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/production",
    "destination": "https://thecreativehub-bologna.com/academy/corso-custom-produzione-musicale",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "custom\\.creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/",
    "destination": "https://thecreativehub-bologna.com/studios",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creative-hub\\.studio"
      }
    ]
  },
  {
    "source": "/chi-siamo",
    "destination": "https://thecreativehub-bologna.com/studios",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creative-hub\\.studio"
      }
    ]
  },
  {
    "source": "/contatti",
    "destination": "https://thecreativehub-bologna.com/studios",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creative-hub\\.studio"
      }
    ]
  },
  {
    "source": "/",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?music-academy\\.it"
      }
    ]
  },
  {
    "source": "/batteria-per-adulti",
    "destination": "https://thecreativehub-bologna.com/academy/corso-custom-batteria-percussioni",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?music-academy\\.it"
      }
    ]
  },
  {
    "source": "/archi-per-adulti",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-custom",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?music-academy\\.it"
      }
    ]
  },
  {
    "source": "/fiati-per-adulti",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-custom",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?music-academy\\.it"
      }
    ]
  },
  {
    "source": "/courses/:path*",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?music-academy\\.it"
      }
    ]
  },
  {
    "source": "/privacy-policy",
    "destination": "/privacy",
    "statusCode": 301
  },
  {
    "source": "/cookie-policy",
    "destination": "/cookie",
    "statusCode": 301
  },
  {
    "source": "/cookie-policy-ue",
    "destination": "/cookie",
    "statusCode": 301
  },
  {
    "source": "/spazi",
    "destination": "/coworking",
    "statusCode": 301
  },
  {
    "source": "/servizi",
    "destination": "/coworking",
    "statusCode": 301
  },
  {
    "source": "/team",
    "destination": "/chi-siamo",
    "statusCode": 301
  },
  {
    "source": "/formazione",
    "destination": "/academy",
    "statusCode": 301
  },
  {
    "source": "/news",
    "destination": "/magazine",
    "statusCode": 301
  },
  {
    "source": "/prenota",
    "destination": "/coworking/prenota",
    "statusCode": 301
  },
  {
    "source": "/contatti",
    "destination": "/chi-siamo",
    "statusCode": 301
  },
  {
    "source": "/negozio",
    "destination": "https://shop.bologna-creativehub.it/negozio",
    "statusCode": 301
  },
  {
    "source": "/carrello",
    "destination": "https://shop.bologna-creativehub.it/carrello",
    "statusCode": 301
  },
  {
    "source": "/pagamento",
    "destination": "https://shop.bologna-creativehub.it/pagamento",
    "statusCode": 301
  },
  {
    "source": "/mio-account",
    "destination": "https://shop.bologna-creativehub.it/mio-account",
    "statusCode": 301
  },
  {
    "source": "/bandi",
    "destination": "/innovazione/bandi",
    "statusCode": 301
  },
  {
    "source": "/rassegna-stampa",
    "destination": "/chi-siamo",
    "statusCode": 301
  },
  {
    "source": "/termini-e-condizioni-di-vendita",
    "destination": "https://shop.bologna-creativehub.it/termini-e-condizioni-di-vendita",
    "statusCode": 301
  },
  {
    "source": "/servizi-per-aziende-e-startup",
    "destination": "/innovazione/aziende",
    "statusCode": 301
  },
  {
    "source": "/studio-di-registrazione",
    "destination": "/studios/registrazione",
    "statusCode": 301
  },
  {
    "source": "/cte-cobo",
    "destination": "/innovazione/cte-cobo",
    "statusCode": 301
  },
  {
    "source": "/evento-inaugurazione-creative-hub",
    "destination": "/",
    "statusCode": 301
  },
  {
    "source": "/programma-dellevento",
    "destination": "/",
    "statusCode": 301
  },
  {
    "source": "/inaugurazione-studio-di-registrazione",
    "destination": "/studios",
    "statusCode": 301
  },
  {
    "source": "/prodotto/:slug",
    "destination": "https://shop.bologna-creativehub.it/prodotto/:slug",
    "statusCode": 301
  },
  {
    "source": "/categoria-prodotto/coworking",
    "destination": "/coworking",
    "statusCode": 301
  },
  {
    "source": "/categoria-prodotto/coplaying",
    "destination": "/coworking/co-playing",
    "statusCode": 301
  },
  {
    "source": "/yith_booking_service/:slug",
    "destination": "https://shop.bologna-creativehub.it/yith_booking_service/:slug",
    "statusCode": 301
  },
  {
    "source": "/category/news",
    "destination": "/magazine/categoria/eventi-news",
    "statusCode": 301
  },
  {
    "source": "/category/eventi",
    "destination": "/magazine/categoria/eventi-news",
    "statusCode": 301
  },
  {
    "source": "/category/events",
    "destination": "/magazine/categoria/eventi-news",
    "statusCode": 301
  },
  {
    "source": "/category/bandi",
    "destination": "/innovazione/bandi",
    "statusCode": 301
  },
  {
    "source": "/category/corsi",
    "destination": "/academy",
    "statusCode": 301
  },
  {
    "source": "/author/:slug",
    "destination": "/chi-siamo",
    "statusCode": 301
  },
  {
    "source": "/feed",
    "destination": "/magazine",
    "statusCode": 301
  },
  {
    "source": "/incubazione-e-accelerazione-per-industrie-culturali-e-creative",
    "destination": "/innovazione/incubazione-accelerazione",
    "statusCode": 301
  },
  {
    "source": "/createch-venture-club-launch-event",
    "destination": "/innovazione/incubazione-accelerazione",
    "statusCode": 301
  },
  {
    "source": "/createch-venture-club-2-0-call-aperta-fino-al-30-11-26",
    "destination": "/innovazione/incubazione-accelerazione",
    "statusCode": 301
  },
  {
    "source": "/call-4-startup-programma-cobo-accelerator",
    "destination": "/innovazione/cte-cobo",
    "statusCode": 301
  },
  {
    "source": "/chb-entra-nelle-casa-delle-tecnologie-emergenti",
    "destination": "/magazine/chb-entra-nelle-casa-delle-tecnologie-emergenti",
    "statusCode": 301
  },
  {
    "source": "/via-al-progetto-digital-corner-grazie-al-finanziamento-del-mise",
    "destination": "/magazine/via-al-progetto-digital-corner-grazie-al-finanziamento-del-mise",
    "statusCode": 301
  },
  {
    "source": "/cherry-un-bando-tira-laltro-e-arsoluta",
    "destination": "/magazine/cherry-un-bando-tira-laltro-e-arsoluta",
    "statusCode": 301
  },
  {
    "source": "/inaugurazione-nuovo-creative-hub-recording-studio",
    "destination": "/studios",
    "statusCode": 301
  },
  {
    "source": "/modellazione-3d-e-realta-virtuale",
    "destination": "/magazine/modellazione-3d-e-realta-virtuale",
    "statusCode": 301
  },
  {
    "source": "/la-promozione-live-e-discografica",
    "destination": "/magazine/la-promozione-live-e-discografica",
    "statusCode": 301
  },
  {
    "source": "/comunicare-sul-web-con-gli-strumenti-del-digital-marketing",
    "destination": "/magazine/comunicare-sul-web-con-gli-strumenti-del-digital-marketing",
    "statusCode": 301
  },
  {
    "source": "/corso-linkedin-e-personal-branding",
    "destination": "/magazine/corso-linkedin-e-personal-branding",
    "statusCode": 301
  },
  {
    "source": "/one-day-more-un-giorno-in-piu",
    "destination": "/magazine/one-day-more-un-giorno-in-piu",
    "statusCode": 301
  },
  {
    "source": "/battiti-creativi-2022-23",
    "destination": "/magazine/battiti-creativi-2022-23",
    "statusCode": 301
  },
  {
    "source": "/grande-evento-inaugurale-chb",
    "destination": "/magazine/grande-evento-inaugurale-chb",
    "statusCode": 301
  },
  {
    "source": "/creative-industries-b2b-meeting-28-ottobre",
    "destination": "/magazine/creative-industries-b2b-meeting-28-ottobre",
    "statusCode": 301
  },
  {
    "source": "/investor-day-dellarete-in-er",
    "destination": "/magazine/investor-day-dellarete-in-er",
    "statusCode": 301
  },
  {
    "source": "/creative-industries-b2b-meeting-13-gennaio",
    "destination": "/magazine/creative-industries-b2b-meeting-13-gennaio",
    "statusCode": 301
  },
  {
    "source": "/creative-industries-b2b-meeting-17-marzo",
    "destination": "/magazine/creative-industries-b2b-meeting-17-marzo",
    "statusCode": 301
  },
  {
    "source": "/creative-hub-bologna-partecipa-al-primo-creators-day",
    "destination": "/magazine/creative-hub-bologna-partecipa-al-primo-creators-day",
    "statusCode": 301
  },
  {
    "source": "/wow-presenta-andrea-campi",
    "destination": "/magazine/wow-presenta-andrea-campi",
    "statusCode": 301
  },
  {
    "source": "/wow-presenta-federico-pepe",
    "destination": "/magazine/wow-presenta-federico-pepe",
    "statusCode": 301
  },
  {
    "source": "/wow-presenta-bruno-germano",
    "destination": "/magazine/wow-presenta-bruno-germano",
    "statusCode": 301
  },
  {
    "source": "/bologna-tech-week-talk-sviluppo-tecnologico-e-nuovi-modelli-di-business-nelle-icc",
    "destination": "/magazine/bologna-tech-week-talk-sviluppo-tecnologico-e-nuovi-modelli-di-business-nelle-icc",
    "statusCode": 301
  },
  {
    "source": "/techstyle-hub-digitalizzazione-di-ambienti-per-un-metaverso-a-misura-di-fashion-show-e-spettacolo-dal-vivo",
    "destination": "/magazine/techstyle-hub-digitalizzazione-di-ambienti-per-un-metaverso-a-misura-di-fashion-show-e-spettacolo-dal-vivo",
    "statusCode": 301
  },
  {
    "source": "/metaverso-per-le-imprese-culturali-e-creative",
    "destination": "/magazine/metaverso-per-le-imprese-culturali-e-creative",
    "statusCode": 301
  },
  {
    "source": "/soundcheck-incontri-b2b-prossima-data-30-ottobre-2024",
    "destination": "/magazine/soundcheck-incontri-b2b-prossima-data-30-ottobre-2024",
    "statusCode": 301
  },
  {
    "source": "/soundcheck-incontri-b2b-per-le-creative-industries-4-dicembre-2024",
    "destination": "/magazine/soundcheck-incontri-b2b-per-le-creative-industries-4-dicembre-2024",
    "statusCode": 301
  },
  {
    "source": "/ecommerce-ideas-a-cura-di-maria-luisa-durso-9-dicembre-2024",
    "destination": "/magazine/ecommerce-ideas-a-cura-di-maria-luisa-durso-9-dicembre-2024",
    "statusCode": 301
  },
  {
    "source": "/fantamusica-presentazione-a-cura-di-bubble-11-dicembre-2024",
    "destination": "/magazine/fantamusica-presentazione-a-cura-di-bubble-11-dicembre-2024",
    "statusCode": 301
  },
  {
    "source": "/mntf-music-and-new-technologies-forum",
    "destination": "/magazine/mntf-music-and-new-technologies-forum",
    "statusCode": 301
  },
  {
    "source": "/game-in-bo",
    "destination": "/magazine/game-in-bo",
    "statusCode": 301
  },
  {
    "source": "/evento-tailoring-the-future-arte-e-tecnologia-per-lindustria-del-fashion",
    "destination": "/magazine/evento-tailoring-the-future-arte-e-tecnologia-per-lindustria-del-fashion",
    "statusCode": 301
  },
  {
    "source": "/evento-we-make-the-future-per-linnovazione-digitale-e-tecnologica",
    "destination": "/magazine/evento-we-make-the-future-per-linnovazione-digitale-e-tecnologica",
    "statusCode": 301
  },
  {
    "source": "/evento-r2b",
    "destination": "/magazine/evento-r2b",
    "statusCode": 301
  },
  {
    "source": "/evento-h2-now",
    "destination": "/magazine/evento-h2-now",
    "statusCode": 301
  },
  {
    "source": "/evento-tecnologie-critiche-e-space-economy",
    "destination": "/magazine/evento-tecnologie-critiche-e-space-economy",
    "statusCode": 301
  },
  {
    "source": "/evento-terre-rare-sono-davvero-cosi-rare",
    "destination": "/magazine/evento-terre-rare-sono-davvero-cosi-rare",
    "statusCode": 301
  },
  {
    "source": "/evento-dalla-realta-virtuale-allai-nuove-opportunita-per-la-trasformazione-digitale-con-er2digit",
    "destination": "/magazine/evento-dalla-realta-virtuale-allai-nuove-opportunita-per-la-trasformazione-digitale-con-er2digit",
    "statusCode": 301
  },
  {
    "source": "/evento-pitch-day-idee-in-scena-nuove-opportunita",
    "destination": "/magazine/evento-pitch-day-idee-in-scena-nuove-opportunita",
    "statusCode": 301
  },
  {
    "source": "/pact-for-skills",
    "destination": "/magazine/pact-for-skills",
    "statusCode": 301
  },
  {
    "source": "/evento-la-citta-del-domani-tecnologie-e-strategie-per-una-mobilita-che-cambia",
    "destination": "/magazine/evento-la-citta-del-domani-tecnologie-e-strategie-per-una-mobilita-che-cambia",
    "statusCode": 301
  },
  {
    "source": "/wow-alessandro-ceccarelli-al-creative-hub-bologna",
    "destination": "/magazine/wow-alessandro-ceccarelli-al-creative-hub-bologna",
    "statusCode": 301
  },
  {
    "source": "/creative-hub-bologna-in-sanremo-talk-about-the-sync",
    "destination": "/magazine/creative-hub-bologna-in-sanremo-talk-about-the-sync",
    "statusCode": 301
  },
  {
    "source": "/santoianni-in-tour-al-creative-hub-di-bologna",
    "destination": "/magazine/santoianni-in-tour-al-creative-hub-di-bologna",
    "statusCode": 301
  },
  {
    "source": "/innovazione-culturale-icc-e-nuovi-approcci-digitali",
    "destination": "/magazine/innovazione-culturale-icc-e-nuovi-approcci-digitali",
    "statusCode": 301
  },
  {
    "source": "/en/home-eng",
    "destination": "/en",
    "statusCode": 301
  },
  {
    "source": "/en/about-us",
    "destination": "/en/chi-siamo",
    "statusCode": 301
  },
  {
    "source": "/en/contact-eng",
    "destination": "/en/chi-siamo",
    "statusCode": 301
  },
  {
    "source": "/en/news-eng",
    "destination": "/en/magazine",
    "statusCode": 301
  },
  {
    "source": "/en/book-now-eng",
    "destination": "/en/coworking/prenota",
    "statusCode": 301
  },
  {
    "source": "/en/services",
    "destination": "/en/coworking",
    "statusCode": 301
  },
  {
    "source": "/en/team-eng",
    "destination": "/en/chi-siamo",
    "statusCode": 301
  },
  {
    "source": "/en/spaces-eng",
    "destination": "/en/coworking",
    "statusCode": 301
  },
  {
    "source": "/en/calls",
    "destination": "/en/innovazione/bandi",
    "statusCode": 301
  },
  {
    "source": "/en/press-review",
    "destination": "/en/chi-siamo",
    "statusCode": 301
  },
  {
    "source": "/en/services-for-companies-and-startups",
    "destination": "/en/innovazione/aziende",
    "statusCode": 301
  },
  {
    "source": "/en/via-al-progetto-digital-corner-grazie-al-finanziamento-del-mise-2",
    "destination": "/en/magazine/via-al-progetto-digital-corner-grazie-al-finanziamento-del-mise",
    "statusCode": 301
  },
  {
    "source": "/en/comunicare-sul-web-con-gli-strumenti-del-digital-marketing-2",
    "destination": "/en/magazine/comunicare-sul-web-con-gli-strumenti-del-digital-marketing",
    "statusCode": 301
  },
  {
    "source": "/en/la-promozione-live-e-discografica-2",
    "destination": "/en/magazine/la-promozione-live-e-discografica",
    "statusCode": 301
  },
  {
    "source": "/en/modellazione-3d-e-realta-virtuale-2",
    "destination": "/en/magazine/modellazione-3d-e-realta-virtuale",
    "statusCode": 301
  },
  {
    "source": "/en/one-day-more-un-giorno-in-piu-2",
    "destination": "/en/magazine/one-day-more-un-giorno-in-piu",
    "statusCode": 301
  },
  {
    "source": "/en/metropolitan-sound-experiences",
    "destination": "/en/magazine/metropolitan-sound-experiences",
    "statusCode": 301
  },
  {
    "source": "/en/musica-e-libraries-per-immagini",
    "destination": "/en/magazine/musica-e-libraries-per-immagini",
    "statusCode": 301
  },
  {
    "source": "/en/creative-industries-b2b-meeting",
    "destination": "/en/magazine/creative-industries-b2b-meeting",
    "statusCode": 301
  },
  {
    "source": "/en/grande-evento-inaugurale-chb-2",
    "destination": "/en/magazine/grande-evento-inaugurale-chb",
    "statusCode": 301
  },
  {
    "source": "/en/battiti-creativi-2022-23-2",
    "destination": "/en/magazine/battiti-creativi-2022-23",
    "statusCode": 301
  },
  {
    "source": "/en/creative-industries-b2b-meeting-28-ottobre-2",
    "destination": "/en/magazine/creative-industries-b2b-meeting-28-ottobre",
    "statusCode": 301
  },
  {
    "source": "/en/investor-day-della-rete-in-er",
    "destination": "/en/magazine/investor-day-dellarete-in-er",
    "statusCode": 301
  },
  {
    "source": "/en/creative-industries-b2b-meeting-13-gennaio-2",
    "destination": "/en/magazine/creative-industries-b2b-meeting-13-gennaio",
    "statusCode": 301
  },
  {
    "source": "/en/chb-entra-nelle-casa-delle-tecnologie-emergenti-2",
    "destination": "/en/magazine/chb-entra-nelle-casa-delle-tecnologie-emergenti",
    "statusCode": 301
  },
  {
    "source": "/en/cherry-un-bando-tira-laltro-e-arsoluta-2",
    "destination": "/en/magazine/cherry-un-bando-tira-laltro-e-arsoluta",
    "statusCode": 301
  },
  {
    "source": "/en/creative-industries-b2b-meeting-17-marzo-2",
    "destination": "/en/magazine/creative-industries-b2b-meeting-17-marzo",
    "statusCode": 301
  },
  {
    "source": "/en/corso-linkedin-e-personal-branding-2",
    "destination": "/en/magazine/corso-linkedin-e-personal-branding",
    "statusCode": 301
  },
  {
    "source": "/en/creative-hub-bologna-partecipa-al-primo-creators-day-2",
    "destination": "/en/magazine/creative-hub-bologna-partecipa-al-primo-creators-day",
    "statusCode": 301
  },
  {
    "source": "/en/prodotto/:slug",
    "destination": "https://shop.bologna-creativehub.it/prodotto/:slug",
    "statusCode": 301
  },
  {
    "source": "/en/category/events",
    "destination": "/en/magazine/categoria/eventi-news",
    "statusCode": 301
  },
  {
    "source": "/",
    "destination": "https://thecreativehub-bologna.com/en/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/about-us",
    "destination": "https://thecreativehub-bologna.com/en/chi-siamo",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/welcome",
    "destination": "https://thecreativehub-bologna.com/en/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/why-choose-us",
    "destination": "https://thecreativehub-bologna.com/en/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/courses",
    "destination": "https://thecreativehub-bologna.com/en/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/undergraduate",
    "destination": "https://thecreativehub-bologna.com/en/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/postgraduate",
    "destination": "https://thecreativehub-bologna.com/en/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/diploma",
    "destination": "https://thecreativehub-bologna.com/en/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/international-qualifications",
    "destination": "https://thecreativehub-bologna.com/en/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/faculty",
    "destination": "https://thecreativehub-bologna.com/en/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/facilities",
    "destination": "https://thecreativehub-bologna.com/en/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/visiting-artists",
    "destination": "https://thecreativehub-bologna.com/en/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/team",
    "destination": "https://thecreativehub-bologna.com/en/chi-siamo",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/contact",
    "destination": "https://thecreativehub-bologna.com/en/chi-siamo",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/alumni-success-stories",
    "destination": "https://thecreativehub-bologna.com/en/academy/stage-placement",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/artist-development-center",
    "destination": "https://thecreativehub-bologna.com/en/academy/stage-placement",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/student-services",
    "destination": "https://thecreativehub-bologna.com/en/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/scolarship",
    "destination": "https://thecreativehub-bologna.com/en/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/erasmus",
    "destination": "https://thecreativehub-bologna.com/en/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/living-in-bologna-housing-and-visa",
    "destination": "https://thecreativehub-bologna.com/en/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/privacy-policy",
    "destination": "https://thecreativehub-bologna.com/en/privacy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/cookie-policy",
    "destination": "https://thecreativehub-bologna.com/en/cookie",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/home-ita",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/benvenuti-nellaccademia",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/perche-sceglierci",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/chi-siamo",
    "destination": "https://thecreativehub-bologna.com/chi-siamo",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/il-team",
    "destination": "https://thecreativehub-bologna.com/chi-siamo",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/contatti",
    "destination": "https://thecreativehub-bologna.com/chi-siamo",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/corsi",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/percorsi-universitari",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/post-laurea",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/diplomi",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/qualifiche-internazionali",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-universitari",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/facolta",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/la-struttura",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/artisti-ospiti",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/storie-di-successo",
    "destination": "https://thecreativehub-bologna.com/academy/stage-placement",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/centro-sviluppo-artisti",
    "destination": "https://thecreativehub-bologna.com/academy/stage-placement",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/servizi-per-studenti",
    "destination": "https://thecreativehub-bologna.com/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/borse-di-studio",
    "destination": "https://thecreativehub-bologna.com/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/esperienza-erasmus",
    "destination": "https://thecreativehub-bologna.com/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/it/vivere-a-bologna",
    "destination": "https://thecreativehub-bologna.com/academy/servizi-studenti",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?ma2000\\.it"
      }
    ]
  },
  {
    "source": "/:path*",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/:path*",
    "destination": "https://thecreativehub-bologna.com/academy/corsi-custom",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "custom\\.creativehub\\.academy"
      }
    ]
  },
  {
    "source": "/:path*",
    "destination": "https://thecreativehub-bologna.com/studios",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creative-hub\\.studio"
      }
    ]
  },
  {
    "source": "/:path*",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?music-academy\\.it"
      }
    ]
  },
  {
    "source": "/:path*",
    "destination": "https://thecreativehub-bologna.com/en/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?creativehub\\.my\\.id"
      }
    ]
  },
  {
    "source": "/:path*",
    "destination": "https://thecreativehub-bologna.com/academy",
    "statusCode": 301,
    "has": [
      {
        "type": "host" as const,
        "value": "(www\\.)?ma2000\\.it"
      }
    ]
  }
]
