# Prenotazioni — integrazione WooCommerce

Il cliente gestisce le prenotazioni (coworking + sale musica) sul sito WordPress
attuale con **WooCommerce + plugin YITH**. Vincolo di progetto: **zero logica
carrello in Next** — il sito nuovo mostra il catalogo e manda al checkout WP.

## Come funziona

- `lib/woocommerce.ts` legge la **Store API pubblica** di WooCommerce
  (`/wp-json/wc/store/products`, nessuna chiave richiesta) con revalidate 1h.
  Normalizza nomi (il catalogo WP è TUTTO MAIUSCOLO → sentence case, codici
  HPxxx e VIP preservati), prezzi (centesimi), categorie
  (`Co-Working` → `coworking`, `Co-Playing` → `coplaying`) e ripulisce
  l'HTML delle descrizioni dagli stili inline dell'editor WP.
- Se WordPress non risponde si usa lo snapshot **`lib/wc-fallback.json`**
  (rigenerabile: scaricare di nuovo la Store API e ridurre ai campi del tipo
  `RawProduct`).
- Pagine: **`/prenota`** (listino a due fasce: coworking chiaro, co-playing
  nero) e **`/prenota/[slug]`** (template prodotto: foto a filo sx, prezzo,
  descrizione, altri spazi della famiglia). La CTA "Prenota ora" porta al
  **permalink del prodotto WooCommerce**, dove si completano data e pagamento.
- Il permalink arriva dall'API: se il cliente sposta WordPress di dominio,
  i link si aggiornano da soli al prossimo revalidate.

## I due calendari che si parlano (feed .ics)

Gestionale e negozio avevano due idee diverse di "libero". Il ponte è un feed
iCalendar per aula, servito da Next e letto dal plugin di prenotazione:

- `GET /api/calendar/<aula>` — es. `/api/calendar/hp101` (anche `.ics`)
- `GET /api/calendar/<gruppo>` — `coplaying` | `studio` | `sale`, tutte le
  aule del gruppo in un calendario solo

Dentro c'è **solo** `Occupato — <aula>` con inizio e fine in UTC: niente
`description`, che nel gestionale contiene nomi di studenti e docenti e un feed
.ics è un URL pubblico. Gli UID sono `ss-<idlezione>-<aula>`, stabili fra le
letture: un'ora spostata nel gestionale aggiorna l'evento, non lo duplica.
Orizzonte 92 giorni, `REFRESH-INTERVAL` 15 minuti, risposta in cache 5 minuti —
quindi **una modifica nel gestionale arriva al negozio in 5–20 minuti**, senza
che nessuno tocchi niente.

Se il gestionale non risponde il feed **alza 502/503 e non esce vuoto**: un
calendario senza eventi significa "tutto libero" e il negozio venderebbe ore
già prese. Col 502 il lettore tiene l'ultima copia buona.

### ⚠️ Il ponte è a un verso, e non è una scelta

La API v3 di ScuolaSemplice **non ha alcun endpoint che crei un'occupazione su
un'aula** (la scrittura documentata è `booklesson` su lezioni già esistenti e
`timetable`, che non ha il campo aula — vedi l'intestazione di
`lib/scuolasemplice.ts`). Quindi:

- occupato nel gestionale → **sparisce dal negozio, da solo** ✅
- venduto sul negozio → **resta invisibile agli studenti** finché la segreteria
  non lo inserisce in Prenotazione aule ❌

È il motivo per cui le conferme restano in mano a una persona: il passaggio
manuale della segreteria è anche il momento in cui l'aula viene bloccata nel
gestionale. Senza quel passaggio due persone possono prendere la stessa ora.

## Segreteria chiusa: niente conferma, niente incasso

`lib/segreteria.ts` tiene gli orari (lun–ven 9–20, **da far confermare**) e due
domande distinte, che vanno tenute separate:

