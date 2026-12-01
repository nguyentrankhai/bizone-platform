#!/usr/bin/env bash
# docker compose with the right files for one stack: dc.sh <bizone|payment-hub|storefront|keycloak> <compose args…>
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
stack="${1:?stack: bizone | payment-hub | storefront | keycloak}"
shift
compose=(docker compose --env-file "$root/.env.development")
case "$stack" in
  bizone | payment-hub)
    exec "${compose[@]}" -f "$root/source/$stack/docker-compose.yml" -f "$root/docker/local/$stack.yml" "$@" ;;
  storefront) exec "${compose[@]}" -f "$root/docker/local/storefront.yml" "$@" ;;
  keycloak) exec "${compose[@]}" -f "$root/docker-compose.keycloak.yml" "$@" ;;
  *) echo "Unknown stack: $stack" >&2; exit 1 ;;
esac
