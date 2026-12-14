import styles from './FooterLogo.module.css';

/** le tre aree con targa dedicata (PDF "Logo creative hub def", dic 2026) */
export type FooterLogoArea = 'academy' | 'studio' | 'cowork';

export type FooterLogoProps = {
  className?: string;
  /** area della pagina: porta la sua targa a colori nel footer */
  area?: FooterLogoArea;
};

const AREE: Record<FooterLogoArea, { file: string; alt: string }> = {
  academy: { file: 'outline-academy', alt: 'The Creative Hub Bologna · Academy' },
  studio: { file: 'outline-studio', alt: 'The Creative Hub Bologna · Rec.Studio' },
  cowork: { file: 'outline-cowork', alt: 'The Creative Hub Bologna · Co-work' },
};

/**
 * Targa del footer. Nelle tre sezioni con un'area dedicata (academy,
 * studi di registrazione, coworking) va il logo d'area nel suo colore
 * ma SEMPRE a contorno — la targa piena del manuale non si usa mai sul
 * sito (regola 11/12). Altrove resta la targa generale in monocromia,
 * anche lei a contorno (outline-hub.svg), che prende il colore della
 * sezione — --giant, lo stesso del wordmark gigante, bianco in home,
 * altrove azzurro brand.
 */
export function FooterLogo({ className, area }: FooterLogoProps) {
  const cls = className ? `${styles.logo} ${className}` : styles.logo;

  if (area) {
    const { file, alt } = AREE[area];
    /* targa a colori: immagine vera, i colori sono quelli del marchio e
       non devono seguire il tema */
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`/img/logo/${file}.svg`} alt={alt} className={cls} />;
  }

  return (
    <span
      className={`${cls} ${styles.mono}`}
      role="img"
      aria-label="The Creative Hub Bologna"
    />
  );
}