- `isSegreteriaOpen()` — se adesso c'è qualcuno che può confermare;
- `isPaymentsSuspended()` — se siamo in un **giorno intero** di chiusura
  (sabato e domenica). Volutamente non all'ora: sospendere l'incasso ogni sera
  alle 20 chiuderebbe anche il martedì alle 21, quando la richiesta si conferma
  il mattino dopo.

La finestra di chiusura **non entra nel feed delle aule**: una sala libera
sabato è libera, è la conferma che non arriva. Confondere le due cose farebbe
dire "occupato" a un'aula vuota.

Lato sito è già attivo: `app/api/contact/route.ts` marca la richiesta nelle
note del lead (`⚠ arrivata a segreteria chiusa (weekend, pagamenti sospesi) —
da ricontattare lunedì alle 9:00`) e risponde con
`{ ok: true, callback: true, paymentsSuspended, reopensDay, reopensTime }`, così
il form promette una telefonata e non una conferma.

### Cosa resta da fare su WordPress (serve l'accesso)

Questi tre punti **non si possono fare da Next**: vivono nel negozio.

1. **Incollare i feed** nella sincronizzazione calendario di ogni prodotto
   prenotabile (una URL per aula, 20 in tutto). Se il plugin legge solo Google
   Calendar: iscrivere un Google Calendar al feed ("Altri calendari → Da URL")
   e puntare il plugin a quello — la catena funziona ugualmente.
2. **Sospendere i pagamenti sabato e domenica**: filtro sui gateway
   (`woocommerce_available_payment_gateways`) che li svuota quando
   `date('N') >= 6` su `Europe/Rome`, così l'ordine si crea ma non si incassa.
3. **Mail di richiamo invece della conferma** nella stessa finestra: sostituire
   il template dell'ordine con "ti ricontattiamo lunedì negli orari di
   segreteria" (`woocommerce_email_classes` o override del template).

Per farli servono: **utente WP amministratore** e, se si preferisce agire via
API invece che da plugin, **chiavi REST WooCommerce in scrittura** (`ck_`/`cs_`).
Oggi in `.env.local` non c'è nessuna delle due.

## Env

- `NEXT_PUBLIC_WC_BASE` (opzionale, default `https://bologna-creativehub.it`):
  base URL dell'installazione WordPress. **Da aggiornare quando WP trasloca.**
- `NEXT_PUBLIC_SHOP_URL` / `siteSettings.shopUrl` in Sanity: fallback generico
  "shop" → ora puntano a `https://bologna-creativehub.it/prenota/`.

## ⚠️ Go-live sul dominio

Oggi i prodotti vivono su `bologna-creativehub.it/prodotto/*`. Quando il sito
Next prenderà il dominio, **quei permalink muoiono** con tutto il checkout.
Prima dello switch serve dal cliente/hosting:

1. **Spostare WordPress su un sottodominio** (es. `shop.bologna-creativehub.it`
   — oggi NON esiste nel DNS) e aggiornare `WP_HOME`/`WP_SITEURL`.
2. Aggiornare `NEXT_PUBLIC_WC_BASE` su Vercel al nuovo sottodominio
   (i permalink nelle risposte API si aggiornano di conseguenza).
3. Redirect 301 `bologna-creativehub.it/prodotto/* → shop.…/prodotto/*`
   (nel vhost o in proxy.ts).

## Cosa serve dal cliente per piena autonomia

- **Accesso WP admin** (utente amministratore) — per: verifica plugin YITH
  attivi (quali esatti: Booking? Request a Quote?), restyling child theme
  del checkout, eventuale configurazione CORS/webhook.
- **Accesso hosting/DNS** (o referente tecnico) — per il sottodominio shop
  e i redirect al go-live.
- Conferma **quali prodotti** devono apparire sul sito nuovo (oggi: tutti
  i 18 pubblicati) e se i due "su richiesta" (sala live, studio di
  registrazione) devono avere CTA contatto invece che shop.
- (Solo se un domani si volesse leggere ordini/disponibilità: **chiavi REST
  WooCommerce** `ck_/cs_` in sola lettura. NON servono per l'attuale vetrina.)
