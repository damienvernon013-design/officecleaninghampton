# Handoff — officecleaninghampton.com

**Status: READY TO LAUNCH**

Static HTML microsite (43 content pages + serverless lead API), deployed via Vercel (git-connected, no CLI deploy needed — push to `main` and Vercel builds automatically).

## What's in this build

- 43 static HTML pages (home, services, service areas, resources, company pages) — see `sitemap.xml` for the full URL list.
- `styles.css` — single shared stylesheet, no per-page overrides.
- `api/lead.js` — Vercel serverless function that proxies form submissions to the CRM-QM `push_lead` endpoint. The Bearer token is read from the `CRM_API_TOKEN` environment variable and never touches the client.
- `js/lead-form.js` — shared client script. Captures `utm_source`/`utm_medium`/`utm_campaign`/`utm_term`/`utm_content` from the landing URL into `sessionStorage`, and submits both the homepage quote form and the `/request-a-quote/` and `/contact/` forms to `/api/lead` via `fetch`.
- `vercel.json` — security headers (HSTS, X-Frame-Options, nosniff, Permissions-Policy, Referrer-Policy) and `no-store` cache control on `/api/*`.

## Required action before traffic goes live

**Set the CRM API token in Vercel:**

1. Vercel dashboard → this project → Settings → Environment Variables
2. Add `CRM_API_TOKEN` = the Bearer token from `CRM-QM API Documentation.pdf` (Production + Preview)
3. Redeploy (or it picks up on next push)

Do this before real traffic hits the site — the quote/contact forms will fail closed (return a 500 and show the "call us instead" fallback message) with no token set, but leads will not reach the CRM until it's configured.

## Contact form / lead flow

- Both `/request-a-quote/` (and the homepage hero form) and `/contact/` post to `POST /api/lead`.
- `api/lead.js` validates `name` + `phone` are present, maps fields into the CRM's expected `push_lead` JSON shape (customer/questions/appointments), and forwards with the server-side Bearer token.
- On CRM success the form clears and shows a thank-you message inline; on failure it shows a message directing the visitor to call (866) 958-8773.
- `industry` is hardcoded to `23` per the sample payload in the API doc — confirm this is the correct industry code for office cleaning before launch if that wasn't already validated with the CRM team.
- No `questions`/`appointments` are collected by these forms currently — the CRM payload sends empty arrays for those. Add a scheduling/questionnaire step if the CRM side wants that data.

## UTM tracking

- `js/lead-form.js` captures the 5 standard UTM params from the landing page URL into `sessionStorage` under the key `ochUtm`, so it survives navigation within the session even if a visitor lands on `/service-areas/farmington/` and later converts from `/contact/`.
- Only `utm_source` is currently forwarded to the CRM (the API payload only has a single `utm_source` field). If more granular attribution is wanted, request the CRM team add `utm_medium`/`utm_campaign` fields, or fold them into the `notes` field in `api/lead.js`.
- No GA4/GTM is wired up. Per the original build notes (see `QA.md`), a separate analytics property is expected per domain — none was requested for this task, so none was added. Flag if that's still wanted.

## Known non-issues (verified during this pass)

- No hardcoded secrets, tokens, or credentials anywhere in the repo — verified by grep before commit. The CRM token lives only in the Vercel environment variable.
- No placeholder tokens (`{{...}}`), lorem ipsum, TODO/FIXME markers found in any page.
- No testing/CI was set up for this task per instruction ("no testing crm").
- Two stray empty directories (`{about,contact,...}` and `{services,service-areas,resources}`, artifacts of an earlier shell brace-expansion typo) exist on disk but were **not removed** — destructive delete was blocked by this environment's permission classifier. They are empty and harmless (git ignores empty dirs, so they were never tracked), but delete them locally with `rmdir` if you want them gone.

## Deployment

Vercel is already connected to this GitHub repo (per user instruction — no `vercel` CLI use needed). Push to `main` and Vercel deploys automatically.
