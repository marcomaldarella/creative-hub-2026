import { NextResponse } from 'next/server'

import {
  ROOMS,
  getDayAvailability,
  isConfigured,
  isRoomKey,
  romeToday,
  roomsOfGroup,
  type RoomGroup,
} from '@/lib/scuolasemplice'

/**
 * Disponibilità reale delle sale, per il browser.
 *
 * `GET /api/availability?group=coplaying&date=2026-11-28`
 * `GET /api/availability?rooms=hp101,hp103`
 *
 * Esce SOLO libero/occupato: il motivo dell'occupazione sta in `description`
 * lato gestionale e contiene nomi di studenti e docenti, quindi lib/
 * scuolasemplice.ts non lo fa nemmeno uscire dalla funzione. Qui non c'è
 * niente da filtrare, ed è di proposito.
 *
 * Le credenziali del gestionale sono server-only (`SS_API_*`, senza
 * NEXT_PUBLIC): il browser passa da questa rotta e non le vede mai.
 */

const GROUPS: RoomGroup[] = ['coplaying', 'studio', 'sale']

/** tetto alle aule per richiesta: ognuna è una chiamata al gestionale */
const MAX_ROOMS = 12

const DATE = /^\d{4}-\d{2}-\d{2}$/

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)

  const date = searchParams.get('date') ?? romeToday()
  if (!DATE.test(date)) {
    return NextResponse.json({ error: 'data non valida, serve YYYY-MM-DD' }, { status: 400 })
  }

  const groupParam = searchParams.get('group')
  const roomsParam = searchParams.get('rooms')

  let keys: string[]
  if (roomsParam) {
    keys = roomsParam
      .split(',')
      .map((k) => k.trim().toLowerCase())
      .filter(isRoomKey)
  } else if (groupParam) {
    if (!GROUPS.includes(groupParam as RoomGroup)) {
      return NextResponse.json({ error: `group sconosciuto: ${groupParam}` }, { status: 400 })
    }
    keys = roomsOfGroup(groupParam as RoomGroup)
  } else {
    keys = Object.keys(ROOMS)
  }

  if (!keys.length) {
    return NextResponse.json({ error: 'nessuna aula riconosciuta' }, { status: 400 })
  }

  if (!isConfigured()) {
    // niente credenziali (anteprime, fork, ambienti senza .env): si dice
    // chiaramente che il dato non c'è, così la UI non finge disponibilità
    return NextResponse.json({ error: 'gestionale non configurato' }, { status: 503 })
  }

  try {
    const data = await getDayAvailability(keys.slice(0, MAX_ROOMS), date)
    return NextResponse.json(data, {
      headers: {
        // stessa finestra della cache lato server, più una coda di grazia
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    })
  } catch (err) {
    console.error('[availability] lettura dal gestionale fallita:', err)
    return NextResponse.json({ error: 'gestionale non raggiungibile' }, { status: 502 })
  }
}
