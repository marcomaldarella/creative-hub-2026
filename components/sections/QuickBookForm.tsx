import Link from 'next/link'
import styles from './QuickBookForm.module.css'

export type QuickBookLabels = {
  more: string
}

/**
 * Riquadro "Scegli la formula" del coworking. Rev Marco 02/12: VIA il
 * mini-modulo "da quando / nome / cellulare → Prenota" che registrava un
 * lead e prometteva un richiamo ("un Prenota che non fa pagare") — dal
 * riquadro si può solo COMPRARE: ogni formula è un link alla sua scheda
 * con calendario e pagamento (l'ufficio alla sua landing). Sotto resta
 * il rimando al percorso guidato, che pure chiude sullo shop.
 */
export function QuickBookForm({
  labels,
  moreHref,
  options,
  optionsLabel,
}: {
  labels: QuickBookLabels
  moreHref: string
  /** formule: nome, riga piccola, prezzo e scheda di destinazione */
  options: { name: string; hint?: string; price: string; href: string }[]
  optionsLabel?: string
}) {
  return (
    <div className={styles.form}>
      <div className={styles.set}>
        {optionsLabel && <span className={styles.legend}>{optionsLabel}</span>}
        <div className={styles.opts}>
          {options.map((o) => (
            <a key={o.name} className={styles.opt} href={o.href}>
              <span className={styles.optName}>
                {o.name}
                {o.hint && <em className={styles.optHint}>{o.hint}</em>}
              </span>
              <span className={`mono ${styles.optPrice}`}>{o.price}</span>
            </a>
          ))}
        </div>
      </div>
      <p className={styles.note}>
        <Link className={styles.more} href={moreHref}>
          {labels.more}
        </Link>
      </p>
    </div>
  )
}
