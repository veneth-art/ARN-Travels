# ARN Travels — Project Roadmap & Delivery Analysis

**Project:** arntravels.com — static car/coach rental + tour packages site for Virudhunagar, Tamil Nadu  
**Prepared by:** Senior Project Manager  
**Date:** 29 November 2026  
**Status:** Site built, tested, accessible; NOT launch-ready  
**Owner roles referenced:** content owner (business), designer, developer

---

## 1. Current State Assessment

### What is built and working

- **7 pages live:** home, fleet (fleet.html), services (services.html), about (about.html), contact (contact.html), faq (faq.html), calculator (calculator.html).
- **Single source of truth:** `src/content.mjs` holds every business fact; `src/pages.mjs` builds pages; `src/components.mjs` holds shared UI; `src/styles.css` is the full design system; `src/main.js` is progressive-enhancement JS; `build.mjs` does the static build with schema.org, sitemap, robots, fonts and Tailwind minify.
- **4 vehicles:** Toyota Etios (4+1), Toyota Innova (7+1), Tempo Traveller (12+1), King Tourister (23+1) — all A/C.
- **7 packages:** tour, day, family, historical, education, business, airport.
- **Booking flow:** enquiry form hands off to WhatsApp (`wa.me`) or email (`mailto:`). Nothing is stored or sent by the site itself unless `formEndpoint` is set.
- **Accessibility:** WCAG AA target, keyboard operable, visible focus, skip link, labelled fields with text error messages, reflows at 200% text size, light/dark themes, forced-colours support, `prefers-reduced-motion` respected, map lazy-loaded on demand.
- **SEO:** schema.org, sitemap.xml, robots.txt built in. Technical foundation is solid.

### What is NOT launch-ready

Every one of the following comes straight from `docs/CONTENT-GAPS.md` (research date 28 November 2026):

- **Business facts unconfirmed:** WhatsApp number ownership, customer care number, landline, operating hours scope, social URLs (live site links differ from the brief), map pins not visually checked, second address (Justdial Kooraikundu listing) unconfirmed.
- **No confirmed prices:** All vehicle/package rates are "Price on request" / unverified placeholders. `src/content.mjs` currently carries draft rates (e.g. ₹14/km Etios, ₹34/km Tourister; "From ₹1,500–₹3,000/day" packages) that **must be treated as unconfirmed** until the content owner sends and approves real rates, minimums, driver/toll/parking rules, advance and cancellation terms.
- **No photos, no logo:** The site uses icons and seat graphics only. The sun-and-sea mark and wordmark are placeholders. No real photos of vehicles, drivers or office exist, and none may be published without permission. No stock or AI images of "your" fleet were used (and must not be).
- **No policies:** No booking, cancellation, refund or privacy notice. The form collects name, phone and trip details, so a privacy notice is required.
- **Testimonial consent unconfirmed:** 3 quotes (Renuka Devi, Regina Arun, Regan Vinnarasi) copied as published; consent to reuse not confirmed.
- **Claims unconfirmed:** "More than 10 years of experience" (footer on live site says 2022), "one driver with twenty years experience" vs "experienced drivers" on the new home page, "premium", "luxury", "affordable price", "entire destination management", "24/7 support".
- **SEO metadata gaps:** og:image, Twitter cards and missing schema properties not yet in place.

**Bottom line:** the site is technically complete, accessible and SEO-structured, but it cannot be published to arntravels.com until business facts, prices, photos, logo, policies and testimonial consent are confirmed by the content owner.

---

## 2. Launch Blocking Items (must resolve before publishing)

Referenced against `docs/CONTENT-GAPS.md` sections 1–10.

