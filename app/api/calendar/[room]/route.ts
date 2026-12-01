import type { NextRequest } from 'next/server'

import { buildIcs, type IcsEvent } from '@/lib/ics'
import {
  ROOMS,
  getRoomBusyRange,
  isConfigured,
  isRoomKey,
  romeToday,
  roomsOfGroup,
  type RoomGroup,
} from '@/lib/scuolasemplice'

/**
 * Feed iCalendar delle occupazioni di un'aula, per il calendario del negozio.
 *
 * `GET /api/calendar/hp101` (anche `/api/calendar/hp101.ics`)
 * `GET /api/calendar/coplaying` → tutte le sale prove in un calendario solo
 *
 * A COSA SERVE. Il gestionale della scuola e il plugin di prenotazione di
 * WooCommerce non si conoscono: gli studenti prenotano le sale in
 * ScuolaSemplice, il negozio vende le stesse ore e nessuno dei due vede
 * l'altro. Chi ha l'accesso a WordPress incolla questi URL nella
 * sincronizzazione calendario del prodotto prenotabile, e da quel momento
 * un'ora occupata nel gestionale sparisce dagli slot in vendita, da sola, a
 * ogni rilettura.
 *
 * ⚠️ VERSO UNICO, ED È UN LIMITE DEL GESTIONALE, NON UNA SCELTA. La API v3 di
 * ScuolaSemplice non ha nessun endpoint che crei un'occupazione su un'aula
 * (vedi l'intestazione di lib/scuolasemplice.ts): quindi da qui esce
 * "occupato nel gestionale → non vendibile online", ma un'ora VENDUTA online
 * resta invisibile agli studenti finché la segreteria non la inserisce in
 * Prenotazione aule. È il motivo per cui le conferme restano in mano a una
 * persona.
 *
 * ⚠️ NIENTE NOMI NEL FEED. Il campo `description` del gestionale contiene nomi
 * di studenti e docenti ("LEZIONE CAVALLARI") e un feed .ics è un URL pubblico:
 * chi lo conosce lo legge. Nel SUMMARY va solo "Occupato" più il codice
 * dell'aula, e `lib/scuolasemplice.ts` non fa nemmeno uscire la description
 * dalle sue funzioni.
 *
 * La finestra di chiusura della segreteria NON entra qui: una sala libera
 * sabato è libera, è la conferma che non arriva. Quella regola vive in
 * lib/segreteria.ts e tocca pagamenti e mail, non la disponibilità.
 */

/** quanti giorni avanti pubblicare: un trimestre copre qualsiasi prenotazione */
const DAYS = 92

/** ogni quanto il lettore deve riscaricare, e quanto teniamo la risposta */
const REFRESH_MINUTES = 15
const CACHE_SECONDS = 300

const GROUPS: RoomGroup[] = ['coplaying', 'studio', 'sale']

function isGroup(k: string): k is RoomGroup {
  return (GROUPS as string[]).includes(k)
}

function ics(body: string, filename: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `inline; filename="${filename}.ics"`,
      // stessa finestra della cache del gestionale, più una coda di grazia:
      // il feed viene letto da robot, non da persone che premono F5
      'Cache-Control': `public, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=${CACHE_SECONDS * 2}`,
    },
  })
}

export async function GET(_req: NextRequest, ctx: RouteContext<'/api/calendar/[room]'>) {
  const { room } = await ctx.params
  const key = room.replace(/\.ics$/i, '').toLowerCase()

  const keys = isRoomKey(key) ? [key] : isGroup(key) ? roomsOfGroup(key) : []
  if (!keys.length) {
    return new Response(`aula o gruppo sconosciuto: ${key}\n`, {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  if (!isConfigured()) {
    // ⚠️ MAI un calendario vuoto quando il dato non c'è: un feed senza eventi
    // significa "tutto libero" e il negozio venderebbe ore già prese. Si
    // risponde con un errore, così il lettore tiene l'ultima copia buona.
    return new Response('gestionale non configurato\n', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  const from = romeToday()

  try {
    const perRoom = await Promise.all(
      keys.map(async (k) => ({ k, busy: await getRoomBusyRange(k, from, DAYS) })),
    )

    const events: IcsEvent[] = perRoom.flatMap(({ k, busy }) =>
      busy.map((ev) => ({
        // id della lezione + aula: stabile fra una lettura e l'altra
        uid: `ss-${ev.id}-${k}@bologna-creativehub.it`,
        start: ev.start,
        end: ev.end,
        summary: `Occupato — ${ROOMS[k].label}`,
        location: ROOMS[k].label,
      })),
    )

    const name =
      keys.length === 1
        ? `Occupazioni ${ROOMS[keys[0]].label}`
        : `Occupazioni ${key} (${keys.length} sale)`

    return ics(buildIcs({ name, events, refreshMinutes: REFRESH_MINUTES }), key)
  } catch (err) {
    console.error('[calendar] feed non generato:', err)
    return new Response('gestionale non raggiungibile\n', {
      status: 502,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }
}
