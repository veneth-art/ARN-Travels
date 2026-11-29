# Content Confirmation Checklist — ARN Travels

**Purpose:** Send this single checklist to the business/content owner. Every item here directly affects what publishes to `arntravels.com`. Confirm each item, then edits go into `src/content.mjs` followed by `npm run build`.

**Research date:** 28 November 2026 (see `docs/CONTENT-GAPS.md` for full detail)

---

## 1. Contact details (affects every booking)

| # | Item | What the site shows now | Confirm / correct value |
|---|------|------------------------|-------------------------|
| C1 | WhatsApp number | Sends chats to `+91 88832 99000` (`whatsappNumber: '918883299000'`) | Is this number active on WhatsApp? Yes / No → correct number: _________ |
| C2 | Mobile | `+91 88832 99000` | Correct? Yes / No → _________ |
| C3 | Landline | `04562 22 66 00` | Correct? Yes / No → _________ |
| C4 | Customer care | `+91 99629 91166` | Still in use? Yes / No → _________ |
| C5 | Email | `arntravelsho@gmail.com` | Correct? Yes / No → _________ |
| C6 | Office address | Teppam East Bazaar, Virudhunagar - 626001, Tamil Nadu | Correct? Yes / No → _________ |
| C7 | Second address | Justdial lists "A R N Travels in Kooraikundu, Virudhunagar" | Is this yours? Is it a second/old address? Yes / No → _________ |
| C8 | Map pins | "Get directions" + "Show map here" (Google embed) | Do both pins point to the office? Yes / No → _________ |
| C9 | Operating hours | "Open 24 hours, Monday to Sunday" | Does this cover phones, office, and trips alike? Yes / No → clarify: _________ |

---

## 2. Prices (all currently "Price on request" — commercial dead-ends)

For each of the **4 vehicles** and **7 packages**, confirm:

| Field | What to confirm |
|-------|-----------------|
| Rate & unit | e.g. ₹14 per km, ₹18 per km, From ₹2,500 per day, From ₹1,500 per trip |
| Minimum | km/day or hours (e.g. minimum 200 km/day) |
| Extra charges | extra km/hr rate, if any |
| Included / extra | driver allowance, toll, parking, fuel, permits, taxes — which are included vs extra |
| Advance payment | required? how much? |
| Payment methods | cash, UPI, bank transfer, card? |
| Cancellation / refund | terms and deadline |

**Vehicles:** Toyota Etios (4+1), Toyota Innova (7+1), Tempo Traveller (12+1), King Tourister (23+1) — all A/C.

**Packages:** Tour, Day, Family combo, Historical place, Education tour, Business trip, Airport.

**Fleet details to confirm:** meaning of "+1" seat, how many of each vehicle you run, King Tourister make/model/years, luggage space, whether groups larger than 23 can be served.

Add each confirmed rate in `src/content.mjs` as `rate: { amount: '₹…', unit: '…', note: '…' }`.

---

## 3. Photos and brand (nothing visual can ship without these)

| # | Item | Status | Action needed |
|---|------|--------|---------------|
| P1 | Logo file | Placeholder sun-and-sea mark only | Send approved logo (vector preferred) |
| P2 | Vehicle photos | None — icons only | Send real photos of each vehicle (with publication permission) |
| P3 | Driver photos | None | Send if you want to publish (with consent) |
| P4 | Office photo | None | Send exterior/interior of Teppam East Bazaar office |
| P5 | Photo permission | — | Written permission to publish all above photos |

**Do NOT send stock or AI images of "your" fleet** — they must be real photos of your actual vehicles.

---

## 4. Social media links

| # | Platform | What the site links to | Confirm / correct URL |
|---|----------|----------------------|----------------------|
| S1 | WhatsApp channel | whatsapp.com/channel/0029VaBtiN9LtOj7IE0geH3A | Correct? Yes / No → _________ |
| S2 | Instagram | instagram.com/arntravelsho/ | Live site links to a different IG address — confirm which is yours |
| S3 | Facebook | facebook.com/share/1Ch3d1YQKD/ | Live site links to a different FB page — confirm which is yours |

---

## 5. Claims and testimonials (must be defensible)

| # | Claim on site | Confirm? | Notes |
|---|--------------|----------|-------|
| T1 | "More than 10 years of experience" | Yes / No → correct figure: _________ | Live-site footer says 2022 |
| T2 | "Experienced drivers" / "one driver with twenty years experience" | Yes / No → clarify: _________ | New home page says "experienced drivers" (no years) |
| T3 | "Premium", "luxury", "affordable price" | Yes / No → _________ | Do you stand behind each? |
| T4 | "Entire destination management for domestic and foreign guests" | Yes / No → _________ | |
| T5 | "24/7 support" | Yes / No → _________ | |
| T6 | Testimonial — Renuka Devi | Genuine? Consent to reuse? Yes / No | Keep exact wording |
| T7 | Testimonial — Regina Arun | Genuine? Consent to reuse? Yes / No | |
| T8 | Testimonial — Regan Vinnarasi | Genuine? Consent to reuse? Yes / No | |

---

## 6. Policies (the form collects name, phone, trip details — privacy notice required)

| # | Policy | Publish? Yes / No | Notes |
|---|--------|------------------|-------|
| Pol1 | Booking policy | | |
| Pol2 | Cancellation policy | | |
| Pol3 | Refund policy | | |
| Pol4 | Privacy notice | | Required — form collects personal data |

---

## 7. Wording approvals (already written, need your sign-off)

| # | Wording | Approve? Yes / No → edit |
|---|---------|-------------------------|
| W1 | "Sending an enquiry does not confirm a booking." (contact form) | |
| W2 | "Choose a package to ask for a quote for your dates and group." (fleet page) | |
| W3 | Package "ask" lines (e.g. "Send us the places, your dates and the group size.") | |
| W4 | All spelling/grammar corrections in `src/content.mjs` (e.g. Innova not Innovo, planners not planers) | |

---

## How to return this

1. Fill in the "Confirm / correct value" columns above.
2. Send the completed checklist back (or reply item by item).
3. I'll edit `src/content.mjs`, run `npm run build`, and re-deploy to `http://localhost:4173` for your review before publishing to `arntravels.com`.

**Blocker note:** Photo/logo sourcing (Section 3) is the highest-effort item — nothing visual can ship until you send approved photos with publication permission.
