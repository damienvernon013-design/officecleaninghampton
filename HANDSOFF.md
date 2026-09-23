# Handoff — officecleaninghampton.com

**Status: READY TO LAUNCH (pending CRM token + live wizard test)**

Static HTML microsite (43 content pages + 25 blog pages + serverless lead API), deployed via Vercel (git-connected, no CLI deploy needed — push to `main` and Vercel builds automatically).

## What's in this build

- 43 static core content pages (home, services, service areas, resources, company pages) — see `sitemap.xml` for the full URL list.
- `blog/` — 24 blog posts plus a `blog/index.html` hub, linked from the site nav (`Blog`, between FAQ and Get a Quote) and included in `sitemap.xml`.
- `styles.css` — single shared stylesheet, no per-page overrides. Includes the quote-wizard CSS block (`.wiz-*` classes) and blog card styles (`.blog-grid`/`.blog-card`).
- `assets/js/quote-wizard.js` — multi-step CRM quote wizard (questionnaire, industry picker, appointment scheduling) used on `/request-a-quote/`.
- `api/submit-lead.js` — Vercel serverless function that proxies the wizard's submission to the CRM-QM `push_lead` endpoint. The Bearer token is read from the `CRM_API_TOKEN` environment variable and never touches the client. Tags every lead's notes with `Site: officecleaninghampton.com` for attribution, since the CRM token is shared across the wider site portfolio.
- `js/lead-form.js` — UTM capture only. The home hero and `/contact/` pages use short teaser forms (name/phone/sqft) that GET-submit to `/request-a-quote/`, where the wizard prefills step 1 from the query string.
- `vercel.json` — security headers (HSTS, X-Frame-Options, nosniff, Permissions-Policy, Referrer-Policy) and `no-store` cache control on `/api/*`.
- Every page's footer carries a "Built and Maintained by [Infin8Content](https://infin8content.com/)" credit line.

## Required action before traffic goes live

**Set the CRM API token in Vercel:**

1. Vercel dashboard → this project → Settings → Environment Variables
2. Add `CRM_API_TOKEN` = the Bearer token from `CRM-QM API Documentation.pdf` (Production + Preview)
3. Redeploy (or it picks up on next push)

Do this before real traffic hits the site — the wizard will fail closed (return a 500 and show the "call us instead" fallback message) with no token set, but leads will not reach the CRM until it's configured.

**Click through a real submission on a preview deploy before launch.** This was not done from within the agent session that built the wizard (no browser tool available there) — verify the full flow end to end, including a real appointment date/time, before relying on it for live leads.

## Quote wizard / lead flow

- `/request-a-quote/` runs the full wizard: cleaning frequency, current situation, service-quality rating, timing preference, number of companies to meet, appointment scheduling (Mon–Fri, 2+ days out, 90-minute minimum gap between same-day slots), facility details (including an industry dropdown), and a review/confirm step.
- The wizard POSTs to `/api/submit-lead`, which validates the payload server-side and forwards it to the CRM with the server-side Bearer token.
- The home hero and `/contact/` forms are teaser forms only — they don't call the API. They GET-submit to `/request-a-quote/?name=&phone=&sqft=`, and the wizard's `prefillFromQuery()` fills in step 1 automatically.
- `industry` is now a full dropdown (43 options) rather than hardcoded, selected by the visitor in the wizard's details step.
- `SITE_SOURCE_TAG` (`Site: officecleaninghampton.com`) is prepended to `customer.notes` on every submission for CRM lead attribution, since `CRM_API_TOKEN` is shared across the portfolio.

## UTM tracking

- `js/lead-form.js` captures the 5 standard UTM params from the landing page URL into `sessionStorage` under the key `ochUtm`. The wizard itself also captures UTM params independently under `qm_utm_params` and forwards `utm_source` to the CRM.
- No GA4/GTM is wired up. A separate analytics property is expected per domain per the original build notes (see `QA.md`) — none was requested for this task, so none was added.

## Known non-issues (verified during this pass)

- No hardcoded secrets, tokens, or credentials anywhere in the repo — verified by grep before commit. The CRM token lives only in the Vercel environment variable.
- No placeholder tokens (`{{...}}`), lorem ipsum, TODO/FIXME markers found in any page.
- `node --check` passes on `assets/js/quote-wizard.js`, `api/submit-lead.js`, and `js/lead-form.js`.
- All 24 blog posts + hub verified locally (`python3 -m http.server` + curl/grep) for correct rendering and working internal links.
- No leftover branding/values from the reference site this wizard was ported from (Hopkins, MN) — grepped for `Quote Masters`, `commercialcleaninghopkins`, `55343` before shipping.
- Two stray empty directories from an earlier shell brace-expansion typo may still exist on disk (harmless, untracked by git) — delete locally with `rmdir` if you want them gone.

## Deployment

Vercel is already connected to this GitHub repo (per user instruction — no `vercel` CLI use needed). Push to `main` and Vercel deploys automatically.
