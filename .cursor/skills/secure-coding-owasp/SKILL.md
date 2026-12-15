---
name: secure-coding-owasp
description: Use before and while changing any code in this repo (API endpoints, models, React components, config, dependencies), and when asked to run a security review. A step-by-step checklist based on the OWASP Secure Coding Practices Quick Reference Guide, tailored to Laravel 13 + React 19 + PostgreSQL.
---

# Secure coding (OWASP Secure Coding Practices)

Every change must keep these checks green. The rules are also summarised in `AGENTS.md` under "Security (OWASP Secure Coding Practices)".

## Checklist for every change

1. **Input validation (server side).** Validate every request field on the server, even if React already checks it. Use a FormRequest in `app/Http/Requests/` (see `StoreContactMessageRequest`) or `$request->validate()`, with explicit types and `max:` lengths. Use only `$request->validated()` when writing to the database, never `$request->all()`. Keep the `website` honeypot (`prohibited`) on the contact form.
2. **Mass assignment.** Every model in `app/Models/` lists `$fillable`. Never use `$guarded = []`. Fields set by the server (such as `ip_address`) are assigned in the controller, not from request input.
3. **Rate limits on writes.** Every POST/PUT/PATCH/DELETE route in `routes/api.php` needs a `throttle` middleware (the contact route uses `throttle:5,1`).
4. **API output.** Return JSON through API Resources in `app/Http/Resources/`. Do not return whole models that could expose new columns. Never expose `contact_messages` through a public endpoint.
5. **Output encoding in React.** Render data as JSX text (React escapes it). Never use `dangerouslySetInnerHTML`, `innerHTML`, `eval` or `new Function` in `resources/js`.
6. **Safe URLs.** Links from data must go through `localHref()` / `otherPage()` in `resources/js/utils/links.js` or the `/^https?:/` filter in `WhatIDo.jsx`, so `javascript:` and `data:` URLs are never rendered. External links that open a new tab use `target="_blank" rel="noopener noreferrer"`.
7. **Security headers and CSP.** `app/Http/Middleware/SecurityHeaders.php` (appended in `bootstrap/app.php`) sets the CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP and HSTS (HTTPS + production only). If you add a new external script, style, font, image or API origin, add it to `SecurityHeaders::CSP` deliberately. Do not add `'unsafe-inline'` or `'unsafe-eval'`. Do not add inline `<script>` or `style="..."` in `resources/views/main.blade.php`.
8. **CORS.** `config/cors.php` only allows `CORS_ALLOWED_ORIGINS` (default `APP_URL`), without credentials. Do not change it to `*`.
9. **Errors and logging.** Keep `APP_DEBUG=false` in production. API errors render as JSON (`bootstrap/app.php`) without stack traces. Log security-relevant events (validation failures are logged as `contact.validation_failed`) but never log passwords, tokens, or message bodies.
10. **Secrets.** Never commit `.env`, keys, tokens, passwords, or Supabase connection strings with passwords. `.env.example` holds placeholders only. Never ask Francis to paste secrets into chat.
11. **Database.** Use Eloquent or the query builder with bindings. No string-built SQL; avoid `DB::raw`/`whereRaw` with request data. Keep `jsonb` columns and migrations Postgres-friendly. In production, connect to Supabase with `DB_SSLMODE=require`.
12. **Dependencies.** After changing `composer.json` or `package.json`, run `composer audit` and `npm audit`. Fix or report every advisory. Do not add packages that are not needed.
13. **Tests.** Add PHPUnit feature tests for security behaviour you add or change. Examples: `tests/Feature/SecurityHeadersTest.php` (headers, CORS, removed routes) and `tests/Feature/Api/ContactSecurityTest.php` (validation logging, mass assignment, size limits, rate limit, no stack traces).

## Running a security review

1. `php artisan test` and `npm run build` must pass.
2. `composer audit` and `npm audit` must report no vulnerabilities.
3. Scan for secrets in the working tree and history, for example with gitleaks: `gitleaks git .` and `gitleaks dir .` (install it with `go install github.com/zricethezav/gitleaks/v8@latest` if needed).
4. Search for risky patterns:
   ```sh
   rg -n "dangerouslySetInnerHTML|innerHTML|eval\\(|new Function" resources/js
   rg -n "DB::raw|whereRaw|selectRaw|orderByRaw|DB::statement|\\$guarded" app database routes
   rg -n "target=\"_blank\"" resources/js   # every match needs rel="noopener noreferrer"
   ```
5. `php artisan route:list`: every route should be expected. Write routes need `throttle`.
6. Serve the built app (`php artisan serve`) and check the response headers with `curl -sI http://127.0.0.1:8000/`. Load the page in headless Chromium and confirm the console shows no CSP violations and the API status is `ready`.
7. Record each OWASP checklist area as Pass / Fixed / Finding (open) / Not applicable, with file:line evidence.
