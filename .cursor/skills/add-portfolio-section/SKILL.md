---
name: add-portfolio-section
description: Use when adding a new section to the portfolio home page (resources/js/pages/home/index.jsx), or adding a nav/footer #anchor to a section.
---

# Add a portfolio section

Each home-page section is its own component in `resources/js/components/` and is composed in `resources/js/pages/home/index.jsx`.

Only add a section when Francis asks for it, and only with content he supplied.

## Steps

1. Create `resources/js/components/<Name>.jsx`. Follow the existing markup pattern:
   ```jsx
   export default function Name() {
       return (
           <section className="section" id="name">
               <div className="wrap">
                   <div className="section-head">
                       <h2>...</h2>
                       <p className="lede">...</p>
                   </div>
                   {/* section content */}
               </div>
           </section>
       );
   }
   ```
2. Reuse existing classes from `resources/css/app.css`. Add new CSS only if needed, and keep it consistent with the existing styles and breakpoints (1100px, 799px, 800-1100px tablet block).
3. Import the component in `resources/js/pages/home/index.jsx` and place it inside `<main>` in the requested order.
4. If it should appear in navigation, add only an in-page anchor such as `<a href="#name">Name</a>` in `Nav.jsx` or `Footer.jsx`. Never link to another internal page.
5. If the section lists projects, labs or certifications, render them through `Showcase` and put the data in the data modules / database (see the update-content-data skill).
6. Never invent Hack The Box or lab entries.
7. Security: no `dangerouslySetInnerHTML`/`innerHTML`; links from data go through `localHref()` or an `/^https?:/` filter so `javascript:` URLs never render; new-tab links use `rel="noopener noreferrer"`. New external fonts, images or scripts must be allowed in `SecurityHeaders::CSP` (no `'unsafe-inline'`).
8. Verify: `npm run build`, screenshot at 390, 768 and 1440px, and check that every `a[href]` on `/` is `#...` or `http(s)://...`.
