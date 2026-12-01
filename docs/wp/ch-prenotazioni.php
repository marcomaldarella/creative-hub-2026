<?php
/**
 * Plugin Name: CH Prenotazioni — weekend e gestionale
 * Description: Sabato e domenica la segreteria è chiusa: i gateway veri spariscono, l'ordine resta "in attesa" senza incasso e al cliente parte una mail di richiamo (non una conferma). In più: un'occupazione del gestionale blocca la sala INTERA anche sui prodotti che vendono più postazioni, e il sync dei calendari esterni svuota la cache degli orari (YITH non lo fa da solo).
 * Author: Creative Hub / Marco
 *
 * Vive in mu-plugins: niente da attivare, niente che il prossimo update di
 * YITH possa disattivare. Il gemello di queste regole sta nel sito Next
 * (lib/segreteria.ts): se cambiano i giorni di chiusura vanno cambiati in
 * ENTRAMBI i posti.
 */

defined( 'ABSPATH' ) || exit;

/* ------------------------------------------------------------------ weekend -- */

/**
 * Siamo in un giorno di segreteria chiusa? (sabato o domenica, ora di Roma)
 *
 * A GIORNI INTERI, non all'ora di chiusura: sospendere l'incasso ogni sera
 * chiuderebbe anche il martedì alle 21, quando la richiesta si conferma il
 * mattino dopo. Il weekend è diverso: nessuno riapre prima di due giorni.
 *
 * L'opzione ch_test_force_weekend serve SOLO ai collaudi: si setta via
 * wp-cli, mai esposta a una request.
 */
function ch_is_weekend(): bool {
	if ( 'yes' === get_option( 'ch_test_force_weekend' ) ) {
		return true;
	}
	$now = new DateTime( 'now', new DateTimeZone( 'Europe/Rome' ) );
	return in_array( (int) $now->format( 'N' ), array( 6, 7 ), true );
}

