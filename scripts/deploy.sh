#!/usr/bin/env bash
#
# LyneFox production deploy script (Linux/macOS).
#
# Portability: this script never hardcodes an IP, host, or scanner address.
# All environment-specific values are read from .env (APP_URL, DB_*, ZAP_*).
#
# Usage:
#   ./scripts/deploy.sh
#
# Run from the repository root on a release checkout.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> LyneFox deploy: $ROOT_DIR"

if ! command -v php >/dev/null 2>&1; then
    echo "PHP is required but was not found in PATH." >&2
    exit 1
fi

if [ ! -f .env ]; then
    echo "==> Creating .env from .env.example (edit DB_* and ZAP_* before going live)"
    cp .env.example .env
    php artisan key:generate
fi

echo "==> Installing PHP dependencies"
composer install --no-dev --optimize-autoloader --no-interaction

echo "==> Running migrations"
php artisan migrate --force

echo "==> Linking storage (public assets, optional for evidence streaming)"
php artisan storage:link || true

echo "==> Installing and building front-end assets"
# A stale Vite dev marker makes Laravel load assets from localhost:5173.
rm -f public/hot
if command -v npm >/dev/null 2>&1; then
    npm ci
    npm run build
else
    echo "npm not found; ensure public/build is shipped with this release." >&2
fi

echo "==> Refreshing caches"
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
php artisan view:cache

echo "==> Done. Open the deployment host/login and check the Settings drawer (app URL, timezone, ZAP)."
