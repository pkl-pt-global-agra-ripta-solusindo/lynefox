# 09 — Deployment Workflow

LyneFox is portable: the same source and build can be deployed to any server or IP by changing `.env` and running the setup script. No source edits, no hardcoded hosts.

## Prerequisites

| Dependency | Minimum                                                   |
| ---------- | --------------------------------------------------------- |
| PHP        | 8.3 (with `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`) |
| Composer   | 2.x                                                       |
| Node.js    | 20+                                                       |
| MySQL      | 8.0 (or MariaDB 10.6+)                                    |
| Web server | nginx or Apache + PHP-FPM                                 |
| OWASP ZAP  | reachable over HTTP(S)                                    |

## First-Time Deployment

```mermaid
flowchart TD
    A["Clone repository"] --> B["composer install --no-dev --optimize-autoloader"]
    B --> C["cp .env.example .env"]
    C --> D["php artisan key:generate"]
    D --> E["Edit .env:<br/>DB_* · ZAP_URL · ZAP_API_KEY · APP_TIMEZONE<br/>(APP_URL optional/auto-detect)"]
    E --> F["Create database"]
    F --> G["php artisan migrate --force"]
    G --> H["php artisan storage:link"]
    H --> I["npm ci && npm run build"]
    I --> J["php artisan config:cache route:cache view:cache"]
    J --> K["Set web root to /public"]
    K --> L["Health check: open APP_URL/login"]
```

### One-Command Setup (development)

```bash
composer setup
```

This runs install → `.env` copy → key generation → migration → `npm install` → `npm run build`.

### Automated deploy

```bash
# Linux / macOS
./scripts/deploy.sh

# Windows
powershell -ExecutionPolicy Bypass -File .\scripts\deploy.ps1
```

Both scripts read every environment value from `.env` and never embed a host or IP.

### Manual production sequence

```bash
# 1. Dependencies (no dev packages)
composer install --no-dev --optimize-autoloader

# 2. Environment
cp .env.example .env
php artisan key:generate

# 3. Edit .env (see table below)
#    APP_ENV=production
#    APP_DEBUG=false
#    APP_URL is optional: leave empty to auto-detect the request host
#    DB_* and ZAP_* for this host

# 4. Database
php artisan migrate --force

# 5. Evidence storage symlink (required for downloads)
php artisan storage:link

# 6. Front-end build
npm ci
npm run build

# 7. Optimise
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## Environment Variables

| Variable         | Deployment-specific? | Notes                                                 |
| ---------------- | :------------------: | ----------------------------------------------------- |
| `APP_NAME`       |       optional       | Display name (`LyneFox`)                              |
| `APP_VERSION`    |       optional       | Shown in UI                                           |
| `APP_ENV`        |       **yes**        | `production` on servers                               |
| `APP_DEBUG`      |       **yes**        | `false` in production                                 |
| `APP_URL`        |       optional       | Leave empty to auto-detect the request host/IP/domain |
| `APP_TIMEZONE`   |       optional       | Default `Asia/Jakarta`                                |
| `DB_*`           |       **yes**        | Database host/name/user                               |
| `ZAP_URL`        |       **yes**        | Scanner host for this environment                     |
| `ZAP_API_KEY`    |       **yes**        | Scanner key                                           |
| `SEED_DEMO_DATA` |       **yes**        | `false` for real deployment                           |
| `SESSION_DRIVER` |       optional       | `database` by default                                 |

## Portability Contract

```mermaid
flowchart LR
    S["Same source + build"] --> E1[".env A<br/>APP_URL empty<br/>ZAP_URL=10.0.0.20:8080"]
    S --> E2[".env B<br/>APP_URL empty<br/>ZAP_URL=192.168.1.60:8080"]
    S --> E3[".env C<br/>APP_URL empty<br/>ZAP_URL=zap.internal:8080"]
    E1 --> R["Runs unchanged"]
    E2 --> R
    E3 --> R
```

- The front end uses **relative URLs** (`/login`, `/targets`, `/api/...`), so it never embeds an origin.
- Laravel derives generated URLs from the incoming request when `APP_URL` is empty or still loopback.
- `public/storage` URLs are relative (`/storage`) so they follow the current host.
- ZAP is reached server-side via `config('services.zap.url')`.
- No `.env` value is committed; `.env.example` documents every key.
- `scripts/deploy.*` removes a stale `public/hot` file so a copied dev checkout cannot serve assets from `localhost:5173`.

## Updating an Existing Deployment

```bash
git pull
composer install --no-dev --optimize-autoloader
php artisan migrate --force
npm ci && npm run build
php artisan optimize:clear
php artisan config:cache && php artisan route:cache && php artisan view:cache
```

## Database Seeding

```bash
# Accounts + scan profiles only (production-safe)
php artisan db:seed

# Demo dataset for evaluation / PKL
SEED_DEMO_DATA=true php artisan db:seed
```

With `SEED_DEMO_DATA=false` (default in `.env.example`), only the three administrator accounts and scan profiles are created.

## Web Server Notes

```mermaid
flowchart TD
    A["nginx / Apache"] --> B["DocumentRoot = /path/to/lynefox/public"]
    B --> C["PHP-FPM handles index.php"]
    B --> D["/storage → storage/app/public (via storage:link)"]
    B --> E["/build → public/build (Vite assets)"]
```

- Point the virtual host at `public/`, never the repository root.
- `php artisan storage:link` makes the storage directory reachable for any public-disk assets and is part of the standard setup; evidence itself is streamed through an authenticated route.
- Ensure `storage/` and `bootstrap/cache/` are writable by the web user.

## Health Checks

| Check                           | Expected                                |
| ------------------------------- | --------------------------------------- |
| `GET {APP_URL}/login`           | 200, login page                         |
| Login with a seeded account     | Dashboard loads                         |
| Settings drawer                 | Shows correct timezone and ZAP endpoint |
| Start scan on a verified target | Progress increases                      |
| Upload evidence                 | Review shows file + SHA-256             |

## Rollback

```bash
php artisan migrate:rollback --step=1   # only if the last migration must be undone
git checkout <previous-tag>
composer install --no-dev --optimize-autoloader
npm ci && npm run build
php artisan optimize:clear
```

Always back up the database before running migrations in production.

## Security Hardening Checklist

- [ ] `APP_DEBUG=false`, `APP_ENV=production`
- [ ] HTTPS enforced at the web server
- [ ] `ZAP_API_KEY` set and not exposed to the browser
- [ ] Least-privilege database user
- [ ] `storage/` and `.env` not web-accessible
- [ ] `php artisan config:cache` after every `.env` change
- [ ] Session driver `database`, secure cookie flags
- [ ] Regular backups of DB + `storage/app/public`
