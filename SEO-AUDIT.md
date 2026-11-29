# SEO Audit Report — ARN Travels (arntravels.com)

**Audited:** Sun Nov 29 2026  
**Scope:** Static site build (car/coach rental + tour packages, Virudhunagar, Tamil Nadu, India)  
**Files reviewed:** `build.mjs` (head template), `src/content.mjs` (business, vehicles, services), `src/pages.mjs` (page titles/descriptions), `docs/CONTENT-GAPS.md`, `src/components.mjs` (for icon/price/addressLine evidence)  
**Constraint:** Read-only audit. No source code was modified.

---

## Executive summary

The build pipeline emits well-formed, per-page HTML with unique titles, unique meta descriptions, self-consistent canonicals, a full Open Graph set, `application/ld+json` TravelAgency schema on every page, `lang="en-IN"`, `robots.txt` + `sitemap.xml`, self-hosted preloaded fonts, deferred JS, and a click-to-load map. Nothing third-party loads on page load.

The main gaps are: **no `og:image`** (no social preview image), **no Twitter Card tags**, and schema missing several recommended TravelAgency properties (`aggregateRating`, `priceRange`, `areaServed`, `hasOfferCatalog`, `logo`). Several pages lack Virudhunagar/location keywords in titles, and the calculator meta description is short. Multiple business facts (phones, WhatsApp, prices, social URLs, address) still need confirmation before launch per `docs/CONTENT-GAPS.md`.

---

## Quick-reference status table

| # | Audit item | Status | Priority |
|---|------------|--------|----------|
| 1 | Title tags — uniqueness, length, keyword relevance | Partial | Medium |
| 2 | Meta descriptions — uniqueness, ~150–160 chars, CTA | Partial | Medium |
| 3 | Canonical URLs — consistent with `business.url` | Pass | Low |
| 4 | Open Graph — present, missing `og:image` + Twitter Cards | Partial | High |
| 5 | Schema.org TravelAgency — present, missing recommended properties | Partial | High |
| 6 | Sitemap + `robots.txt` — present, robots references sitemap | Pass | Low |
| 7 | Lang attribute `en-IN` | Pass | Low |
| 8 | Heading hierarchy (single h1, logical h2/h3) | Pass | Low |
| 9 | Image SEO — no photos yet, decorative icons `aria-hidden` | Partial | Medium |
| 10 | Page speed — no third-party scripts, lazy map, self-hosted fonts + preload | Pass | Low |
| 11 | Mobile — viewport meta, responsive | Pass | Low |

---

## 1. Title tags

**Status: Partial**

Each of the 7 pages has a unique `<title>` within the ~60 character Google display limit, and every title includes the brand name "ARN Travels". Titles are generated from `page.title` and escaped (build.mjs:46).

Evidence (src/pages.mjs):
- `index.html`: `'ARN Travels | Car and coach rental in Virudhunagar'` (line 16) — includes brand + service + location. Strong.
- `fleet.html`: `'Fleet and rental rates | ARN Travels'` (line 93) — no location keyword ("Virudhunagar").
- `services.html`: `'Tour, business and airport packages | ARN Travels'` (line 175) — no location keyword.
- `about.html`: `'About ARN Travels | Virudhunagar'` (line 207) — brand + location, but omits "car/coach rental".
- `contact.html`: `'Contact and booking | ARN Travels, Virudhunagar'` (line 261) — strong.
- `faq.html`: `'Frequently Asked Questions | ARN Travels'` (line 334) — no location keyword.
- `calculator.html`: `'Trip Cost Calculator | ARN Travels'` (line 369) — no location keyword.

Recommendation: Add "Virudhunagar" (and where natural, "car rental" / "tour packages") to fleet, services, FAQ, and calculator titles so location-specific queries (e.g. "car rental Virudhunagar", "tour packages Virudhunagar") are better covered. Keep each under ~60 characters.

---

## 2. Meta descriptions

**Status: Partial**

Every page has a unique, escaped meta description (build.mjs:47). Most land in or near the 150–160 character sweet spot, but two are short and one runs long; several lack an explicit call-to-action.

