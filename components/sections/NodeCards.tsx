import Image from 'next/image'
import Link from 'next/link'
import { RevealGroup } from '@/components/ui'
import fallbackFeat from '@/public/img/sections/node-innovazione.jpg'
import styles from './NodeCards.module.css'

export type NodeCard = {
  n: string
  tags: string
  title: string
  text: string
  cta: string
}

export type NodeCardsProps = {
  cards: NodeCard[]
  hrefs: string[]
  /** foto della card in evidenza (slot CMS); senza, la foto di repo */
  image?: string
  className?: string
}

/**
 * I nodi secondari — PDF modifiche 02/12: la prima card (Incubatore)
 * prende metà pagina con la FOTO A SINISTRA e il testo a destra, come
 * le card fotografiche delle sezioni; le altre due restano in colonna
 * a destra, senza foto. Eyebrow "n° 0X", titolo in basso, sottotitolo;
 * CTA nascosta (il campo resta nei dizionari), hover bianco.
 */
export function NodeCards({ cards, hrefs, image, className }: NodeCardsProps) {
  const [feat, ...rest] = cards
  return (
    <RevealGroup
      className={className ? `${styles.row} ${className}` : styles.row}
    >
      <Link href={hrefs[0]} className={`rv ${styles.card} ${styles.feat}`}>
        <div className={styles.featMedia}>
          <Image
            src={image ?? fallbackFeat.src}
            alt=""
            fill
            sizes="(max-width: 900px) 100vw, 25vw"
            className={styles.featImg}
          />
        </div>
        <div className={styles.featBody}>
          <div className={`mono ${styles.head}`}>
            <span className={styles.n}>{feat.n}</span>
          </div>
          <h3 className={styles.title}>{feat.title}</h3>
          <p className={styles.text}>{feat.text}</p>
        </div>
      </Link>
      <div className={styles.sideCol}>
        {rest.map((card, i) => (
          <Link
            key={card.n}
            href={hrefs[i + 1]}
            className={`rv ${styles.card}`}
            style={{ transitionDelay: `${(i + 1) * 90}ms` }}
          >
            <div className={`mono ${styles.head}`}>
              <span className={styles.n}>{card.n}</span>
            </div>
            <h3 className={styles.title}>{card.title}</h3>
            <p className={styles.text}>{card.text}</p>
          </Link>
        ))}
      </div>
    </RevealGroup>
  )
}
