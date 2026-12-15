# LyneFox production deploy script (Windows / PowerShell).
#
# Portability: no IP, host, or scanner address is hardcoded. All
# environment-specific values come from .env (APP_URL, DB_*, ZAP_*).
#
# Usage (from the repository root):
#   powershell -ExecutionPolicy Bypass -File .\scripts\deploy.ps1

$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

Write-Host "==> LyneFox deploy: $root"

if (-not (Get-Command php -ErrorAction SilentlyContinue)) {
    throw 'PHP is required but was not found in PATH.'
}

if (-not (Test-Path '.env')) {
    Write-Host '==> Creating .env from .env.example (edit DB_* and ZAP_* before going live)'
    Copy-Item '.env.example' '.env'
    php artisan key:generate
}

Write-Host '==> Installing PHP dependencies'
composer install --no-dev --optimize-autoloader --no-interaction

Write-Host '==> Running migrations'
php artisan migrate --force

Write-Host '==> Linking storage (public assets, optional for evidence streaming)'
php artisan storage:link

Write-Host '==> Installing and building front-end assets'
# A stale Vite dev marker makes Laravel load assets from localhost:5173.
Remove-Item 'public/hot' -Force -ErrorAction SilentlyContinue
if (Get-Command npm -ErrorAction SilentlyContinue) {
    npm ci
    npm run build
} else {
    Write-Warning 'npm not found; ensure public/build is shipped with this release.'
}

Write-Host '==> Refreshing caches'
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
php artisan view:cache

Write-Host '==> Done. Open the deployment host/login and check the Settings drawer (app URL, timezone, ZAP).'
