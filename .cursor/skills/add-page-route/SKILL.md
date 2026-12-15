---
name: add-page-route
description: Use when adding a new client-side page or route to the React SPA (a new lazy-loaded page, a routes/*_routes.js entry, route.jsx merge), or when a front-end URL returns the wrong page.
---

# Add a page and route

The router mirrors rent_for_me: `route.jsx` merges per-area arrays from `resources/js/routes/*_routes.js`, and Laravel sends every non-API path to `main.blade.php`.

## Steps

1. Create the page component, e.g. `resources/js/pages/<area>/index.jsx` for an area index, or `resources/js/pages/<area>/<Name>.jsx`. Use 4-space indentation and LF endings.
2. If the page belongs to an existing area, open that area file, e.g. `resources/js/routes/home_routes.js`. For a new area, create `resources/js/routes/<area>_routes.js` (snake_case).
3. Add the lazy import and the route object:
   ```js
   import { lazy, createElement } from 'react';

   const Home = lazy(() => import('@/pages/home/index'));
   const NewPage = lazy(() => import('@/pages/home/NewPage'));

   export const homeRoutes = [
       { path: '/', element: createElement(Home) },
       { path: '/new-page', element: createElement(NewPage) },
   ];
   ```
4. If you created a new area file, merge it in `resources/js/route.jsx` before the `*` route:
   ```jsx
   import { newAreaRoutes } from '@/routes/new_area_routes';
   // ...
   [...homeRoutes, ...newAreaRoutes].map(...)
   <Route path="*" element={<PageNotFound />} />
   ```
5. Laravel: `routes/web.php` already has the catch-all `Route::get('{any}', [AppController::class, 'index'])->where('any', '^(?!api(?:/|$)|up$).*')`. Do not add per-page Laravel routes, and keep `api/*` excluded.
6. Links: if the new page is reachable from the home page, stop. The home page must not link to any other internal page. Only `#anchors` and external http(s) links are allowed there.
7. Security: render data as JSX text, never with `dangerouslySetInnerHTML`, and pass data links through `utils/links.js`. If the page loads anything from a new external origin, add it to `SecurityHeaders::CSP` in `app/Http/Middleware/SecurityHeaders.php`, and check the browser console for CSP violations.
8. Verify: `npm run build`, `php artisan serve`, open the path directly and an unknown path (should show the 404 page). Run `php artisan test`.
