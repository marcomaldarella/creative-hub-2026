import Link from 'next/link';
import { Fragment } from 'react';
import { FooterLogo, type FooterLogoArea } from './FooterLogo';
import styles from './Footer.module.css';

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterGroup = {
  title?: string;
  links: FooterLink[];
};

/** un blocco della colonna social: uno spazio dell'hub e i suoi profili */
export type FooterSocialGroup = {
  /** didascalia dello spazio (academy, studio, hub e coworking…) */
  label?: string;
  links: FooterLink[];
};

export type FooterLogoItem = {
  src: string;
  alt: string;
  /** altezza in px, calibrata perché i marchi pesino uguale */
  h: number;
  /** larghezza/altezza del file: serve alla mask (lo span non ha misura
      intrinseca) */
  ratio: number;
};

export type FooterProps = {
  /** intestazione della colonna social */
  socialTitle?: string;
  /** contatti sotto il wordmark: indirizzo su una riga (apre la mappa),
      telefono e mail affiancati sotto, entrambi cliccabili */
  contact?: { address?: string; phone?: string; email?: string };
  /** se c'è, l'indirizzo apre la mappa */
  mapHref?: string;
  /** colonne di link */
  groups?: FooterGroup[];
  /** colonna social divisa per spazio dell'hub (external: true per _blank) */
  socialGroups?: FooterSocialGroup[];
  /** fallback: lista social piatta, senza divisione per spazio */
  social?: FooterLink[];
  /** riga bottom */
  copyright: string;
  /** colonna legale (privacy, cookie, trasparenza, whistleblowing) */
  legal?: FooterLink[];
  legalTitle?: string;
  /** marchi istituzionali a colori (fascia bianca sopra il bottom) */
  institutional?: FooterLogoItem[];
  /** dati societari (riga mono sotto il copyright) */
  /** righe societarie sintetiche (le due entità: CREATIBO Srl + MPDA Aps) */
  corporate?: string | string[];
  /** href del wordmark (default '/') */
  homeHref?: string;
  /** area della pagina: porta la targa d'area a colori nel piede */
  logoArea?: FooterLogoArea;
};

function FootLink({ link }: { link: FooterLink }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
    );
  }
  return <Link href={link.href}>{link.label}</Link>;
}

function InstMark({ logo }: { logo: FooterLogoItem }) {
  return (
    <span
      role="img"
      aria-label={logo.alt}
      className={styles.instMark}
      style={
        {
          '--logo': `url(${logo.src})`,
          height: `${logo.h}px`,
          aspectRatio: logo.ratio,
        } as React.CSSProperties
      }
    />
  );
}

export function Footer({
  contact,
  mapHref,
  groups,
  socialGroups,
  social,
  socialTitle,
  copyright,
  legal,
  legalTitle,
  institutional,
  corporate,
  homeHref = '/',
  logoArea,
}: FooterProps) {
  /* la colonna social è una sola, ma a blocchi: ogni spazio dell'hub ha i
     suoi profili (la lista piatta vecchia diventa un blocco senza
     didascalia, così il piede non resta mai spoglio) */
  const socialBlocks: FooterSocialGroup[] =
    socialGroups?.filter((g) => g.links.length > 0) ??
    (social && social.length > 0 ? [{ links: social }] : []);

  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.cols}>
          <div>
            <div className={styles.brandRow}>
              <Link href={homeHref} className={styles.brand}>
                <FooterLogo area={logoArea} />
              </Link>
            </div>
            {contact && (
              <address className={`mono ${styles.contact}`}>
                {contact.address && (
                  <span className={styles.contactLine}>
                    {mapHref ? (
                      <a
                        href={mapHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.contactLink}
                      >
                        {contact.address}
                      </a>
                    ) : (
                      contact.address
                    )}
                  </span>
                )}
                {/* telefono e mail sulla stessa riga, cliccabili */}
                {(contact.phone || contact.email) && (
                  <span className={styles.contactPair}>
                    {contact.phone && (
                      <a
                        href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                        className={styles.contactLink}
                      >
                        {contact.phone}
                      </a>
                    )}
                    {contact.email && (
                      <a
                        href={`mailto:${contact.email}`}
                        className={styles.contactLink}
                      >
                        {contact.email}
                      </a>
                    )}
                  </span>
                )}
              </address>
            )}
          </div>

          {groups?.map((group, i) => (
            <div key={i} className={styles.col}>
              {group.title && (
                <span className={styles.colTitle}>{group.title}</span>
              )}
              {group.links.map((link) => (
                <FootLink key={`${link.href}-${link.label}`} link={link} />
              ))}
            </div>
          ))}

          {/* ordine rev Marco 04/12: hub, ecosistema, social, legale */}
          {socialBlocks.length > 0 && (
            <div className={`${styles.col} ${styles.socialCol}`}>
              {socialTitle && (
                <span className={styles.colTitle}>{socialTitle}</span>
              )}
              {socialBlocks.map((group, gi) => (
                <div key={group.label ?? gi} className={styles.socialGroup}>
                  {group.label && (
                    <span className={`mono ${styles.socialCap}`}>
                      {group.label}
                    </span>
                  )}
                  <span className={styles.socialRow}>
                    {group.links.map((link) => (
                      <FootLink key={`${link.href}-${link.label}`} link={link} />
                    ))}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* privacy & co.: colonna con il suo titoletto (rev Marco
              04/12) — prima stavano solo nella riga di chiusura */}
          {legal && legal.length > 0 && (
            <div className={styles.col}>
              {legalTitle && (
                <span className={styles.colTitle}>{legalTitle}</span>
              )}
              {legal.map((link) => (
                <FootLink key={`${link.href}-${link.label}`} link={link} />
              ))}
            </div>
          )}
        </div>

        {/* chiusura (rev Marco 02/12 ter): il lockup FSE (il primo della
            lista, quattro marchi in un'immagine) sta A DESTRA; gli altri
            — da Pearson in poi — SOTTO le ragioni sociali */}
        <div className={styles.bottom}>
          <div className={styles.bottomText}>
            <span className="mono">{copyright}</span>
            {corporate &&
              (Array.isArray(corporate) ? corporate : [corporate]).map((line) => (
                <span key={line} className="mono">
                  {/* "\n" = capo voluto (i dati fiscali sotto la frase) */}
                  {line.split('\n').map((riga, i) => (
                    <Fragment key={riga}>
                      {i > 0 && <br />}
                      {riga}
                    </Fragment>
                  ))}
                </span>
              ))}
            {institutional && institutional.length > 1 && (
              <div className={styles.instRow}>
                {institutional.slice(1).map((logo) => (
                  <InstMark key={logo.src} logo={logo} />
                ))}
              </div>
            )}
          </div>

          {institutional && institutional.length > 0 && (
            <div className={styles.instSide}>
              <InstMark logo={institutional[0]} />
            </div>
          )}
        </div>
      </div>

      {/* type gigante croppato al bordo, come le cover del manuale:
          marquee infinito (due metà identiche, loop -50%; due copie per
          metà così il gruppo supera sempre il viewport, niente buchi) */}
      <div className={`display-black ${styles.giant}`} aria-hidden="true">
        <div className={styles.giantTrack}>
          {[0, 1].map((half) => (
            <span key={half} className={styles.giantGroup}>
              <span className={styles.giantWord}><b>creative</b>hub</span>
              <span className={styles.giantWord}><b>creative</b>hub</span>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