Evidence (src/pages.mjs):
- Home (line 17): `A/C car and coach rental and tour packages from ARN Travels, Teppam East Bazaar, Virudhunagar - 626001. Open 24 hours. Online booking available.` — approx 162 chars; includes CTA ("Online booking available"). Marginally long.
- Fleet (line 94): `Compare Toyota Etios, Toyota Innova, Tempo Traveller and King Tourister: A/C vehicles with 4 + 1 to 23 + 1 seats from ARN Travels, Virudhunagar.` — approx 158 chars; good length, no strong CTA.
- Services (line 176): `Tour, day, family, historical place, education, business trip and airport packages from ARN Travels, Virudhunagar.` — approx 149 chars; good length, weak CTA.
- About (line 208): `ARN Travels is a car and coach rental company in Virudhunagar with more than 10 years of experience, serving domestic and foreign guests.` — approx 147 chars; good length, no CTA.
- Contact (line 262): `Book or enquire online, call +91 88832 99000 or message ARN Travels on WhatsApp. Teppam East Bazaar, Virudhunagar - 626001. Open 24 hours.` — approx 170 chars; includes CTA but runs over 160.
- FAQ (line 335): `Answers to common questions about booking, vehicles, rates, and travel support from ARN Travels, Virudhunagar.` — approx 131 chars; slightly short, no CTA.
- Calculator (line 370): `Estimate your trip cost based on vehicle, distance, and days — from ARN Travels, Virudhunagar.` — approx 102 chars; **too short**, no CTA.

Recommendation: Bring all descriptions into ~140–160 characters, add a clear CTA ("Book a trip", "Get a quote", "Call/WhatsApp"), and expand the calculator description. Note that descriptions containing phone numbers/addresses duplicate contact info already in schema; that's acceptable for the contact page but keep them concise elsewhere.

---

## 3. Canonical URLs

**Status: Pass**

Canonical is built from `business.url` (`https://www.arntravels.com`) plus the page file (empty string for index), so every page canonical is self-consistent and matches the preferred `www` host (build.mjs:39, 48).

Evidence:
- build.mjs:39 — `const canonical = ${business.url}/${page.file === 'index.html' ? '' : page.file}`
- build.mjs:48 — `<link rel="canonical" href="${canonical}">`

Recommendation: Keep as-is. After launch, confirm Search Console treats `https://www.arntravels.com/` (no trailing path) as the canonical homepage and that no `www`/non-`www` or HTTP/HTTPS duplicates exist.

---

## 4. Open Graph tags

**Status: Partial**

All core `og:` tags are present and populated from the page title/description and canonical (build.mjs:49–53). However, there is **no `og:image`** (so no social preview image when links are shared), no `og:image:alt`, and no Twitter Card tags.

Evidence:
- build.mjs:49 — `<meta property="og:type" content="website">`
- build.mjs:50 — `og:site_name` = business.name
- build.mjs:51 — `og:title` = page.title
- build.mjs:52 — `og:description` = page.description
- build.mjs:53 — `og:url` = canonical
- No `og:image`, `og:image:alt`, `twitter:card`, `twitter:title`, `twitter:description` anywhere in build.mjs.

Recommendation: Add to the head template:
- `<meta property="og:image" content="...">` pointing to a 1200×630 (or 1:1 square) preview image of the fleet/office.
- `<meta property="og:image:alt" content="...">` with a descriptive alt.
- Optionally `og:image:width` / `og:image:height`.
- `<meta name="twitter:card" content="summary_large_image">`, `twitter:title`, `twitter:description` (can mirror og:title/og:description).
- The image file does not exist yet; treat `og:image` as a launch blocker pending a suitable photo (see docs/CONTENT-GAPS.md §5 — no photos available yet).

---

## 5. Schema.org (JSON-LD TravelAgency)

**Status: Partial**

A single `application/ld+json` TravelAgency block is injected on every page (build.mjs:60). It covers the core local-business fields well: `name`, `url`, `email`, `telephone`, `address` (PostalAddress with `addressCountry: 'IN'`), `hasMap`, `openingHoursSpecification` (7-day, 00:00–23:59), and `sameAs` (social URLs). `telephone` is emitted as an array of the two numbers from `business.phones`.

Evidence (build.mjs:13–31, line 60):
- name (16), url (17), email (18), telephone (19), address PostalAddress with addressCountry 'IN' (20–27), hasMap (28), openingHoursSpecification (29), sameAs (30).

Missing recommended TravelAgency/local-business properties:
- `aggregateRating` — no review/rating data is structured (testimonials exist as HTML only, src/content.mjs:91–99).
- `priceRange` — no prices exist yet (every vehicle/service `rate` is `null`, content.mjs:51–67).
- `areaServed` — Virudhunagar / Tamil Nadu / neighbouring states not declared.
- `hasOfferCatalog` — vehicles and services not exposed as OfferCatalog.
- `logo` — no logo file exists (placeholder mark only, components.mjs:53–56).

