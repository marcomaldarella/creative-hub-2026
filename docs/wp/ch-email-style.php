<?php
/**
 * Plugin Name: CH Email — stile Creative Hub
 * Description: Veste tutte le mail di WooCommerce col linguaggio del sito: wordmark in testa, bianco/nero, radius zero, link azzurro inchiostro, footer coi contatti veri. Niente viola WooCommerce.
 * Author: Creative Hub / Marco
 *
 * Tutto via filtri, niente override di template: ai prossimi update di
 * WooCommerce l'HTML resta il loro e lo stile resta nostro. I colori sono
 * i token del sito Next: fg #0A0A0A, fg-2 #6B6B6B, line #E3E3E3,
 * surface #F5F5F5, azzurro inchiostro #1C6FD1. Font di sistema: Geist
 * nelle mail non si può caricare, Helvetica è il fallback del brand.
 */

defined( 'ABSPATH' ) || exit;

/* logo ufficiale Creativehub/BOLOGNA in bianco sulla fascia nera — PNG
   trasparente negli upload del live, URL https DIRETTO: il siteurl è
   http e il 301 su certe webmail spegne l'immagine */
add_filter( 'option_woocommerce_email_header_image', function () {
	return 'https://bologna-creativehub.it/wp-content/uploads/2026/12/ch-logo-email-bianco.png';
} );

/* i quattro colori che WooCommerce usa per costruire il CSS di base */
add_filter( 'option_woocommerce_email_base_color', fn() => '#0A0A0A' );
add_filter( 'option_woocommerce_email_background_color', fn() => '#F5F5F5' );
add_filter( 'option_woocommerce_email_body_background_color', fn() => '#FFFFFF' );
add_filter( 'option_woocommerce_email_text_color', fn() => '#0A0A0A' );

/* footer: contatti veri al posto di "Built with WooCommerce" */
add_filter( 'option_woocommerce_email_footer_text', function () {
	return 'Creative Hub Bologna — via del Tappezziere 4, 40138 Bologna<br/>051 631 3706 · hello@bologna-creativehub.it';
} );

/* ------------------------------------------------------ foto nei riepiloghi -- */

/* la tabella ordine delle mail mostra la foto del prodotto (Woo la sa fare,
   è solo spenta di default) */
add_filter(
	'woocommerce_email_order_items_args',
	function ( $args ) {
		$args['show_image'] = true;
		$args['image_size'] = array( 96, 96 );
		return $args;
	}
);

/* il siteurl è http: il thumbnail uscirebbe con un src che fa 301, e le
   immagini nelle mail i redirect spesso non li seguono — si riscrive in https */
add_filter(
	'woocommerce_order_item_thumbnail',
	function ( $html ) {
		return str_replace( 'src="http://', 'src="https://', $html );
	},
	20
);

/* "[Ordine #123] (1 Dicembre 2026)" → "Ordine #123 — 1 dicembre 2026":
   il msgid inglese ha le quadre in pancia, si corregge in traduzione */
add_filter(
	'gettext_woocommerce',
	function ( $translated, $original ) {
		if ( '[Order #%1$s] (<time datetime="%2$s">%3$s</time>)' === $original ) {
			return 'Ordine #%1$s — <time datetime="%2$s">%3$s</time>';
		}
		if ( '[Order #%s]' === $original ) {
			return 'Ordine #%s';
		}
		return $translated;
	},
	10,
	2
);

/* la riga di chiusura "Grazie per aver usato {site_url}!" è il default
   dell'additional content di ogni mail: si sostituisce con una firma */
foreach ( array( 'customer_processing_order', 'customer_on_hold_order', 'customer_completed_order', 'customer_refunded_order', 'customer_invoice', 'customer_note', 'new_order' ) as $ch_email_id ) {
	add_filter(
		"woocommerce_email_additional_content_{$ch_email_id}",
		function ( $content ) {
			if ( false !== strpos( $content, 'bologna-creativehub.it!' ) || false !== strpos( $content, '{site_url}' ) ) {
				return 'A presto — il team di Creative Hub Bologna.';
			}
			return $content; // testo scritto a mano in admin: si rispetta
		}
	);
}

