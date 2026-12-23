'use client'

import { useState } from 'react'
import Link from 'next/link'
import { trackLead } from '@/lib/tracking'
import styles from './UfficioVisitForm.module.css'

export type UfficioVisitLabels = {
  name: string
  email: string
  phone: string
  people: string
  peoplePh: string
  when: string
  whenPh: string
  message: string
  messagePh: string
  submit: string
  sending: string
  notePrefix: string
  noteLink: string
  noteSuffix: string
  missing: string
  done: string
  error: string
}

/**
 * Form visite della landing Ufficio: POST a /api/contact (form
 * "visita-ufficio") — lead nel gestionale con tutti i campi nelle note,
 * copia in "Richieste dai form" su Sanity, honeypot _hp come gli altri
 * form del sito. Stile da pannello scuro con campi a filo, in linea col
 * pannello "Su misura" della hero.
 */
export function UfficioVisitForm({
  labels,
  privacyHref,
}: {
  labels: UfficioVisitLabels
  privacyHref: string
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error' | 'missing'>('idle')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const fields: Record<string, string> = {}
    data.forEach((v, k) => {
      fields[k] = String(v)
    })
    if (!fields.nome?.trim() || !fields.email?.trim() || !fields.telefono?.trim()) {
      setState('missing')
      return
    }
    setState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form: 'visita-ufficio',
          subject: 'Visita uffici',
          fields: { ...fields, pagina: '/prenota/ufficio' },
        }),
      })
      const json = (await res.json()) as { ok?: boolean }
      if (res.ok && json.ok) trackLead({ origine: 'visita_ufficio', intento: 'visita' })
      setState(res.ok && json.ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return <p className={styles.done}>{labels.done}</p>
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <label>
          {labels.name}
          <input name="nome" type="text" autoComplete="name" required />
        </label>
        <label>
          {labels.email}
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className={styles.row}>
        <label>
          {labels.phone}
          <input name="telefono" type="tel" autoComplete="tel" required />
        </label>
        <label>
          {labels.people}
          <input name="persone" type="text" placeholder={labels.peoplePh} />
        </label>
      </div>
      <label>
        {labels.when}
        <input name="quando" type="text" placeholder={labels.whenPh} />
      </label>
      <label>
        {labels.message}
        <textarea name="messaggio" rows={3} placeholder={labels.messagePh} />
      </label>
      {/* honeypot: i bot lo compilano, le persone non lo vedono */}
      <input
        name="_hp"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className={styles.hp}
      />
      <p className={styles.note}>
        {labels.notePrefix}
        <Link href={privacyHref}>{labels.noteLink}</Link>
        {labels.noteSuffix}
      </p>
      {(state === 'missing' || state === 'error') && (
        <p className={styles.err} role="alert">
          {state === 'missing' ? labels.missing : labels.error}
        </p>
      )}
      <button type="submit" className={styles.submit} disabled={state === 'sending'}>
        {state === 'sending' ? labels.sending : labels.submit}
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </form>
  )
}
