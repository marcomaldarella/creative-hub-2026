import type { Metadata } from 'next'
import type { Locale } from '@/lib/i18n/config'
import styles from './LegalPage.module.css'

type Kind = 'privacy' | 'cookie' | 'trasparenza'

type Section = { h: string; p: string[] }
type Doc = { title: string; updated: string; sections: Section[] }

/* Testi base conformi alla struttura standard GDPR/trasparenza. I dati
   societari (23/12) sono quelli del footer, dove le società sono DUE e
   distinte: CREATIBO Srl per il coworking, MPDA Aps per l'accademico.
   Resta [da integrare] solo il dettaglio degli importi pubblici, che
   dipende dai bilanci depositati. */
const DOCS: Record<Kind, Record<Locale, Doc>> = {
  privacy: {
    it: {
      title: 'Privacy policy',
      updated: 'ultimo aggiornamento: dicembre 2026',
      sections: [
        {
          h: 'Titolare del trattamento',
          p: [
            'Creative Hub Bologna — via del Tappezziere 4, 40138 Bologna. Email: hello@bologna-creativehub.it · Tel: +39 051 6313706.',
            'Le società che operano nell’hub sono due e ciascuna è titolare del trattamento per i propri servizi. Lo spazio di coworking è gestito da CREATIBO Srl Società unipersonale — P. IVA / C.F. 04062541208, PEC creatibo@pec.it. L’attività accademica e istituzionale è gestita da MPDA Aps, Ente di Formazione Accreditato Regione Emilia-Romagna (DGR 1931, Codice Organismo 11128) — C.F. 91333740370, P. IVA 03154561207, PEC mpda@pec.it.',
          ],
        },
        {
          h: 'Dati trattati e finalità',
          p: [
            'Trattiamo i dati che ci fornisci volontariamente (richieste via email o telefono, iscrizioni a corsi ed eventi, prenotazioni degli spazi) per rispondere alle richieste, erogare i servizi e adempiere agli obblighi di legge e contabili.',
            'I dati di navigazione (indirizzi IP, log tecnici) sono trattati per il funzionamento e la sicurezza del sito, sulla base del legittimo interesse del titolare.',
          ],
        },
        {
          h: 'Base giuridica e conservazione',
          p: [
            "Le basi giuridiche sono l'esecuzione di misure contrattuali o precontrattuali, gli obblighi di legge e, dove richiesto, il consenso. I dati sono conservati per il tempo necessario alle finalità indicate e nei termini previsti dalla normativa fiscale e civilistica.",
          ],
        },
        {
          h: 'Diritti degli interessati',
          p: [
            'Puoi esercitare in ogni momento i diritti previsti dagli artt. 15-22 del GDPR (accesso, rettifica, cancellazione, limitazione, portabilità, opposizione) scrivendo a hello@bologna-creativehub.it. Hai inoltre diritto di reclamo al Garante per la protezione dei dati personali.',
          ],
        },
        {
          h: 'Destinatari',
          p: [
            'I dati possono essere trattati da fornitori tecnici che agiscono come responsabili del trattamento (hosting, piattaforma e-commerce per prenotazioni e acquisti, gestionale della segreteria didattica, servizi email). Non vendiamo dati a terzi.',
            'Se acconsenti ai cookie di misurazione, i dati di navigazione raccolti dal pixel di Meta sono trattati anche da Meta Platforms Ireland Limited come titolare autonomo: dettagli, finalità e revoca nella cookie policy.',
          ],
        },
      ],
    },
    en: {
      title: 'Privacy policy',
      updated: 'last updated: December 2026',
      sections: [
        {
          h: 'Data controller',
          p: [
            'Creative Hub Bologna — via del Tappezziere 4, 40138 Bologna, Italy. Email: hello@bologna-creativehub.it · Phone: +39 051 6313706.',
            'Two companies operate within the hub, each acting as data controller for its own services. The coworking space is run by CREATIBO Srl Società unipersonale — VAT / tax code 04062541208, certified email creatibo@pec.it. Academic and institutional activities are run by MPDA Aps, training body accredited by the Emilia-Romagna Region (DGR 1931, body code 11128) — tax code 91333740370, VAT 03154561207, certified email mpda@pec.it.',
          ],
        },
        {
          h: 'Data we process and purposes',
          p: [
            'We process the data you provide voluntarily (email or phone enquiries, course and event registrations, space bookings) to answer requests, deliver services and comply with legal and accounting obligations.',
            'Browsing data (IP addresses, technical logs) is processed for the operation and security of the site, based on the legitimate interest of the controller.',
          ],
        },
        {
          h: 'Legal basis and retention',
          p: [
            'Legal bases are the performance of contractual or pre-contractual measures, legal obligations and, where required, consent. Data is kept for the time necessary for the stated purposes and within the terms required by tax and civil law.',
          ],
        },
        {
          h: 'Your rights',
          p: [
            'You can exercise the rights under articles 15-22 GDPR (access, rectification, erasure, restriction, portability, objection) at any time by writing to hello@bologna-creativehub.it. You also have the right to lodge a complaint with the Italian supervisory authority (Garante).',
          ],
        },
        {
          h: 'Recipients',
          p: [
            'Data may be processed by technical providers acting as processors (hosting, e-commerce platform for bookings and purchases, the academic office management system, email services). We do not sell data to third parties.',
            'If you consent to measurement cookies, the browsing data collected by the Meta pixel is also processed by Meta Platforms Ireland Limited as an independent controller: details, purposes and withdrawal are in the cookie policy.',
          ],
        },
      ],
    },
  },
  cookie: {
    it: {
      title: 'Cookie policy',
      updated: 'ultimo aggiornamento: dicembre 2026',
      sections: [
        {
          h: 'Cosa sono i cookie',
          p: [
            'I cookie sono piccoli file di testo che i siti salvano sul tuo dispositivo. Questo sito usa cookie tecnici, necessari al funzionamento, e — soltanto se li accetti — i cookie di misurazione e profilazione del pixel di Meta. Finché non accetti, il pixel non viene nemmeno caricato: nessuna richiesta parte verso Meta.',
          ],
        },
        {
          h: 'Cookie tecnici',
          p: [
            'Preferenza tema (localStorage "theme"): ricorda la scelta light/dark. Chiusura avvisi (sessionStorage "topbar"): ricorda la chiusura della barra annunci per la sessione. Scelta sui cookie (localStorage "cookie-ok"): ricorda se hai accettato o rifiutato, così non ti richiediamo il consenso a ogni pagina. Nessuno di questi identifica la persona né viene condiviso con terzi.',
            'Questi strumenti sono necessari al funzionamento del sito e non richiedono consenso.',
          ],
        },
        {
          h: 'Cookie di misurazione e profilazione (Meta pixel)',
          p: [
            'Con il tuo consenso installiamo il pixel di Meta (Facebook e Instagram), che ci serve a capire quali annunci portano davvero a una richiesta di informazioni o a un\'iscrizione, e a mostrare gli annunci a chi ha già visitato il sito o pagine di corso. Sono trattamenti di profilazione: senza consenso non vengono attivati.',
            'Cookie installati: "_fbp" (durata 3 mesi, identifica il browser per attribuire le conversioni) e "_fbc" (durata 3 mesi, scritto solo se arrivi da un annuncio, conserva l\'identificativo del clic). Sono cookie di prima parte, scritti sul dominio di questo sito ma letti dallo script di Meta.',
            'Insieme all\'evento vengono inviati a Meta l\'indirizzo della pagina, il tipo di azione compiuta (visita, apertura di un form, invio di una richiesta) e, sulle schede corso, il corso a cui si riferisce. Non inviamo nome, email o telefono.',
            'Terza parte: Meta Platforms Ireland Limited, 4 Grand Canal Square, Dublino, che agisce come titolare autonomo per le proprie finalità pubblicitarie. Base giuridica: il tuo consenso (art. 6.1.a GDPR), revocabile in ogni momento. Il trasferimento di dati verso gli Stati Uniti avviene sulla base della decisione di adeguatezza UE-USA.',
          ],
        },
        {
          h: 'Servizi esterni collegati',
          p: [
            "I link verso lo shop (WooCommerce), Bandcamp, Instagram, Facebook, LinkedIn e YouTube portano a siti di terzi con proprie informative: ti invitiamo a consultarle. L'apertura di quei siti può comportare l'installazione di cookie da parte loro.",
          ],
        },
        {
          h: 'Come cambiare la tua scelta',
          p: [
            'Qui sotto trovi la scelta che hai fatto e puoi cambiarla con un clic: revocando il consenso cancelliamo subito i cookie di Meta già presenti e il pixel non viene più caricato.',
            'In alternativa puoi eliminare i dati salvati dalle impostazioni del browser (cancellazione dati di navigazione del sito).',
          ],
        },
      ],
    },
    en: {
      title: 'Cookie policy',
      updated: 'last updated: December 2026',
      sections: [
        {
          h: 'What cookies are',
          p: [
            'Cookies are small text files that websites store on your device. This site uses technical cookies, necessary for it to work, and — only if you accept them — the measurement and profiling cookies of the Meta pixel. Until you accept, the pixel is not even loaded: no request is sent to Meta.',
          ],
        },
        {
          h: 'Technical cookies',
          p: [
            'Theme preference (localStorage "theme"): remembers your light/dark choice. Notice dismissal (sessionStorage "topbar"): remembers that you closed the announcement bar for the session. Cookie choice (localStorage "cookie-ok"): remembers whether you accepted or refused, so we don\'t ask again on every page. None of these identifies you or is shared with third parties.',
            'These are necessary for the site to work and require no consent.',
          ],
        },
        {
          h: 'Measurement and profiling cookies (Meta pixel)',
          p: [
            'With your consent we install the Meta pixel (Facebook and Instagram), which we use to understand which ads actually lead to an enquiry or an enrolment, and to show ads to people who already visited the site or a course page. This is profiling: without consent it is not activated.',
            'Cookies set: "_fbp" (3 months, identifies the browser to attribute conversions) and "_fbc" (3 months, written only if you arrive from an ad, stores the click identifier). They are first-party cookies, written on this site\'s domain but read by Meta\'s script.',
            'Along with the event, Meta receives the page address, the type of action taken (visit, opening a form, sending a request) and, on course pages, which course it refers to. We do not send name, email or phone number.',
            'Third party: Meta Platforms Ireland Limited, 4 Grand Canal Square, Dublin, acting as an independent controller for its own advertising purposes. Legal basis: your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time. Transfers to the United States rely on the EU-US adequacy decision.',
          ],
        },
        {
          h: 'Linked external services',
          p: [
            'Links to the shop (WooCommerce), Bandcamp, Instagram, Facebook, LinkedIn and YouTube lead to third-party sites with their own policies: please review them. Opening those sites may result in cookies being set by them.',
          ],
        },
        {
          h: 'How to change your choice',
          p: [
            'Below you can see the choice you made and change it with one click: withdrawing consent deletes the Meta cookies already set and stops the pixel from loading.',
            'You can also delete stored data from your browser settings (clear site data).',
          ],
        },
      ],
    },
  },
  trasparenza: {
    it: {
      title: 'Trasparenza',
      updated: 'ultimo aggiornamento: luglio 2026',
      sections: [
        {
          h: 'Finanziamenti pubblici',
          p: [
            'Il progetto Creative Hub è cofinanziato dalla Regione Emilia-Romagna nell’ambito del Programma Regionale Attività Produttive (DGR n. 1357/2020 e DGR n. 1726/2020), come Centro Polifunzionale della filiera Cultura e Creatività in Emilia-Romagna.',
          ],
        },
        {
          h: 'Partner istituzionali',
          p: [
            'Regione Emilia-Romagna, Comune di Bologna, Università di Bologna (CRICC), CNR Tecnopolo Bologna, CREATE (cluster regionale).',
          ],
        },
        {
          h: 'Obblighi di pubblicazione',
          p: [
            'Ai sensi della L. 124/2017 (obblighi di trasparenza sulle erogazioni pubbliche), gli importi ricevuti sono pubblicati nella Nota integrativa del bilancio depositato e/o sul Registro Nazionale degli Aiuti di Stato. [da integrare: dettaglio importi ed esercizi]',
          ],
        },
      ],
    },
    en: {
      title: 'Transparency',
      updated: 'last updated: July 2026',
      sections: [
        {
          h: 'Public funding',
          p: [
            'The Creative Hub project is co-financed by the Emilia-Romagna Region under the Regional Programme for Productive Activities (DGR no. 1357/2020 and DGR no. 1726/2020), as a multifunctional centre for the culture and creativity sector in Emilia-Romagna.',
          ],
        },
        {
          h: 'Institutional partners',
          p: [
            'Emilia-Romagna Region, Municipality of Bologna, University of Bologna (CRICC), CNR Tecnopolo Bologna, CREATE (regional cluster).',
          ],
        },
        {
          h: 'Publication obligations',
          p: [
            'Pursuant to Italian Law 124/2017 (transparency obligations on public grants), the amounts received are published in the notes to the filed financial statements and/or in the National State Aid Register. [to be completed: amounts and financial years]',
          ],
        },
      ],
    },
  },
}

export function legalMeta(locale: string, kind: Kind): Metadata {
  const doc = DOCS[kind][(locale === 'en' ? 'en' : 'it') as Locale]
  return { title: doc.title.toLowerCase(), robots: { index: true } }
}

export function LegalPage({
  locale,
  kind,
  children,
}: {
  locale: Locale
  kind: Kind
  /** coda del documento: sulla cookie policy è il pannello della scelta */
  children?: React.ReactNode
}) {
  const doc = DOCS[kind][locale]
  return (
    <main className={`wrap ${styles.main}`}>
      <span className={`mono ${styles.updated}`}>{doc.updated}</span>
      <h1 className={`display-thin ${styles.title}`}>{doc.title}</h1>
      {doc.sections.map((s) => (
        <section key={s.h} className={styles.sez}>
          <h2 className={styles.h}>{s.h}</h2>
          {s.p.map((par, i) => (
            <p key={i} className={styles.p}>
              {par}
            </p>
          ))}
        </section>
      ))}
      {children}
    </main>
  )
}
