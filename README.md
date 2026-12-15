# The_DeySpace portfolio (Laravel + React)

Francis Dey's portfolio, rebuilt from the static site as a Laravel + React single-page app.
The layout follows the rent_for_me project (a Laravel + Vue SPA), with React in place of Vue.

- Laravel 13 (PHP ^8.3), React 19, react-router 8, Vite 8, laravel-vite-plugin 3
- PostgreSQL for local development and tests; production can run on Supabase Postgres
- Read-only JSON API under `/api/v1` plus `POST /api/v1/contact`

## Run steps

Requirements: PHP 8.3+ with pdo_pgsql, Composer, Node 20+, PostgreSQL.

```sh
composer install
cp .env.example .env
php artisan key:generate
# create the local database first (see "PostgreSQL setup" below)
php artisan migrate --seed
npm install
npm run build        # or: npm run dev
php artisan serve    # http://127.0.0.1:8000
```

## PostgreSQL setup (local, Kali/Debian)

```sh
sudo apt update
sudo apt install -y postgresql php-pgsql
sudo pg_ctlcluster 17 main start          # or: sudo service postgresql start
sudo -u postgres psql -c "CREATE ROLE deyspace LOGIN CREATEDB;"
sudo -u postgres psql -c "CREATE DATABASE deyspace OWNER deyspace;"
sudo -u postgres psql -c "CREATE DATABASE deyspace_test OWNER deyspace;"
```

`.env.example` leaves `DB_PASSWORD` blank. On a local machine you can either give the role a
password (`sudo -u postgres psql -c "\\password deyspace"`) and put it in your own `.env`, or allow
passwordless local connections for this role by adding these lines at the top of
`/etc/postgresql/17/main/pg_hba.conf` and reloading PostgreSQL:

```
host    deyspace,deyspace_test    deyspace    127.0.0.1/32    trust
```

Never commit a real password. `.env` is git-ignored.

Tests run against `deyspace_test` (set in `phpunit.xml`):

```sh
php artisan test
```

## Deploying with Supabase

1. Create a project at https://supabase.com.
2. Open Project Settings > Database and copy the connection string (session pooler).
3. In the production `.env`, set `DB_CONNECTION=pgsql`, `DB_URL=<connection string>` and `DB_SSLMODE=require`.
   The session pooler uses host `aws-0-<region>.pooler.supabase.com`, port 5432, user `postgres.<project-ref>`.
   The transaction pooler uses port 6543 and is fine for queries, but not for migrations.
4. Run `php artisan migrate --seed --force` through the session pooler (port 5432) or a direct connection.
5. Build the front end with `npm ci && npm run build`.

`.env.example` has a commented Supabase block with placeholders only. The Supabase JS SDK is not used.

## API

| Method | Path | Description |
| --- | --- | --- |
| GET | /api/v1/projects | Work showcase set: {style, top, capsLabel, items} |
| GET | /api/v1/certifications | Certifications showcase set |
| GET | /api/v1/labs | Labs showcase set (the existing lab cards, unchanged) |
| GET | /api/v1/services | Services cards |
| POST | /api/v1/contact | Store a contact message (email, message, optional name, honeypot `website`); 201; throttled to 5/min per IP; no email is sent |

The React app loads the static data modules first and then replaces them with the API data.
If the API fails, the static data stays on screen, so the page looks the same either way.

## Front-end layout

```
resources/js/
├── app.jsx                 entry: imports bootstrap, mounts the router on #app
├── bootstrap.js            axios global with X-Requested-With
├── route.jsx               merges area route arrays, ends with the "*" 404 route
├── routes/home_routes.js   home area routes (lazy-loaded)
├── pages/home/index.jsx    home page: composes the section components
├── pages/PageNotFound.jsx  404 page
├── components/             Nav, About, Services, Work, Cybersecurity, Certifications, Labs, Contact, Footer, Showcase, Rain
├── context/PortfolioContext.jsx  API fetch + fallback state
├── data/                   showcase_data.js, services_data.js (fallbacks, copied from the static site)
└── utils/links.js          home-page link rules
```

## Legacy pages

The old unlinked pages (projects/*, blog/*, ai-automation.html, maxim-nyansa.html) are kept in
`public/legacy/` with their css, js and assets. Nothing on the home page links to them.

## Hard rules

- The home page never links to another page inside the portfolio. Only `#anchor` links and external http(s) links are allowed.
- Never invent Hack The Box or lab content. The lab cards stay as they are until Francis supplies his real list.
- Keep the current wording and look of the page.