| # | Blocker | Detail (source) | Owner | Effort | Launch gate |
|---|---------|-----------------|-------|--------|-------------|
| L1 | Confirm WhatsApp number | `whatsappNumber` sends chats to +91 88832 99000. Confirm this number is on WhatsApp. (CONTENT-GAPS §2) | Content owner | Low | ✅ |
| L2 | Confirm customer care + landline | +91 99629 91166 and 04562 22 66 00 shown; neither verified against live site/brief. (CONTENT-GAPS §2) | Content owner | Low | ✅ |
| L3 | Confirm operating hours scope | "Open 24 hours, Monday to Sunday" — does this cover phones, office and trips alike? (CONTENT-GAPS §2) | Content owner | Low | ✅ |
| L4 | Confirm social URLs | Three brief links vs live site's different Facebook/Instagram addresses. (CONTENT-GAPS §2) | Content owner | Low | ✅ |
| L5 | Confirm map pins | "Get directions" brief link + live site Google embed — neither checked visually; both must point to the office. (CONTENT-GAPS §2) | Content owner + designer | Low | ✅ |
| L6 | Second address check | Justdial Kooraikundu listing may be a second/old address — confirm if it belongs to ARN Travels. (CONTENT-GAPS §1) | Content owner | Low | ✅ |
| L7 | Confirm/enter vehicle prices | 4 vehicles: rate, unit, minimum km/hours, extra charges, driver/toll/parking/fuel/permits/taxes included-or-extra, advance, payment, cancellation/refund. (CONTENT-GAPS §3) | Content owner | Medium | ✅ |
| L8 | Confirm/enter package prices | 7 packages: same detail set as vehicles. (CONTENT-GAPS §3) | Content owner | Medium | ✅ |
| L9 | Confirm fleet details | Meaning of "+1", vehicle counts per type, King Tourister make/model/years/luggage space, whether groups >23 can be served. (CONTENT-GAPS §4) | Content owner | Low | ✅ |
| L10 | Obtain real photos + logo | Logo file, vehicle photos, driver photos, office photo — with publication permission. No stock/AI of "your" fleet. (CONTENT-GAPS §5) | Content owner + designer | High | ✅ |
| L11 | Publish policies | Booking, cancellation, refund, privacy (form collects name/phone/trip details). (CONTENT-GAPS §10) | Content owner | Medium | ✅ |
| L12 | Confirm testimonial consent | 3 existing quotes genuine + consent to reuse. (CONTENT-GAPS §7) | Content owner | Low | ✅ |
| L13 | Confirm experience claims | "10+ years" vs live-site footer 2022; one driver vs experienced drivers; "premium"/"luxury"/"affordable"/"24/7 support". (CONTENT-GAPS §7) | Content owner | Low | ✅ |
| L14 | Add og:image + Twitter cards + missing schema props | SEO gaps identified in briefing. (SEO-AUDIT summary) | Developer | Medium | ✅ |
| L15 | Approve wording changes | Spelling/grammar corrections + new form labels/hints/CTAs in src/content.mjs. (CONTENT-GAPS §8) | Content owner | Low | ✅ |

**Total launch effort (excluding photo sourcing):** low-to-medium, mostly content-owner confirmation work. The hard dependency is **photo/logo sourcing with publication permission** (L10) — nothing visual can ship without it.

---

## 3. Phased Roadmap

### Phase 1 — Launch (0–4 weeks): content confirmation, photos, prices, policies, og:image

Goal: publish a truthful, complete, accessible site to arntravels.com. No new features beyond what the spec already requires.

| Item | Detail | Owner |
|------|--------|-------|
| Confirm all business facts (L1–L6, L9, L13, L15) | Update `src/content.mjs` (phones, WhatsApp, hours, social, map, fleet details, claims, wording). | Content owner + developer |
| Enter confirmed prices (L7, L8) | Add `rate` to each of 4 vehicles + 7 packages in `src/content.mjs`; appears on home, fleet, services. | Content owner |
| Source + publish photos + logo (L10) | Real logo, vehicle, driver and office photos with publication permission; alt text on every `img` (design system currently has none because there are no photos). | Content owner + designer |
| Publish policies page (L11) | Booking, cancellation, refund, privacy notice; link from footer + contact form. | Content owner |
| Confirm testimonials (L12) | Written consent for 3 quotes; keep exact wording. | Content owner |
| SEO metadata (L14) | og:image, Twitter cards, missing schema properties; sitemap/robots already built. | Developer |
| Final QA + build | Run `tests/check.mjs` (Playwright WCAG/accessibility/performance), rebuild, deploy. | Developer |

### Phase 2 — 1–3 months post-launch: design polish + direct enquiry capture

Goal: improve conversion and trust now that real photos exist.

| Item | Detail | Owner |
|------|--------|-------|
| Hero imagery | Replace placeholder hero treatment with real office/vehicle photography. | Designer |
| Price badges | Prominent "from" pricing on vehicle/package tiles once confirmed. | Designer + developer |
| Trust signals | Years-in-business badge, driver-experience line, testimonials with consent, "A/C" badges. | Designer |
| Merge/remove redundant sections | See §4 (FAQ → contact/about accordion, calculator → widget, contact band consolidation). | Developer |
| formEndpoint for direct enquiry capture | Connect form to an external service with spam protection (reCAPTCHA/honeypot); store + email enquiries instead of pure WhatsApp/mailto handoff. | Developer |
| Vehicle photos in fleet table | Per-vehicle photos alongside the seat dots. | Designer |

### Phase 3 — 3–6 months: spatial/computing + Tamil language

Goal: help customers pick the right vehicle with confidence; serve local-language users.

