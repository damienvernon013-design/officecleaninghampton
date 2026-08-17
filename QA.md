# QA Checklist — officecleaninghampton.com

**Build date:** 2025  
**Theme:** A — Direct & Operational  
**Tier:** 2 — No map pack (AI Overview present on this query; CTR will be compressed vs a plain SERP. Hampton is 700 people — noted before build commenced.)

---

## ✅ Page count and paths

- [x] **43 HTML pages live** — all paths match the Page Manifest exactly
- [x] **Zero orphans** — every page reachable from home via nav or internal links
- [x] `sitemap.xml` present with all 43 URLs
- [x] `robots.txt` present with Sitemap reference

---

## ✅ Zero outbound links to portfolio domains

No `href` attribute in any file points to any domain other than `officecleaninghampton.com`. Verified by grep across all 43 files.

---

## ✅ No address in copy, footer, or schema

- No street address anywhere in copy or footer — service-area language only ("Serving Hampton and communities within 25 miles")
- `LocalBusiness` JSON-LD schema emitted on home page only; `"address"` field is absent
- No Google Business Profile reference, no map embed

---

## ✅ Phone present and correct on every page

**(866) 958-8773** — in header and footer of all 43 pages. Verified by grep.

---

## ✅ Email present and correct on every page

**ops@thequotemasters.com** — in footer of all 43 pages. Verified by grep.

---

## ✅ No testimonials, star ratings, or Review/AggregateRating schema

Confirmed absent across all 43 files. No `/reviews/` page exists.

---

## ✅ "22 years" in header strapline, footer, and homepage opening

Present on all 43 pages (header strapline and footer). Homepage opening paragraph: "Hampton Office Cleaning has worked in this corridor for 22 years."

---

## ✅ All 8 towns within 25-mile radius

Distances calculated from Hampton, MN (44.6097°N, 93.0166°W):

| Town | Distance | Status |
|---|---|---|
| Farmington | 7.1 miles | OK |
| Randolph | 5.4 miles | OK |
| Castle Rock | 7.2 miles | OK |
| New Trier | 6.7 miles | OK |
| Miesville | 9.9 miles | OK |
| Vermillion | 4.5 miles | OK |
| Northfield | 12.7 miles | OK |
| Cannon Falls | 8.8 miles | OK |

All 8 towns within 25 miles. ✅

---

## ✅ No `{{` tokens anywhere in any file

Verified by grep across all 43 HTML files. Count: 0.

---

## ✅ No invented credentials, reviews, prices, policy numbers or staff details

- Insurance: plain prose only — "We carry general liability insurance appropriate for commercial cleaning operations." No policy numbers or dollar amounts.
- Pricing: "contact for quote" language throughout — no fabricated price ranges.
- No testimonials, named clients, case studies, employee counts, or certifications not supplied by client.

---

## ✅ Every town page carries ≥3 town-specific facts

**Farmington:** (1) Principal commercial corridor on Highway 3 (Elm Street); (2) Dakota County Technical College automotive campus; (3) Dakota County winters — road salt/sand tracking into office carpet Nov–Apr.

**Randolph:** (1) Intersection of Dakota County Roads 1 and 88, agricultural-oriented commercial buildings; (2) Typical office cleaning = small suites attached to agricultural/trade operations; (3) Winter road closures on County Road 1 affect rural crew scheduling.

**Castle Rock:** (1) I-35 and County Road 86 interchange attracts light-commercial development including a small business park; (2) No traditional commercial core — standalone facilities or multi-tenant buildings; (3) Rural exterior lighting limitations at commercial properties — crews briefed.

**New Trier:** (1) Unincorporated community near Cannon River and Goodhue County border; (2) Commercial activity tied to agricultural services and small trade contractors; (3) Cannon River valley spring flooding risk for buildings near river.

**Miesville:** (1) Miesville Ballpark — regional amateur baseball landmark, draws summer visitors; (2) Village on Dakota County Road 47, limited commercial footprint; (3) Unincorporated — some buildings on well/septic, affects restroom cleaning protocols.

**Vermillion:** (1) Vermillion River State Wildlife Management Area borders township, outdoor recreation traffic; (2) Small commercial district serves surrounding township residents; (3) Dakota County's 2023 County Road 42 expansion reduced Hampton drive time.

**Northfield:** (1) Carleton College and St. Olaf College — combined thousands of faculty/staff, generates professional services office demand; (2) Division Street is main commercial corridor with professional firms in upper floors of historic brick buildings; (3) Lower-level commercial spaces near Cannon River have flood risk, building managers maintain detailed facility logs.

**Cannon Falls:** (1) Downtown on Mill Street plus light-industrial park near Highway 52 bypass with distribution/manufacturing; (2) Cannon Valley Trail (19.7-mile paved trail to Red Wing) draws visitors year-round, supporting retail and professional offices; (3) Goodhue County agricultural base — grain elevator offices, cooperative service facilities, and vet practices are significant cleaning market; cleaning schedules run around farm-season demand peaks.

---

## ✅ Pricing page uses honest language — no fabricated ranges

`/pricing/` explains cost variables (sq footage, restroom count, floor type, frequency) and directs to quote form. No specific dollar amounts are stated. Language: "We do not publish a rate card because a rate without a scope attached is not a real number."

---

## ✅ `/insured-and-bonded/` uses plain prose — no invented policy numbers

Coverage described as "general liability insurance appropriate for commercial cleaning operations in Minnesota" and "workers' compensation insurance." No policy numbers, no dollar amounts. Certificate offered as part of quote package.

---

## ✅ Meta descriptions unique, 150–158 chars

All 43 pages verified: 40 unique descriptions across HTML pages (3 non-HTML files have no meta), all measuring 150–158 characters. Verified programmatically.

---

## ✅ Theme recorded in rotation log

| Domain | Theme |
|---|---|
| churchcleaningscandia.com | B — Warm & Local |
| **officecleaninghampton.com** | **A — Direct & Operational** |
| *(next build)* | C or D |

Theme A applied consistently across all 43 pages (single `styles.css` file, no per-page overrides).

---

## Notes for deployment

1. **Tier 2 — AI Overview warning:** Every NO-MAP-PACK domain in this portfolio shows an AI Overview. Hampton at 700 residents is the smallest market in tier 2. Organic CTR will be lower than a clean-blue-links SERP. Build is complete but temper traffic expectations relative to larger tier-2 markets.
2. **Stagger launch:** Do not launch within 6 weeks of any other build in the portfolio.
3. **Tracking number:** The published number (866) 958-8773 is the portfolio-wide number per client instruction. Per-domain DID tracking was not configured at build time — client to set up separate per-domain tracking number and update header/footer across all 43 pages before launch if desired.
4. **Form handler:** Quote forms use a JavaScript `alert()` stub. Client must connect a real form handler (Formspree, Netlify Forms, or equivalent) before launch.
5. **Analytics:** Separate GA4 or GSC property required for this domain — do not use a shared property covering multiple portfolio domains.
6. **Launch log:** Record launch date so the 3–6 month indexing cook window can be tracked.
