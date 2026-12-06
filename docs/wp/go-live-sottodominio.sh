#!/usr/bin/env bash
#
# GO-LIVE — sposta il WordPress di PRODUZIONE sul sottodominio, così
# l'apex bologna-creativehub.it può passare al sito nuovo su Vercel.
#
# Dopo lo spostamento del WordPress resta in piedi SOLO il negozio: il
# sito nuovo legge il catalogo dalla Store API e manda il checkout sul
# permalink del prodotto. I form non passano di qui (vanno a
# ScuolaSemplice + Sanity), quindi non c'è altro da portarsi dietro.
#
# PRIMA di lanciarlo, da hPanel (non si può fare da shell):
#   1. Siti web → Sottodomini → crea "shop" su bologna-creativehub.it
#      (crea vhost, record DNS e certificato SSL)
#   2. aspetta che https://shop.bologna-creativehub.it risponda, anche
#      con una pagina vuota: senza certificato il search-replace sotto
#      riscriverebbe gli URL verso un indirizzo che non serve ancora
#
# Uso:
#   ssh -i ~/.ssh/creativehub_hostinger -p 65002 u508062769@195.35.49.74
#   bash ~/go-live-sottodominio.sh --dry-run   # prova, non scrive
#   bash ~/go-live-sottodominio.sh             # esegue
#
# Il database è UNO SOLO per le due installazioni (u508062769_UXR81) con
# prefissi diversi — prod è `wp_`, lo staging è `stg_`. wp-cli lavora sul
# prefisso dell'installazione da cui lo lanci, quindi lo staging non
# viene mai toccato: ma non spostare questo script dentro staging/.
set -euo pipefail

SUB="shop.bologna-creativehub.it"
VECCHIO_HTTP="http://bologna-creativehub.it"
VECCHIO_HTTPS="https://bologna-creativehub.it"
NUOVO="https://${SUB}"

HOME_DIR="/home/u508062769"
ORIGINE="${HOME_DIR}/domains/bologna-creativehub.it/public_html"
DESTINAZIONE="${HOME_DIR}/domains/${SUB}/public_html"

DRY=""
[ "${1:-}" = "--dry-run" ] && DRY="--dry-run"

echo "== 1. controlli =="
[ -f "${ORIGINE}/wp-config.php" ] || { echo "KO: WordPress non trovato in ${ORIGINE}"; exit 1; }
[ -d "${DESTINAZIONE}" ] || { echo "KO: ${DESTINAZIONE} non esiste — crea prima il sottodominio da hPanel"; exit 1; }
cd "${ORIGINE}"
echo "siteurl attuale: $(wp option get siteurl --skip-plugins --skip-themes)"
echo "prodotti: $(wp post list --post_type=product --post_status=publish --format=count --skip-plugins --skip-themes)"
echo "ordini:   $(wp post list --post_type=shop_order --format=count --skip-plugins --skip-themes)"

echo "== 2. backup del database (sempre, anche in prova) =="
BACKUP="${HOME_DIR}/backup-prelive-$(date +%Y%m%d-%H%M).sql"
wp db export "${BACKUP}" --skip-plugins --skip-themes
echo "backup: ${BACKUP}"

if [ -n "${DRY}" ]; then
  echo "== 3. (prova) quante occorrenze cambierebbero =="
  wp search-replace "${VECCHIO_HTTP}" "${NUOVO}" --dry-run --skip-columns=guid --skip-plugins --skip-themes
  wp search-replace "${VECCHIO_HTTPS}" "${NUOVO}" --dry-run --skip-columns=guid --skip-plugins --skip-themes
  echo "prova finita: nessun file spostato, nessun dato scritto"
  exit 0
fi

echo "== 3. sposto i file (lo staging resta dov'è) =="
shopt -s dotglob
for f in "${ORIGINE}"/*; do
  nome="$(basename "$f")"
  [ "${nome}" = "staging" ] && continue
  mv "$f" "${DESTINAZIONE}/"
done
shopt -u dotglob
cd "${DESTINAZIONE}"

echo "== 4. riscrivo gli URL nel database (solo tabelle wp_) =="
# i guid non si toccano MAI: sono identificatori, non indirizzi da aprire
wp search-replace "${VECCHIO_HTTP}" "${NUOVO}" --skip-columns=guid --skip-plugins --skip-themes
wp search-replace "${VECCHIO_HTTPS}" "${NUOVO}" --skip-columns=guid --skip-plugins --skip-themes
wp option update siteurl "${NUOVO}" --skip-plugins --skip-themes
wp option update home "${NUOVO}" --skip-plugins --skip-themes

echo "== 5. pulizia =="
wp rewrite flush --hard --skip-plugins --skip-themes
wp cache flush --skip-plugins --skip-themes || true
# il transient del catalogo Store API tiene i vecchi permalink
wp transient delete --all --skip-plugins --skip-themes || true

echo "== 6. verifica =="
echo "siteurl: $(wp option get siteurl --skip-plugins --skip-themes)"
echo "home:    $(wp option get home --skip-plugins --skip-themes)"
curl -s -o /dev/null -w "catalogo Store API: %{http_code}\n" "${NUOVO}/wp-json/wc/store/v1/products?per_page=1"
curl -s -o /dev/null -w "carrello:           %{http_code}\n" "${NUOVO}/carrello/"
echo
echo "FATTO. Ora, fuori di qui:"
echo " - su Vercel: NEXT_PUBLIC_WC_BASE e NEXT_PUBLIC_WC_SHOP_BASE = ${NUOVO}"
echo " - in hPanel: i record DNS dell'apex e di www verso Vercel"
echo " - rollback: wp db import ${BACKUP} e i file tornano indietro con mv"
