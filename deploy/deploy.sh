#!/usr/bin/env bash
# Deploy on the VPS (GitHub Actions runs it over SSH after updating the checkout).
# Caddy is shared with the other projects: a site file that does not validate is never loaded.
set -euo pipefail

PORTFOLIO_DIR="${PORTFOLIO_DIR:-$HOME/portfolio}"
SITE="$PORTFOLIO_DIR/infra/sites/portfolio-web.caddy"
cd "$(dirname "${BASH_SOURCE[0]}")/.."

caddy() { docker exec portfolio-caddy caddy "$@" --config /etc/caddy/Caddyfile --adapter caddyfile; }

echo "→ Shared infrastructure (owned by the gastronómico repo)"
docker network inspect portfolio >/dev/null 2>&1 || {
  echo "✗ Docker network 'portfolio' not found. Deploy the shared infrastructure first."
  exit 1
}
[[ "$(docker inspect -f '{{.State.Running}}' portfolio-caddy 2>/dev/null)" == "true" ]] || {
  echo "✗ Container portfolio-caddy is not running. Deploy the shared infrastructure first."
  exit 1
}

echo "→ Build and start"
docker compose -f deploy/docker-compose.yml build
docker compose -f deploy/docker-compose.yml up -d --wait --remove-orphans

echo "→ Caddy"
backup="$(mktemp)"
trap 'rm -f "$backup"' EXIT
had_site=false
if [[ -f "$SITE" ]]; then
  cp "$SITE" "$backup"
  had_site=true
fi
install -m 644 deploy/caddy/portfolio-web.caddy "$SITE"
if ! caddy validate; then
  if $had_site; then install -m 644 "$backup" "$SITE"; else rm -f "$SITE"; fi
  echo "✗ Invalid Caddy configuration. The previous one was restored and nothing was reloaded."
  exit 1
fi
caddy reload

docker image prune -f >/dev/null
echo "✓ Deploy finished: $(git rev-parse --short HEAD)"