/**
 * Sovrascritture sul CSS che WooCommerce inlinea (Emogrifier: a parità di
 * selettore vince l'ultima regola, quindi basta accodare).
 *
 * Regole del brand: sentence case (i testi arrivano già così), kerning
 * stretto sui titoli, MAI radius, bordi #E3E3E3 sottili al posto delle
 * ombre.
 */
add_filter(
	'woocommerce_email_styles',
	function ( $css ) {
		$font = "-apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif";
		return $css . "
		body, #outer_wrapper { background-color: #F5F5F5 !important; }
		#wrapper { padding: 48px 0; }
		#template_header_image {
			background-color: #0A0A0A; /* il lockup azzurro è disegnato sul nero */
			/* bordo nero largo quanto quello grigio del contenitore sotto:
			   senza, la saldatura tra le due fasce mostra un dentino bianco di 1px */
			border: 1px solid #0A0A0A;
			border-bottom: 0;
			padding: 30px 40px 2px;
		}
		#template_header_image p { margin: 0; text-align: left; }
		#template_header_image img { width: 200px; height: auto; }
		.email-logo-text { display: none; }
		#template_container {
			background: #FFFFFF;
			border: 1px solid #E3E3E3;
			border-top: 0; /* si salda alla fascia nera del logo sopra */
			border-radius: 0 !important;
			box-shadow: none !important;
		}
		#template_header {
			background-color: #0A0A0A !important;
			border-radius: 0 !important;
			border-bottom: 0;
		}
		#template_header h1, #template_header h1 a {
			color: #FFFFFF !important;
			font-family: $font;
			font-size: 22px;
			font-weight: 600;
			letter-spacing: -0.4px;
			text-shadow: none !important;
			text-transform: none;
		}
		#header_wrapper { padding: 18px 40px 28px !important; }
		#body_content { background-color: #FFFFFF; }
		#body_content div, #body_content p, #body_content td, #body_content th {
			color: #0A0A0A;
			font-family: $font;
			font-size: 14px;
			line-height: 1.55;
		}
		#body_content h2, #body_content h3 {
			color: #0A0A0A !important;
			font-family: $font;
			font-weight: 600;
			letter-spacing: -0.3px;
			text-transform: none;
		}
		#body_content a, #body_content_inner a { color: #1C6FD1 !important; font-weight: 500; }
		#body_content td img {
			border: 1px solid #E3E3E3 !important;
			border-radius: 0 !important;
			display: block;
			margin: 0 0 8px !important; /* foto su riga sua, nome sotto: inline spezzava il nome attorno all'immagine */
		}
		table.td {
			border: 1px solid #E3E3E3 !important;
			border-collapse: collapse !important;
			border-radius: 0 !important;
		}
		td.td, th.td {
			border: 0 !important;
			border-bottom: 1px solid #E3E3E3 !important;
			border-radius: 0 !important;
			color: #0A0A0A !important;
			padding: 14px 16px !important;
		}
		th.td {
			color: #6B6B6B !important;
			font-size: 12px !important;
			font-weight: 600;
		}
		.order_item:last-child td.td { border-bottom: 1px solid #E3E3E3 !important; }
		.address {
			border: 1px solid #E3E3E3 !important;
			border-radius: 0 !important;
			color: #0A0A0A !important;
			font-style: normal !important; /* il corsivo di default sa di lettera commerciale */
			padding: 14px 16px;
		}
		blockquote { border-left: 2px solid #E3E3E3; margin: 0; padding-left: 14px; color: #6B6B6B; }
		#template_footer { background: transparent; }
		#template_footer #credit, #template_footer td {
			color: #6B6B6B !important;
			font-family: $font;
			font-size: 12px;
			letter-spacing: 0;
			text-transform: none;
		}
		#template_footer #credit a { color: #6B6B6B !important; }
		";
	},
	20
);
