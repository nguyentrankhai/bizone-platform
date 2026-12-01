#!/usr/bin/env bash
# Build and start the whole system on Docker Desktop, one stack at a time (the Next builds are
# memory-hungry). Needs the dev containers mariadbtest (Keycloak's DB) and minio running.
set -euo pipefail
dc="$(dirname "${BASH_SOURCE[0]}")/dc.sh"
"$dc" keycloak up -d --no-recreate --wait
for stack in bizone payment-hub; do
  "$dc" "$stack" build migrate
  "$dc" "$stack" up -d --build
done

# BizOne: every start — new code may bring new permissions / reference data
"$dc" bizone run --rm seed

# Payment Hub: only while there is no partner config. Its seed rewrites VNPay / VietQR from
# .env.local and sets them Active again, undoing a partner an admin switched off.
# Re-seed on purpose: dc.sh payment-hub run --rm seed
partners="$("$dc" payment-hub exec -T db sh -c \
  'MYSQL_PWD="$MARIADB_ROOT_PASSWORD" mariadb -uroot -N -B paymentdb -e "SELECT COUNT(*) FROM partner_configs"')"
if [[ "$partners" == 0 ]]; then
  "$dc" payment-hub run --rm seed
else
  echo "Payment Hub already has $partners partner config(s): seed skipped"
fi

"$dc" storefront up -d --build
docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}' | grep -E 'NAMES|bizone|payhub'
