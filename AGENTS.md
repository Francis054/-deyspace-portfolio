# AGENTS.md - The_DeySpace portfolio (Laravel + React)

Guidance for coding agents (Cursor, Claude Code, Codex and others) working on this project.
The structure follows the rent_for_me repo (Laravel + Vue SPA), rewritten with React.

## Stack

| Tool | Version |
| --- | --- |
| PHP | ^8.3 (built on 8.4) |
| Laravel | 13.x (framework 13.46) |
| React / react-dom | 19.3 |
| react-router | 8.5 (import from 'react-router', not 'react-router-dom') |
| Vite | 8.4 |
| laravel-vite-plugin | 3.2 |
| @vitejs/plugin-react | 6.3 |
| axios | 1.x (global `window.axios` from bootstrap.js) |
| Database | PostgreSQL (local dev + tests), Supabase Postgres in production |

## Folder layout

- `resources/views/main.blade.php`: minimal HTML shell (title, viewport, @vite CSS, `<div id="app">`, @vite JS).
- `routes/web.php`: one catch-all route to `AppController@index`, which returns `view('main')`. It excludes `api/*` and `up`.
- `routes/api.php`: JSON API under `/api/v1`.
- `resources/js/app.jsx`: imports `./bootstrap`, creates the React root, wraps `AppRoutes` in `BrowserRouter`, mounts on `#app`.
- `resources/js/bootstrap.js`: sets `window.axios` with the `X-Requested-With: XMLHttpRequest` header.
- `resources/js/route.jsx`: spreads the per-area arrays (`homeRoutes` from `routes/home_routes.js`) and ends with a `*` route that lazy-loads `pages/PageNotFound`.
- `resources/js/routes/*_routes.js`: snake_case file names, one per area. Pages are lazy-loaded with `lazy(() => import(...))`; `route.jsx` wraps them in `Suspense`.
- `resources/js/pages/<area>/index.jsx`: area index page. `resources/js/pages/home/index.jsx` composes the sections.
- `resources/js/components/`: one component per home-page section (Nav, About, Services, WhatIDo, Certifications, Contact, Footer) plus shared Showcase and Rain.
- `resources/js/context/PortfolioContext.jsx`: fetches the API and holds loading/error state and fallback data.
- `resources/js/data/`: `showcase_data.js` and `services_data.js`, the fallback content copied from the static site.
- `resources/js/utils/links.js`: link rules (`localHref`, `otherPage`).
- `resources/css/app.css`: the static site's `site.css`, unchanged.
- `app/Http/Controllers/Api/V1/`, `app/Http/Resources/`, `app/Models/`, `database/migrations/`, `database/seeders/` (seed data in `database/seeders/data/*.json`).
- `public/assets/`: images and fonts. `public/legacy/`: old unlinked pages, never linked from the home page.
- `@` is a Vite alias for `/resources/js`.
- There are no client or admin areas. Do not add dashboards.

## Data flow

1. `PortfolioProvider` starts with the fallback modules (`DS_SETS`, `SERVICES`), so the first render matches the static site.
2. It calls `window.axios.get('/api/v1/projects' | '/certifications' | '/labs' | '/services')`.
3. Valid responses replace the matching fallback set (projects -> work, certifications -> certs, labs -> labs, services).
4. Failed requests keep the fallback. `status` ('loading' | 'ready' | 'error') and `errors` are exposed only as `data-api-status` / `data-api-errors` attributes, never as visible text.
5. The contact form POSTs to `/api/v1/contact` with axios. Its status messages are the original static-site wording.

## API

- GET `/api/v1/projects`, `/api/v1/certifications`, `/api/v1/labs`: `{ data: { style, top, capsLabel, items } }` through API Resources.
- GET `/api/v1/services`: `{ data: [ { number, chip, title, description, meta, variant, rain } ] }`.
- POST `/api/v1/contact` (validated by `App\Http\Requests\StoreContactMessageRequest`, which logs failures without the submitted values): `email` and `message` (min 8) required, `name` optional (the form has no name field), `website` is the honeypot and must be empty. Stores in `contact_messages`, returns 201, `throttle:5,1`, sends no email.

## Run and build

```sh
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
npm install
npm run build        # or npm run dev
php artisan serve
php artisan test     # PHPUnit, runs on the deyspace_test Postgres database
```