Recommendation: After confirming business facts, extend the schema block in build.mjs to add `priceRange` (e.g. "$$" or a range once prices are confirmed), `areaServed` (with `place`/State or City for Tamil Nadu/Virudhunagar), `aggregateRating` (only once genuine ratings exist), `hasOfferCatalog` linking vehicles/services, and `logo` once a logo asset exists. Also consider splitting `telephone` into a primary number plus `contactPoint` entries (WhatsApp vs landline vs customer care) for richer SERP treatment.

Flagged for confirmation (docs/CONTENT-GAPS.md): real phone/WhatsApp numbers, prices, social URLs, physical address verification — all of which feed schema accuracy.

---

## 6. Sitemap + robots.txt

**Status: Pass**

Both are generated at build time (build.mjs:84–94). `robots.txt` allows all and explicitly references the sitemap. The sitemap lists all 7 pages with absolute `https://www.arntravels.com/...` locs.

Evidence:
- build.mjs:88 — `robots.txt`: `User-agent: *\nAllow: /\nSitemap: ${business.url}/sitemap.xml`
- build.mjs:89–94 — `sitemap.xml` urlset built from `pages`.

Recommendation: Keep as-is. After launch, submit the sitemap in Search Console and confirm all 7 URLs are indexed. No change-frequency/priority tags are present; that's acceptable for Google (it ignores them) but could be added if other search engines are targeted.

---

## 7. Lang attribute

**Status: Pass**

`<html lang="en-IN">` is set on every page (build.mjs:41). `en-IN` is appropriate for Indian English and matches the English-only content (no Tamil text found, docs/CONTENT-GAPS.md §9).

Recommendation: Keep as-is. If Tamil content is added later, consider `lang` on specific elements or a Tamil-language variant rather than changing the page-level attribute.

---

## 8. Heading hierarchy

**Status: Pass**

Every page has a single `<h1>` (home: "Cars and coaches from Virudhunagar", pages.mjs:23; subpages use `pageIntro` which renders an `<h1>`, components.mjs:200–207). Sections use `<h2>` with stable `id`s for `aria-labelledby`/anchor links; subsections use `<h3>` (reasons, service packages, testimonial captions are `<figcaption>`, not headings). Heading order is logical (h1 → h2 → h3) with no skipped levels.

Evidence:
- Home: h1 (23), h2s at #fleet-title (37), #services-title (58), #why-title (74), #words-title (82); h3s inside reasonsBlock (components.mjs:10) and package tiles (pages.mjs:65).
- Fleet: h1 via pageIntro (components.mjs:203), h2s #compare-title (99), #pkg-title (129), #quote-title (143).
- Services: h1 via pageIntro, h2s g-holiday (180), g-study (181), g-work (182), #temple-title (189), h3s per service (165).
- About: h1 via pageIntro, h2s #story-title (218), #why-title (227), #words-title (231).
- Contact: h1 via pageIntro, h2s #form-title (270), #direct-title (294), #visit-title (315); h3 "Follow ARN Travels" (303).
- FAQ: h1 via pageIntro, h3s per FAQ category (344) and `<summary>` per question (350).
- Calculator: h1 via pageIntro, h2 none (form uses labels); h3 "Estimated cost" (404).

One minor note: on the FAQ page, category headings are `<h3>` directly under the page `<h1>` with no `<h2>` in between — acceptable but an `<h2>` wrapper per category would be more strictly hierarchical.

Recommendation: Keep current hierarchy; optionally wrap FAQ category headings in `<h2>` for stricter h1→h2→h3 order. No action required to pass.

---

## 9. Image SEO

**Status: Partial**

There are **no photographic images on the site** yet (docs/CONTENT-GAPS.md §5 — no photos available; icons and seat graphics are used instead). All icons are inline SVGs injected with `aria-hidden="true"` and `focusable="false"` (components.mjs:12), so they are correctly hidden from assistive technology and are decorative. The favicon is an inline SVG written at build time (build.mjs:86). The seat dots use `role="img" aria-label` when labelled, else `aria-hidden` (components.mjs:120–123).

Recommendation: When photos of vehicles, drivers, and the office are obtained (with publication permission per docs/CONTENT-GAPS.md §5), add each as an `` with descriptive `alt` text (e.g. "Toyota Etios A/C car, ARN Travels fleet"), specify `width`/`height` to prevent layout shift, and consider `og:image` reuse of a hero photo (links to item 4). Do not use stock or AI images of "your" fleet (docs/CONTENT-GAPS.md §5).