| Item | Detail | Owner |
|------|--------|-------|
| 3D schematic seat-map toggle | Per vehicle (Etios, Innova, Tempo, Tourister); "+1" seat tangible; 2D dot grid stays default. Extends existing seat finder. Ties to `docs/SPATIAL-COMPUTING-ANALYSIS.md` Idea 1. | Developer |
| WebAR vehicle driveway preview | King Tourister + Tempo Traveller only (size uncertainty is real); `model-viewer`, lazy-loaded on tap, 2D photo fallback. Ties to Idea 2. | Developer + designer |
| Tamil language option | Approved Tamil wording sent by content owner; add to forms, buttons, key sections. | Content owner + developer |

**Per `docs/SPATIAL-COMPUTING-ANALYSIS.md`:** build nothing spatial until real vehicle photos exist. No 8th Wall / paid platform. No temple-route 3D map or office AR wayfinding (low value, high gimmick risk).

### Phase 4 — 6–12 months: booking engine integration

Goal: move from enquiry-to-WhatsApp toward online confirmation.

| Item | Detail | Owner |
|------|--------|-------|
| Calendar availability | Vehicle availability by date; blocks dates on confirm. | Developer |
| Online payment / advance | Payment gateway integration; advance payment terms per confirmed policy. | Developer |
| Confirmed booking flow | Booking confirmation screen replacing pure WhatsApp handoff; SMS/WhatsApp confirmation message. | Developer |

---

## 4. Remove / Merge Candidates (with rationale + effort)

| Candidate | Recommendation | Rationale | Effort |
|-----------|----------------|-----------|--------|
| **FAQ page** (`faq.html`) | **Merge into Contact and/or About as an accordion; remove standalone page.** | 9 FAQs across 3 categories already exist in `src/content.mjs` (`faqItems`). A dedicated page duplicates the contact intent. An accordion on contact.html (and key items on about.html) serves the same SEO and support value with less navigation depth. | Low |
| **Standalone calculator page** (`calculator.html`) | **Convert to a widget on fleet.html and/or home; remove standalone page.** | The calculator estimates trip cost from vehicle/distance/days. It is most useful next to vehicle pricing (fleet) or the booking entry point (home). A standalone page adds a click for no added value. Keep the calculation logic; surface it inline. | Medium |
| **Repeated contact band on all 6 subpages** | **Consolidate to footer + contact page only.** | `contactBand()` appears on home, fleet, services, about, faq, calculator — 6 instances of the same "Plan your next journey" CTA. Repetition dilutes the primary CTA and adds visual noise. Keep one prominent instance in the footer and the dedicated contact section on contact.html. | Low |
| **"Services" page vs home bento** | **Consider whether `services.html` duplicates the home page bento.** | Home already renders all 7 packages as a bento grid (`services.html#${id}` links). The services page groups them (holidays/study/work) + temple panel. The grouping adds some structure, but the package tiles are the same content. Decision: keep services.html as a grouped, scannable reference with the temple panel, but de-duplicate any copy that repeats home verbatim. | Low (review only) |

---

## 5. New Section / Page Recommendations

| New item | Purpose | SEO / UX value | Effort |
|----------|---------|----------------|--------|
| **Vehicle detail pages** (one per vehicle) | Per-vehicle page with photos, specs, gallery, luggage space, model year, seat layout, "Book this vehicle" CTA. | Long-tail queries like "Tempo Traveller rental Virudhunagar", "King Tourister 23 seater rent". Better than one fleet table row. | Medium (needs photos first) |
| **Destination / temple circuit pages** | Pages for temple tours (e.g. Madurai, Rameswaram, Kanyakumari circuits) with routes, durations, darshan timings guidance, suggested vehicle. | Long-tail: "temple tour Virudhunagar", "Tamil Nadu temple tour package". Addresses the current empty temple panel. | Medium (needs route content) |
| **Booking policy / privacy page** | Standalone policies page (booking, cancellation, refund, privacy) linked from footer and contact form. | Legal requirement given form collects name/phone/trip details; trust signal. | Medium |
| **Photo gallery page** | Gallery of real vehicles, drivers, office once photos are sourced. | Supports vehicle detail pages + trust; needed before any spatial/3D work (photos precede models). | Low–Medium |
| **Customer review / ratings page** | Aggregate testimonials page with `aggregateRating` schema, linked from home/about. | Schema `aggregateRating` for SEO; social proof once consent confirmed. | Low–Medium |

---

## 6. Risks & Dependencies

