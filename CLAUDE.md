# officecleaninghampton.com

Static HTML microsite for a commercial office cleaning business serving Hampton, MN and surrounding Cannon River Valley towns. No frontend framework, no build step — plain HTML/CSS/JS deployed to Vercel.

## Structure

- Every page is a standalone `index.html` under its route directory (e.g. `services/nightly-office-cleaning/index.html`). No templating — shared header/nav/footer markup is duplicated per page.
- `styles.css` — single global stylesheet, no per-page overrides.
- `api/lead.js` — Vercel serverless function (Node). Proxies lead form submissions to the CRM-QM `push_lead` API. Reads `CRM_API_TOKEN` from the environment; never hardcode it.
- `js/lead-form.js` — client-side UTM capture + form submission, shared by the homepage, `/request-a-quote/`, and `/contact/` forms.
- `sitemap.xml` / `robots.txt` — kept in sync manually; update `sitemap.xml` if pages are added or removed.

## Conventions

- New pages: copy an existing page's header/nav/footer block exactly rather than reinventing it — consistency across all pages is a QA requirement (see `QA.md`).
- No street address, testimonials, star ratings, or fabricated pricing/credentials anywhere in copy — this site intentionally avoids those (see `QA.md` for the full rationale).
- Phone number `(866) 958-8773` and email `ops@thequotemasters.com` must appear on every page's header/footer.
- Meta descriptions must stay unique per page and within ~150-158 characters.

## Lead forms

Both quote forms (homepage hero + `/request-a-quote/`) and the `/contact/` form POST to `/api/lead`, which forwards to the CRM with the server-held Bearer token. Do not add the CRM token to any client-side file — see `HANDSOFF.md` for the required Vercel environment variable setup.

## Testing

No automated test suite for this project (static marketing site, no CRM testing per current scope). Verify changes by opening the page directly / Vercel preview deploys.