---

## 10. Page speed

**Status: Pass**

No third-party scripts load on page load. The only script is self-hosted `assets/js/main.js` with `defer` (build.mjs:58). The Google Maps embed is lazy-loaded on click (contact page button `id="load-map"` with `data-src`, pages.mjs:319; map slot shows a placeholder icon until activated). Fonts are self-hosted (`assets/fonts/*.woff2`, build.mjs:74–81) with `rel="preload"` (build.mjs:55–56) and `crossorigin`; CSS is minified Tailwind output (build.mjs:96). `font-display: swap` would need to be confirmed in the compiled CSS but is standard with this stack.

Evidence:
- build.mjs:58 — `<script src="assets/js/main.js" defer></script>`
- build.mjs:55–56 — font preload links
- pages.mjs:319 — `<button ... id="load-map" data-src="..." hidden>`
- build.mjs:96 — Tailwind CLI minify

Recommendation: Keep the performance budget. After launch, run Lighthouse/WebPageTest and confirm `font-display: swap` is present in `assets/css/site.css` and that the Largest Contentful Paint is driven by text/web fonts, not a hero image once photos are added.

---

## 11. Mobile

**Status: Pass**

Viewport meta is present with `width=device-width, initial-scale=1, viewport-fit=cover` (build.mjs:44). `color-scheme light dark` is set (line 45). The design is responsive (built with Tailwind), navigation uses a popover menu with `aria-label="Main"` (components.mjs:65), and tap targets (buttons/links in header, contact band, floating WhatsApp button) are generously sized. `viewport-fit=cover` indicates safe-area consideration for notched devices.

Evidence:
- build.mjs:44 — viewport meta
- components.mjs:65–67 — nav popover with aria-label
- components.mjs:210–214 — floating WhatsApp button

Recommendation: Verify tap-target sizing (≥48×48 CSS px) and touch usability on real devices after launch. No code change indicated by this audit.

---

## Business facts to confirm before launch (flagged)

These items directly affect SEO/schema accuracy and are listed as unconfirmed in `docs/CONTENT-GAPS.md`. They should be resolved and then edited in `src/content.mjs`, followed by a rebuild:

| Item | Current state | What to confirm | SEO impact |
|------|---------------|-----------------|------------|
| WhatsApp number | `918883299000` (content.mjs:31) | That this number is on WhatsApp | Click-to-chat links, schema `contactPoint` |
| Customer care `+91 99629 91166` | Shown; not in brief | Still in use? | NAP consistency, schema |
| Landline `04562 22 66 00` | From brief, not on live site | Correct? | NAP consistency, schema `telephone` |
| Prices | All `rate: null`, "Price on request" | Rates/units for 4 vehicles + 7 packages | `priceRange`, `hasOfferCatalog`, meta descriptions |
| Social URLs | WhatsApp channel, Instagram, Facebook (content.mjs:35–39) | Live site links to different FB/IG addresses | `sameAs`, og, Twitter Cards |
| Physical address | Teppam East Bazaar, Virudhunagar - 626001 | Justdial Kooraikundu listing — second/old address? Confirm both pins point to office | `PostalAddress`, local pack ranking |
| Map | directions link + live-site embed | Both pins point to office (neither checked visually) | `hasMap`, local SEO |
| "10+ years" / driver experience | Undated / single driver vs "drivers" | Confirm figures and consent for testimonials | `aggregateRating`, E-E-A-T claims |
| Logo / photos | None available (placeholders only) | Send approved logo + real vehicle/office photos | `og:image`, schema `logo`, image alt text |
| Policies | No booking/cancellation/refund policy, no privacy notice | Publish if desired | Trust signals, not a direct ranking factor |

---

## Conclusion

**Overall: solid technical SEO foundation.** Titles, descriptions, canonicals, Open Graph core tags, schema, sitemap/robots, lang, headings, images (decorative handling), speed, and mobile are all implemented at build time with no runtime third-party dependencies. The two highest-value additions before launch are **`og:image` + Twitter Cards** and the missing **schema properties (`priceRange`, `areaServed`, `hasOfferCatalog`, `logo`, `aggregateRating`)**, all of which depend on confirming the business facts flagged above and obtaining a logo/photos.

No source code was modified during this audit. The report is intended to guide a follow-up edit pass on `src/content.mjs`, `build.mjs`, and `src/pages.mjs` once the pending business facts are confirmed.