| Risk | Detail | Mitigation / Owner |
|------|--------|--------------------|
| **Content owner responsiveness** | Prices, photos, logo, consent, claims all depend on one business contact. This is the **biggest launch risk**. | Set a 2-week confirmation window; send CONTENT-GAPS.md as a single checklist; escalate if no response. Owner: project manager + content owner. |
| **No dedicated developer for ongoing maintenance** | Site is static with a build step; no one is assigned to updates after launch. | Document build/deploy steps in `build.mjs` README; keep dependency surface small (no third-party scripts on load); train content owner to edit `src/content.mjs` and rebuild. |
| **formEndpoint requires external service + spam protection** | Direct enquiry capture needs a form backend, spam filtering (reCAPTCHA/honeypot), and data handling. | Defer to Phase 2; keep WhatsApp/mailto handoff as the working fallback until then. |
| **Spatial/3D requires 3D asset creation budget** | No models exist; glTF creation costs money; Indian 4G constraints favor small lazy-loaded assets. | Per `docs/SPATIAL-COMPUTING-ANALYSIS.md`: photos first, then low-poly King Tourister + Tempo Traveller models only; `model-viewer` with poster fallback; no paid platform. |
| **Photo permission risk** | Publishing vehicle/driver/office photos without permission is a legal and reputational risk. | Written publication permission before any photo goes live; no stock/AI substitutes for "your" fleet. |
| **Price volatility** | Fuel, permits, driver allowance changes could make published rates stale quickly. | Publish rates with "effective from" date + note "contact us for confirmed quote"; review quarterly. |
| **Claims substantiation** | "10+ years", "24/7 support", "premium/luxury" must be defensible if questioned. | Confirm with content owner before launch; soften wording if unconfirmed. |

---

## 7. Timeline & Milestones

| Week | Milestone | Owner(s) | Exit criteria |
|------|-----------|----------|---------------|
| W1 | Kickoff: send CONTENT-GAPS.md checklist to content owner; confirm single point of contact | Project manager | Checklist acknowledged; owner named |
| W1–W2 | Confirm all business facts (phones, WhatsApp, hours, social, map, fleet details, claims, wording) | Content owner + developer | `src/content.mjs` updated; all L1–L6, L9, L13, L15 closed |
| W2–W4 | Source + approve photos + logo with publication permission | Content owner + designer | Logo + vehicle/driver/office photos in `assets/`; alt text drafted |
| W2–W4 | Enter confirmed vehicle + package prices | Content owner | `rate` populated for all 4 vehicles + 7 packages |
| W3–W4 | Draft + publish policies page (booking, cancellation, refund, privacy) | Content owner | Policies page built; linked from footer + contact form |
| W3–W4 | Confirm testimonial consent (3 quotes) | Content owner | Written consent on file |
| W4 | Add og:image, Twitter cards, missing schema props; final QA (`tests/check.mjs`) | Developer | WCAG AA maintained; SEO metadata in place |
| W4–W5 | Build + deploy to arntravels.com | Developer | Site live; smoke test passes |
| **End of Month 1** | **LAUNCH** | All | Launch gate L1–L15 green |
| Month 2 | Phase 2: hero imagery, price badges, trust signals, formEndpoint | Designer + developer | Direct enquiry capture working; spam protection in place |
| Month 2–3 | Remove/merge: FAQ accordion, calculator widget, contact band consolidation | Developer | Fewer pages; no duplicated CTA bands |
| Month 3–6 | Phase 3: 3D seat-map toggle + WebAR (King Tourister, Tempo Traveller) + Tamil option | Developer + designer | Spatial features behind a tap; 2D fallback intact; WCAG AA maintained |
| Month 6–12 | Phase 4: calendar availability + online payment + confirmed booking flow | Developer | Bookings confirmable online; payment success/failure handled |

---

## 8. Success Metrics

| Metric | Target | How measured |
|--------|--------|--------------|
| Pages indexed by Google | All 7 pages + new policies/gallery pages indexed within 4 weeks of launch | Google Search Console coverage |
| Enquiries via WhatsApp | Baseline established in month 1; month-over-month growth | WhatsApp click tracking + business app metrics |
| Enquiries via form | After formEndpoint (Phase 2), form submissions tracked | Form service analytics |
| Page load time | Lighthouse performance score ≥ 90 on mobile; no regression after adding photos | Lighthouse / `tests/check.mjs` |
| WCAG compliance | Maintain WCAG AA; zero new critical violations after each release | `tests/check.mjs` axe/WAVE checks |
| Policy page traffic | ≥ 5% of visitors view booking/cancellation/refund/privacy before enquiring | Page-view analytics |
| Content accuracy | Zero published facts contradicted by the business post-launch | Content owner sign-off at each milestone |

---

## Notes

- This report makes **no code changes** and writes no code. All implementation remains in `src/content.mjs`, `src/pages.mjs`, `src/components.mjs`, `src/styles.css`, `src/main.js` and `build.mjs` per the existing build process (`npm run build`).
- Do not add "luxury" or "premium" features beyond the specification. Basic, functional implementations are acceptable; polish comes in Phase 2.
- All spatial/3D work is deferred until real vehicle photos exist, per `docs/SPATIAL-COMPUTING-ANALYSIS.md` final recommendation: "Build nothing spatial until real vehicle photos exist."
- Reference doc: `docs/CONTENT-GAPS.md` (the authoritative pre-launch confirmation checklist).
