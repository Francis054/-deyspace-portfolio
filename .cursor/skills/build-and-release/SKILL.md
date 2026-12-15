---
name: build-and-release
description: Use when building, testing, visually checking or packaging the portfolio for delivery (npm run build, php artisan test, responsive screenshots at 390/768/1440, release zip).
---

# Build and release

## Steps

1. Install and prepare:
   ```sh
   composer install
   cp .env.example .env   # first time only
   php artisan key:generate
   php artisan migrate --seed
   npm install
   ```
2. Build the front end: `npm run build`. It must finish without errors and write `public/build/manifest.json`.
3. Run the tests: `php artisan test` (PostgreSQL `deyspace_test`). All tests must pass.
4. Serve: `php artisan serve`, then check `/`, `/api/v1/projects`, `/api/v1/certifications`, `/api/v1/labs`, `/api/v1/services`.
5. Responsive checks with headless Chromium/Playwright at 390, 768 and 1440px (also 360 and 1024px if possible):
   - Compare full-page screenshots with the previous approved version; use reduced motion so the rain and decode animations do not cause noise.
   - Compare visible text and the list of `a[href]` values.
   - Open the menu (Menu button) at 390 and 768px and press Escape to close it.
   - Toggle the light theme.
6. Link rule check: every `href` on `/` must start with `#` or `http://`/`https://`.
7. Package the zip, leaving out `vendor/`, `node_modules/`, `.env`, storage logs, `.phpunit.result.cache` and `public/build/`, and keeping `.env.example`, `AGENTS.md`, `.cursor/skills/`, `database/seeders/data/` and the storage `.gitignore` files:
   ```sh
   zip -r deyspace-laravel-YYYYMMDD.zip deyspace-laravel \
     -x 'deyspace-laravel/vendor/*' 'deyspace-laravel/node_modules/*' 'deyspace-laravel/.env' \
        'deyspace-laravel/storage/logs/*.log' 'deyspace-laravel/public/build/*' \
        'deyspace-laravel/.phpunit.result.cache' 'deyspace-laravel/database/*.sqlite*'
   unzip -t deyspace-laravel-YYYYMMDD.zip
   ```
8. Confirm the zip contains no `.env`, no SQLite file and no secrets.
9. Security checks (see the `secure-coding-owasp` skill): `composer audit` and `npm audit` report no vulnerabilities; a secret scan (for example `gitleaks git .`) finds no leaks; `curl -sI` on `/` shows the security headers and CSP; the browser console shows no CSP violations. Production `.env` uses `APP_ENV=production`, `APP_DEBUG=false`, `SESSION_SECURE_COOKIE=true` and `DB_SSLMODE=require`.