/** primo giorno feriale dopo "adesso", in italiano (per il testo della mail) */
function ch_next_open_day_label(): string {
	$giorni = array( 1 => 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica' );
	$d      = new DateTime( 'now', new DateTimeZone( 'Europe/Rome' ) );
	for ( $i = 0; $i < 7; $i++ ) {
		$d->modify( '+1 day' );
		$n = (int) $d->format( 'N' );
		if ( $n <= 5 ) {
			return $giorni[ $n ];
		}
	}
	return 'lunedì';
}

/**
 * Nel weekend l'unico "metodo di pagamento" è la richiesta da confermare.
 *
 * Non si svuota la lista e basta: un checkout senza gateway muore con
 * "nessun metodo di pagamento disponibile" e la richiesta si perde. Il
 * gateway fittizio tiene in piedi il flusso e mette l'ordine in attesa.
 */
add_filter(
	'woocommerce_available_payment_gateways',
	function ( $gateways ) {
		if ( ! ch_is_weekend() || is_admin() ) {
			return $gateways;
		}
		return isset( $gateways['ch_weekend'] )
			? array( 'ch_weekend' => $gateways['ch_weekend'] )
			: $gateways; // il gateway manca? meglio incassare che perdere l'ordine
	},
	99
);

add_action(
	'plugins_loaded',
	function () {
		if ( ! class_exists( 'WC_Payment_Gateway' ) ) {
			return;
		}

		class CH_Gateway_Weekend extends WC_Payment_Gateway {
			public function __construct() {
				$this->id                 = 'ch_weekend';
				$this->has_fields         = false;
				$this->method_title       = 'Weekend — conferma in segreteria';
				$this->method_description = 'Attivo solo sabato e domenica: prende la richiesta senza incassare.';
				$this->title              = 'Prenota ora, paghi alla conferma';
				$this->description        = 'Nel weekend la segreteria è chiusa: registriamo la tua richiesta e ti ricontattiamo il primo giorno utile per confermare e completare il pagamento.';
				$this->enabled            = 'yes';
			}

			public function is_available() {
				return ch_is_weekend();
			}

			public function process_payment( $order_id ) {
				$order = wc_get_order( $order_id );
				$order->update_meta_data( '_ch_weekend_request', 'yes' );
				$order->update_status( 'on-hold', 'Richiesta arrivata nel weekend: pagamento sospeso, la segreteria conferma al rientro.' );
				$order->save();
				if ( WC()->cart ) {
					WC()->cart->empty_cart();
				}
				return array(
					'result'   => 'success',
					'redirect' => $this->get_return_url( $order ),
				);
			}
		}

		add_filter(
			'woocommerce_payment_gateways',
			function ( $methods ) {
				$methods[] = 'CH_Gateway_Weekend';
				return $methods;
			}
		);
	}
);

/* la mail standard "ordine in attesa" promette un ordine: per le richieste
   weekend va zittita, al suo posto parte la mail di richiamo qui sotto */
add_filter(
	'woocommerce_email_enabled_customer_on_hold_order',
	function ( $enabled, $order ) {
		if ( $order instanceof WC_Order && 'yes' === $order->get_meta( '_ch_weekend_request' ) ) {
			return false;
		}
		return $enabled;
	},
	10,
	2
);

add_action(
	'woocommerce_order_status_on-hold',
	function ( $order_id ) {
		$order = wc_get_order( $order_id );
		if ( ! $order || 'yes' !== $order->get_meta( '_ch_weekend_request' ) ) {
			return;
		}
		if ( 'yes' === $order->get_meta( '_ch_weekend_mail_sent' ) ) {
			return; // un solo richiamo, anche se lo stato rimbalza
		}

		$to = $order->get_billing_email();
		if ( ! $to ) {
			return;
		}

		$giorno  = ch_next_open_day_label();
		$items   = array();
		foreach ( $order->get_items() as $item ) {
			$items[] = $item->get_name();
		}
		$cosa = $items ? implode( ', ', $items ) : 'il tuo spazio';

		$subject = 'Richiesta ricevuta — ti ricontattiamo ' . $giorno;
		$heading = 'Abbiamo la tua richiesta';
		$body    = '<p>Ciao ' . esc_html( $order->get_billing_first_name() ) . ',</p>'
			. '<p>la tua richiesta per <strong>' . esc_html( $cosa ) . '</strong> è registrata.</p>'
			. '<p>Nel weekend la segreteria è chiusa, quindi per ora <strong>non ti abbiamo addebitato nulla</strong> e la prenotazione non è ancora confermata: ti ricontattiamo <strong>' . esc_html( $giorno ) . ' mattina</strong>, negli orari di apertura della segreteria (lun–ven 9–20), per confermare la disponibilità e completare il pagamento.</p>'
			. '<p>Se nel frattempo ti serve qualcosa: 051 631 3706 — hello@bologna-creativehub.it</p>';

		$mailer = WC()->mailer();
		$sent   = $mailer->send( $to, $subject, $mailer->wrap_message( $heading, $body ) );

		if ( $sent ) {
			$order->update_meta_data( '_ch_weekend_mail_sent', 'yes' );
			$order->add_order_note( 'Mail di richiamo weekend inviata a ' . $to . ' (nessuna conferma, nessun incasso).' );
			$order->save();
		}
	},
	20
);

/* ------------------------------------------------- mail operativa segreteria -- */

/**
 * Ogni prenotazione presa online va RIPORTATA A MANO nel gestionale
 * (l'API di ScuolaSemplice non sa scrivere un'occupazione su un'aula):
 * finché la segreteria non la mette in Prenotazione aule, gli studenti
 * vedono la sala libera. Questa mail è il promemoria con la checklist,
 * e parte per OGNI ordine che contiene una prenotazione — feriale o
 * weekend — al primo passaggio in lavorazione o in attesa.
 *
 * Destinatario: opzione ch_segreteria_email (default hello@) — si cambia
 * via wp-cli senza toccare il codice.
 */
function ch_segreteria_notify( $order_id ) {
	$order = wc_get_order( $order_id );
	if ( ! $order || 'yes' === $order->get_meta( '_ch_segreteria_mail_sent' ) ) {
		return;
	}

	$has_booking = false;
	foreach ( $order->get_items() as $item ) {
		$product = $item->get_product();
		if ( $product && 'booking' === $product->get_type() ) {
			$has_booking = true;
			break;
		}
	}
	if ( ! $has_booking ) {
		return;
	}

	$weekend = 'yes' === $order->get_meta( '_ch_weekend_request' );

	$righe = '';
	foreach ( $order->get_items() as $item ) {
		$meta    = wc_display_item_meta( $item, array( 'echo' => false, 'separator' => ' · ', 'before' => '', 'after' => '' ) );
		$product = $item->get_product();
		$foto    = '';
		if ( $product ) {
			$src = wp_get_attachment_image_url( $product->get_image_id(), array( 96, 96 ) );
			if ( $src ) {
				// https diretto: il 301 dell'http spegne le immagini su certe webmail
				$src  = str_replace( 'http://', 'https://', $src );
				$foto = '<img src="' . esc_url( $src ) . '" width="48" height="48" alt="" style="border:1px solid #E3E3E3;vertical-align:middle;margin-right:10px;" />';
			}
		}
		$righe .= '<li style="margin-bottom:8px;">' . $foto . '<strong>' . esc_html( $item->get_name() ) . '</strong>'
			. ( $meta ? ' — ' . wp_kses_post( $meta ) : '' ) . '</li>';
	}

	$cliente = trim( $order->get_billing_first_name() . ' ' . $order->get_billing_last_name() );
	$admin   = admin_url( 'post.php?post=' . $order_id . '&action=edit' );

	$todo = '<ol>'
		. '<li><strong>Blocca l\'aula nel gestionale</strong> (ScuolaSemplice → Prenotazione aule), così gli studenti non la vedono più libera.</li>'
		. ( $weekend
			? '<li><strong>Richiama il cliente e incassa</strong>: la richiesta è arrivata nel weekend, NON è stato addebitato nulla e il cliente ha ricevuto la mail "ti ricontattiamo".</li>'
			: '<li>Il pagamento è gestito online: verifica solo lo stato dell\'ordine.</li>' )
		. '</ol>';

	$subject = ( $weekend ? '[Weekend] ' : '' ) . 'Da inserire nel gestionale — ordine #' . $order->get_order_number();
	$heading = 'Prenotazione da riportare nel gestionale';
	$body    = '<p><strong>Ordine #' . $order->get_order_number() . '</strong> — '
		. esc_html( $order->get_date_created() ? $order->get_date_created()->date_i18n( 'd/m/Y H:i' ) : '' ) . '</p>'
		. '<ul>' . $righe . '</ul>'
		. '<p>Cliente: <strong>' . esc_html( $cliente ?: '—' ) . '</strong><br/>'
		. 'Email: ' . esc_html( $order->get_billing_email() ?: '—' ) . '<br/>'
		. 'Telefono: ' . esc_html( $order->get_billing_phone() ?: '—' ) . '<br/>'
		. 'Totale: <strong>' . wp_kses_post( $order->get_formatted_order_total() ) . '</strong>'
		. ( $weekend ? ' — <strong>NON incassato</strong>' : '' ) . '</p>'
		. $todo
		. '<p style="margin-top:22px;"><a href="' . esc_url( $admin ) . '" style="display:inline-block;background:#0A0A0A;color:#FFFFFF !important;text-decoration:none;font-weight:500;font-size:14px;padding:11px 24px;border-radius:999px;">Apri l\'ordine</a></p>';

	$to     = get_option( 'ch_segreteria_email', 'hello@bologna-creativehub.it' );
	$mailer = WC()->mailer();
	$sent   = $mailer->send( $to, $subject, $mailer->wrap_message( $heading, $body ) );

	if ( $sent ) {
		$order->update_meta_data( '_ch_segreteria_mail_sent', 'yes' );
		$order->add_order_note( 'Mail operativa inviata alla segreteria (' . $to . ').' );
		$order->save();
	}
}
add_action( 'woocommerce_order_status_processing', 'ch_segreteria_notify', 30 );
add_action( 'woocommerce_order_status_on-hold', 'ch_segreteria_notify', 30 );

/* --------------------------------------------------- gestionale → sala intera -- */

/**
 * Un'occupazione del gestionale è l'aula INTERA (in ScuolaSemplice una
 * classroom ospita una cosa alla volta), ma online alcuni prodotti vendono
 * più postazioni nella stessa sala (es. Double drum box: max 2 per unità).
 * Senza questo, un'ora occupata nel gestionale toglierebbe UNA postazione
 * e l'altra resterebbe in vendita.
 */
add_filter(
	'yith_wcbk_booking_helper_count_booked_bookings_in_period',
	function ( $count, $args ) {
		if ( ! ( $args['include_externals'] ?? true ) ) {
			return $count;
		}
		$pid     = $args['product_id'] ?? 0;
		$product = $pid && function_exists( 'yith_wcbk_get_booking_product' ) ? yith_wcbk_get_booking_product( $pid ) : false;
		if ( ! $product || ! $product->has_external_calendars() ) {
			return $count;
		}
		$max = (int) $product->get_max_bookings_per_unit();
		if ( $max > 1 ) {
			$n = yith_wcbk_booking_externals()->count_externals_in_period( $args['from'] ?? 0, $args['to'] ?? 0, $pid );
			if ( $n > 0 ) {
				$count += ( $max - 1 ); // l'external al peso 1 lo ha già aggiunto YITH
			}
		}
		return $count;
	},
	20,
	2
);

/* ------------------------------------------------------- cache degli orari ---- */

/**
 * YITH tiene gli orari del form in transient (un MESE) e li svuota solo
 * sulle sue prenotazioni o sul salvataggio del prodotto: una prenotazione
 * nuova nel GESTIONALE non li toccherebbe mai. Qui si svuota la cache del
 * prodotto a ogni rilettura fresca dei calendari esterni (ogni 30 minuti).
 */
add_filter(
	'yith_wcbk_product_retrieved_externals',
	function ( $externals, $product ) {
		if ( function_exists( 'yith_wcbk_cache' ) ) {
			yith_wcbk_cache()->delete_product_data( $product->get_id() );
		}
		return $externals;
	},
	10,
	2
);