## PostgreSQL setup (local, Kali/Debian)

```sh
sudo apt update && sudo apt install -y postgresql php-pgsql
sudo pg_ctlcluster 17 main start
sudo -u postgres psql -c "CREATE ROLE deyspace LOGIN CREATEDB;"
sudo -u postgres psql -c "CREATE DATABASE deyspace OWNER deyspace;"
sudo -u postgres psql -c "CREATE DATABASE deyspace_test OWNER deyspace;"
```

`DB_PASSWORD` is blank in `.env.example`. Either set a local password in your own `.env`, or allow local trust
auth for the role in `pg_hba.conf`. Keep migrations Postgres-friendly (use `jsonb` for JSON columns). Never commit real passwords.

## Deploying with Supabase

1. Create a Supabase project.
2. Copy the connection string from Project Settings > Database.
3. Set `DB_CONNECTION=pgsql`, `DB_URL=<connection string>`, `DB_SSLMODE=require` in the production `.env`.
   Session pooler: `aws-0-<region>.pooler.supabase.com:5432`, user `postgres.<project-ref>`. Transaction pooler: port 6543.
4. Run `php artisan migrate --seed --force` through the session pooler or a direct connection (not the transaction pooler).

Do not add the Supabase JS SDK or any real keys.

## Hard rules

1. **The home page never links to another page inside the portfolio.** Only in-page `#anchor` links and external `http(s)` links are allowed. Links in the data that point to other site pages (e.g. `/projects/...`) are dropped by `otherPage()`/`localHref()`; keep that logic.
2. **Never invent Hack The Box or lab content.** Lab and Hack The Box content now lives in the What I do section (resources/js/components/WhatIDo.jsx, content in resources/js/data/what_i_do_data.js). Only use lab content Francis has supplied, and do not publish Hack The Box machine solutions.
3. Design and content changes follow Francis's requests. Keep the green Kali-inspired identity, fonts and existing CSS variables, and check layouts at 360, 390, 768, 1024 and 1440px.
4. Follow `.editorconfig`: UTF-8, LF line endings, 4-space indentation, final newline, trimmed trailing whitespace, 2-space indentation for YAML.
5. Never ask for or commit tokens, passwords or keys.

## Security (OWASP Secure Coding Practices)

Every change must follow these rules. The full checklist and review steps are in the `secure-coding-owasp` skill.

1. Validate all input on the server with a FormRequest (`app/Http/Requests/`) or `$request->validate()`, with types and `max:` lengths. Write only `validated()` data, and keep the contact honeypot.
2. Models use `$fillable`; never `$guarded = []`. Server-set fields (such as `ip_address`) are not taken from input.
3. Every write route has a `throttle` middleware. Return API data through Resources; never expose `contact_messages` publicly.
4. No `dangerouslySetInnerHTML`, `innerHTML` or `eval` in React. Links from data go through `utils/links.js` (http(s) and `#` only); new-tab links use `rel="noopener noreferrer"`.
5. `app/Http/Middleware/SecurityHeaders.php` sets the CSP and other security headers on every response. Add new external origins to `SecurityHeaders::CSP` on purpose; never add `'unsafe-inline'` or `'unsafe-eval'`.
6. CORS (`config/cors.php`) allows only `CORS_ALLOWED_ORIGINS` (default `APP_URL`), without credentials.
7. Production runs with `APP_ENV=production`, `APP_DEBUG=false`, `SESSION_SECURE_COOKIE=true` and `DB_SSLMODE=require`. Errors never show stack traces; logs never contain secrets or message bodies.
8. Use Eloquent or the query builder with bindings; no SQL built from request data.
9. Run `composer audit` and `npm audit` after dependency changes, and add tests for security behaviour (`tests/Feature/SecurityHeadersTest.php`, `tests/Feature/Api/ContactSecurityTest.php`).

## Skills

Step-by-step guides live in `.cursor/skills/`:
- `add-page-route`: add a lazy-loaded page and route.
- `add-portfolio-section`: add a home-page section component with an `#anchor`.
- `update-content-data`: edit projects, labs, certifications and services content.
- `add-api-resource`: add a read-only API endpoint with a Resource.
- `build-and-release`: build, test, check responsive layouts and package the zip.
- `secure-coding-owasp`: OWASP Secure Coding Practices checklist for every change, and how to run a security review.
