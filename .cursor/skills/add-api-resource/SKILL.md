---
name: add-api-resource
description: Use when adding a new read-only JSON endpoint under /api/v1, with a migration, model, API Resource, controller and feature test, and optionally wiring it into the React data flow.
---

# Add an API resource

The API lives in `routes/api.php` under the `v1` prefix. Controllers are in `app/Http/Controllers/Api/V1/`, resources in `app/Http/Resources/`.

## Steps

1. Create the model and migration: `php artisan make:model Thing -m`. Keep it Postgres-friendly: use `$table->jsonb(...)` for JSON payloads and `$table->unsignedSmallInteger('position')` for ordering.
2. Add the model to `app/Models/` with `$fillable` and `casts()` (e.g. `'payload' => 'array'`).
3. If it needs initial content, add seed data in `database/seeders/data/` and seed it from `PortfolioSeeder`, using only real content supplied by Francis.
4. Create the resource: `php artisan make:resource ThingResource`. Showcase-style sets return `{ style, top, capsLabel, items }` (see `ProjectResource`); lists return one object per row (see `ServiceResource`).
5. Create the controller: `php artisan make:controller Api/V1/ThingController` with an `index()` method that returns the resource, ordered by `position`.
6. Register the route in `routes/api.php` inside the `Route::prefix('v1')` group:
   ```php
   Route::get('things', [ThingController::class, 'index'])->name('things.index');
   ```
7. Confirm `routes/web.php` still excludes `api/*` from the SPA catch-all, and that `/api/v1/...` returns JSON 404 for unknown paths.
8. Add a PHPUnit feature test in `tests/Feature/Api/` using `RefreshDatabase`, seeding `PortfolioSeeder`, and asserting status, shape and content. Run `php artisan migrate` then `php artisan test` (tests use `deyspace_test`).
9. Security (see the `secure-coding-owasp` skill): return data only through the Resource, never whole models or private tables such as `contact_messages`. If the endpoint accepts input, validate it with a FormRequest in `app/Http/Requests/` (types and `max:` lengths, write only `validated()` data) and add a `throttle` middleware to every write route. Add tests for invalid input and the rate limit.
10. Optional front-end wiring: fetch it in `resources/js/context/PortfolioContext.jsx` with `window.axios.get('/api/v1/things')`, and add a fallback module in `resources/js/data/` so the page still renders if the request fails. Do not add visible loading or error text.
