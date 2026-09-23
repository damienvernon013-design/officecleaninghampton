# officecleaninghampton.com

Static HTML microsite for a commercial office cleaning business serving Hampton, MN and surrounding Cannon River Valley towns. No frontend framework, no build step — plain HTML/CSS/JS deployed to Vercel.

## Structure

- Every page is a standalone `index.html` under its route directory (e.g. `services/nightly-office-cleaning/index.html`). No templating — shared header/nav/footer markup is duplicated per page.
- `styles.css` — single global stylesheet, no per-page overrides.
- `blog/` — 24 posts under `blog/<slug>/index.html` plus a `blog/index.html` hub, same header/nav/footer/sidebar template as the rest of the site. No Article/BlogPosting schema — only the home page carries `LocalBusiness` JSON-LD.
- `api/submit-lead.js` — Vercel serverless function (Node). Proxies the quote wizard's submission to the CRM-QM `push_lead` API. Reads `CRM_API_TOKEN` from the environment; never hardcode it. Prepends a `SITE_SOURCE_TAG` ("Site: officecleaninghampton.com") into `customer.notes` since the CRM token is shared across the whole site portfolio and has no dedicated site-id field.
- `assets/js/quote-wizard.js` — multi-step quote wizard (questionnaire, industry dropdown, appointment scheduling) used on `/request-a-quote/`. Fixed CRM schema (questions, industries, time slots) — do not edit without checking the CRM's `get_lead_faq` reference first.
- `js/lead-form.js` — UTM capture only (`sessionStorage`). The home hero and `/contact/` forms are teaser forms (name/phone/sqft) that GET-submit natively to `/request-a-quote/`, where the wizard's `prefillFromQuery()` picks the values up.
- `sitemap.xml` / `robots.txt` — kept in sync manually; update `sitemap.xml` if pages are added or removed.

## Conventions

- New pages: copy an existing page's header/nav/footer block exactly rather than reinventing it — consistency across all pages is a QA requirement (see `QA.md`).
- No street address, testimonials, star ratings, or fabricated pricing/credentials anywhere in copy — this site intentionally avoids those (see `QA.md` for the full rationale).
- Phone number `(866) 958-8773` and email `ops@thequotemasters.com` must appear on every page's header/footer.
- Every page's `footer-bottom` also carries a "Built and Maintained by [Infin8Content](https://infin8content.com/)" credit line — keep it on any new page copied from an existing one.
- Meta descriptions must stay unique per page and within ~150-158 characters.

## Lead forms

`/request-a-quote/` runs the full multi-step quote wizard (`assets/js/quote-wizard.js`), which POSTs to `/api/submit-lead`. The home hero and `/contact/` forms are lightweight teaser forms that hand off to `/request-a-quote/` via a GET request; they do not call the API directly. Do not add the CRM token to any client-side file — see `HANDSOFF.md` for the required Vercel environment variable setup.

## Testing

No automated test suite for this project (static marketing site, no CRM testing per current scope). Verify changes by opening the page directly / Vercel preview deploys. Before shipping wizard changes, click through a real submission on a preview deploy — this has not been done from within an agent session since there's no browser tool available here.
