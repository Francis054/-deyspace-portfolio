---
name: update-content-data
description: Use when editing portfolio content such as projects (work showcase), labs, certifications, cybersecurity focus items or services, in the data modules or the database seed data.
---

# Update content data

Content lives in two places that must stay in sync:
- Fallback modules used by React when the API is unavailable: `resources/js/data/showcase_data.js` (`DS_SETS`: `work`, `cyber`, `certs`, `labs`) and `resources/js/data/services_data.js` (`SERVICES`).
- Seed data loaded into PostgreSQL: `database/seeders/data/showcase_sets.json` and `database/seeders/data/services.json`, seeded by `database/seeders/PortfolioSeeder.php`.

## Steps

1. Get the exact content from Francis. Never invent projects, certifications, labs or Hack The Box machines/challenges. Until he supplies his Hack The Box list, leave the existing lab cards unchanged.
2. Edit the item in the fallback module, keeping its shape:
   - work items: `glyph, vis, eyebrow, title, summary, chip, tone, caps, link, w{cat, goal, built, learn, stack, links}`
   - cyber items: `glyph, eyebrow, title, summary, chip, tone, link, f{practise, tools, exercises, habit, level, term}`
   - certs/labs items: `glyph, vis, eyebrow, title, sub, summary, chip, tone, caps, link`
   - `tone` is `ok`, `wip` or `plan`; `link` is `{label, href}` or `{label: "", href: "", off: "..."}` for a placeholder.
   - services: `number, chip, title, description, meta, variant, rain`.
3. Apply the same change to the matching JSON file in `database/seeders/data/`.
4. Check they match:
   ```sh
   node -e 'import("./resources/js/data/showcase_data.js").then(m => { const j = require("fs").readFileSync("database/seeders/data/showcase_sets.json","utf8"); console.log(JSON.stringify(m.DS_SETS) === JSON.stringify(JSON.parse(j))) })'
   ```
5. Reseed: `php artisan migrate:fresh --seed` (local only; never `--force` fresh on production).
6. Link rules: internal page links in `link.href`/`links` are intentionally not rendered on the home page. Keep them in the data only if they were already there; do not add new ones expecting them to show.
7. Security: `href` values must be `https://...` or `#anchor` (never `javascript:` or `data:`), and content is plain text (no HTML markup, which React shows as text). Never put secrets, private emails or client-confidential details in the data files; they are public.
8. Verify: `npm run build`, reload `/`, check `/api/v1/projects`, `/api/v1/certifications`, `/api/v1/labs`, `/api/v1/services`, and run `php artisan test`.
