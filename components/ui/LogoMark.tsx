import styles from './LogoMark.module.css';

export type LogoMarkProps = {
  className?: string;
};

/**
 * Lockup della nav (dic 2026, dal PDF "Logo creative hub def"): la targa
 * senza cornice e senza le tre righe academy/rec.studio/co-work — solo
 * "the creative hub" e la striscia Bologna. Maschera riempita di
 * currentColor, così segue il colore della barra (bianco su nav nera,
 * inchiostro sulle flood) senza varianti di file.
 */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <span
      className={className ? `${styles.logo} ${className}` : styles.logo}
      role="img"
      aria-label="Creative Hub Bologna"
    />
  );
}
