# Spatial Computing / Immersive Design Analysis

**ARN Travels** — static car/coach rental + tour packages site (arntravels.com), Virudhunagar, Tamil Nadu  
**Prepared by:** XR Immersive Developer (SPATIAL-COMPUTING agency agent)  
**Status:** Analysis only — no code written  
**Audience:** Product / owners deciding whether to invest in AR/VR/3D for a local travel agency

---

## Context — what exists today (grounded in codebase)

| Area | Current state |
|---|---|
| **Vehicles** (`src/content.mjs`) | Toyota Etios 4+1, Toyota Innova 7+1, Tempo Traveller 12+1, King Tourister 23+1 — all A/C. `rate` is null everywhere ("Price on request"). No luggage dimensions, no model years, no count of how many of each exist. |
| **Seat finder** (`src/components.mjs` `seatFinder()`) | Home-page "How many are travelling?" radio chip group. `:has()` CSS shows matching vehicle result. Seat dots (`seats()`) show capacity with one outlined "+1" extra seat. Dots show *capacity*, not cabin layout. |
| **Fleet table** (`src/pages.mjs` `fleet`) | `fleet.html` comparison table: vehicle, seats, A/C, price, Book/WhatsApp actions. Footnote admits "seat dots show capacity, not the seating layout." |
| **Services** | 7 packages (tour, day, family, historical, education, business, airport). Temple visits sit under "historical" with no routes, temple names, or darshan timings. |
| **Office / location** | Teppam East Bazaar, Virudhunagar - 626001. Google Maps embed loads only when "Show map here" is tapped (lazy pattern). Directions link opens Google Maps in a new tab. |
| **Booking flow** | Contact form → WhatsApp or email handoff. No online payment, no stored bookings. |
| **Site constraints** | Static site, no build step bloat, self-hosted variable fonts, icons only (no photos), WCAG AA target, keyboard operable, `prefers-reduced-motion` respected, map lazy-loaded on demand. |
| **Content gaps** (`docs/CONTENT-GAPS.md`) | No vehicle photos, no logo file, no 3D models, no temple routes, prices unverified. Real vehicle photos needed before anything visual. |

**Bottom line:** this is a task-oriented, phone-first booking site for a local agency. Customers want to know "which vehicle fits my group," "what does it cost," and "can I WhatsApp you." Anything spatial must serve those questions directly, or it is a gimmick.

---

## 1. Spatial opportunity assessment — real value vs gimmick

Five candidate spatial use cases, scored for genuine customer value versus novelty.

### 1.1 AR vehicle "place in your driveway" preview (size visualization)

**What it is:** Tap a vehicle on fleet.html; a 1:1-scale AR model appears on the user's driveway/road through the phone camera.

**Real value:** Medium-high for the two biggest vehicles. A King Tourister (23+1) is a large coach; a Tempo Traveller (12+1) is a mid-size van. Customers booking group travel genuinely wonder "will this fit outside my house/hotel gate?" and "is it too big for narrow temple streets?" Seeing it at 1:1 in their own environment answers that. Lower value for the Etios/Innova — car size is already intuitive.

**Gimmick risk:** Low if the model is a simple exterior shell; high if it's a glossy, rotatable showroom object with no environmental grounding.

**Ties to:** fleet table rows, home ladder, seat finder results.

### 1.2 3D/AR interior seating preview (4+1 / 7+1 / 12+1 / 23+1 layouts)

**What it is:** A rotatable 3D cabin view showing actual seat rows, the driver seat, and where the "+1" extra seat sits.

**Real value:** High, and the strongest spatial case. The current site itself admits the seat dots show capacity, *not layout*. For a 12+1 or 23+1 vehicle, "where will I sit?" and "is there a seat next to the window/aisle?" are real questions, especially for elders and families. Making the "+1" tangible (e.g., a fold-down or jump seat) reduces booking anxiety and wrong-vehicle enquiries.

**Gimmick risk:** Low if it's a schematic cabin (seats as blocks); high if it's a photorealistic interior requiring art assets the agency doesn't have.

**Ties to:** seat finder results, `seats()` dot graphic, fleet table seat cell, capacity note in booking form.

### 1.3 Group-size visualization (AR seating → right vehicle)

**What it is:** User selects number of travellers; AR shows seats filling in a vehicle at 1:1, or a "stand here" footprint showing how many people fit shoulder-to-shoulder around the vehicle.

**Real value:** Medium. Directly extends the existing seat finder ("How many are travelling?"). Helps a group of 8 decide between Innova (7+1, too small) and Tempo Traveller (12+1). Most useful on the home page where the seat finder already lives.

**Gimmick risk:** Medium. A 2D seat grid already answers this on every phone. AR only adds value if it conveys physical bulk/shoulder room, which 2D cannot.

**Ties to:** seat finder, vehicle group labels (1 to 4, 5 to 7, 8 to 12, 13 to 23).

### 1.4 Temple / tour route visualization (spatial map of Tamil Nadu temple circuits)

**What it is:** 3D globe or terrain view of a multi-stop temple itinerary (e.g., Madurai → Rameswaram → Kanyakumari), with stops, distances, and driving time.

**Real value:** Low-medium for this agency. Packages are enquiry-based ("list the temples you want to visit") — there are no fixed itineraries to visualize yet. A spatial route map is satisfying but doesn't move a customer closer to WhatsApp. A simple list + Google Maps link already covers "where are we going."

**Gimmick risk:** High. Rotating a 3D map of Tamil Nadu is visually nice but doesn't answer rate, availability, or vehicle fit.

**Ties to:** services page, temple panel, booking form destination field. Only worth doing after fixed temple circuits exist.

### 1.5 AR wayfinding to the Teppam East Bazaar office

**What it is:** AR arrows on camera view guiding a visitor from Virudhunagar railway station or bus stand to the office.

**Real value:** Low. The office is walkable/local; customers call/WhatsApp first. Google Maps already handles directions. AR wayfinding adds nothing a blue dot doesn't.

**Gimmick risk:** High.

**Ties to:** contact page "Get directions," map embed.

---

### Opportunity verdict

| Use case | Real value | Gimmick risk | Verdict |
|---|---|---|---|
| Interior 3D seat map (+1 tangible) | High | Low | **Build first** |
| AR vehicle driveway preview (Tempo/Tourister) | Medium | Low | **Build second** |
| Group-size AR footprint (extends seat finder) | Medium | Medium | **Consider later** |
| Temple route 3D map | Low-medium | High | **Defer** |
| Office AR wayfinding | Low | High | **Do not build** |

The spatial features that pass the "real value" test are all **interior/exterior vehicle visualization** — things that help a customer pick the right vehicle and feel confident before WhatsApping. Route maps and wayfinding fail because they don't move the booking forward.

---

## 2. Spatial-computing design ideas (practical, phased, mobile-first)

All ideas below are **progressive enhancement**: the 2D seat finder, fleet table, and WhatsApp handoff remain the primary path. Spatial is an optional toggle, never a gate.

### Idea A — WebAR vehicle viewer on fleet.html (1:1 scale exterior)

- **Mechanism:** "View in your space" button on each vehicle row (or a dedicated fleet viewer page). Taps launch `model-viewer` (or equivalent WebXR-lite) showing a glTF exterior model at 1:1 scale on the ground plane.
- **Scope:** Start with King Tourister and Tempo Traveller only (the two where size uncertainty is real). Etios/Innova get a flat placeholder image until demand justifies models.
- **Mobile behavior:** Camera permission prompt, surface detection, pinch to scale/reset, "place again" button. Works in Chrome/Safari on iOS/Android without app install.
- **Fallback:** Static side-profile vehicle photo (to be sourced — see content gaps).
- **Integration point:** `fleet.html` vehicle rows (`<tr id="${v.id}">`), home ladder tiles.

### Idea B — 3D seat-map toggle per vehicle row

- **Mechanism:** On fleet table seat cell and seat-finder result, a toggle: "2D dots" (current) vs "3D cabin." The 3D view is a schematic cabin — seat blocks, driver seat, door, aisle, and the "+1" seat highlighted. Rotatable with one finger, zoom to fit.
- **Scope:** All four vehicles, but models are simple blocks (no textures), keeping file size tiny.
- **Fallback:** Current 2D dot grid remains default; 3D is opt-in.
- **Integration point:** `seats()` output, fleet table `<td data-label="Seats">`, seat-finder `.result` cards.

### Idea C — AR "will it fit?" luggage / boarding space

- **Mechanism:** AR ground-plane footprint of the vehicle plus a few luggage blocks (suitcase-sized cubes) showing usable boot space for King Tourister vs Tempo Traveller. Tied to the airport package ("luggage count" already in the form).
- **Scope:** Medium complexity; only if vehicle models include a defined boot/rear area. Could be deferred to phase 2.
- **Integration point:** airport package tile, booking form luggage/details field.

### Idea D — Immersive tour package preview (360° / spatial destination highlights)

- **Mechanism:** On services.html temple/historical tiles, a "preview" button opening a 360° equirectangular image or a simple 3D scene of the destination (e.g., Meenakshi Temple exterior). No navigation, just look-around.
- **Scope:** Defer until the agency has fixed temple circuits and photos. Start with a single 360° photo, not a built 3D environment.
- **Fallback:** Photo gallery + text description (current plan).
- **Integration point:** `services.html` historical/tour tiles.

### Idea E — Spatial booking summary ("trip board") before WhatsApp handoff

- **Mechanism:** After the user picks vehicle + dates + passengers in the booking form/calculator, a compact 3D "trip board" card: vehicle miniature, route line (pickup → destination), date chips, passenger count, total estimate. A spatial summary that feels more deliberate than a form dump before they hit WhatsApp.
- **Scope:** Defer. The booking flow currently hands off to WhatsApp/email with no confirmation screen. A 3D board adds delight but no conversion unless there's a confirmed-booking step first.
- **Integration point:** `contact.html` booking form, `calculator.html` result panel.

---

## 3. Implementation considerations

### Platform choice: lightweight, no install, mobile browser first

| Platform | Fit for ARN Travels | Notes |
|---|---|---|
| **`<model-viewer>`** (Google) | **Best fit** | Declarative HTML, AR on iOS/Android via WebXR, no JS framework, lazy-loads the model, built-in fallback image, small runtime. Fits a static site. |
| **Spline** | Okay for embedded 3D scenes | iframe-based, heavier, less AR-native, branding unless paid. Good for a destination 360° preview, poor for 1:1 AR vehicle placement. |
| **8th Wall** | **Poor fit** | Powerful AR but paid, requires app-like engagement, overkill and expensive for a local agency. |
| **Raw WebXR** | Too much work | Direct WebXR session management is high complexity for occasional use. Use `model-viewer` instead. |

**Recommendation:** `<model-viewer>` for AR vehicle + cabin views; plain ``/360° for tour previews. No app install, works in Chrome and Safari, falls back gracefully.

### Performance: static site, on-demand 3D assets

- Follow the existing map pattern: the Google map loads only when "Show map here" is tapped. 3D models load the same way — only when the user taps "View in 3D" or "AR preview."
- `model-viewer` supports `src` lazy loading and a poster image, so nothing 3D downloads on page load.
- Target: each vehicle glTF under ~2–3 MB (ideally under 1 MB) for Indian 4G. Draco compression, low-poly, one texture set shared across vehicles where possible.
- No 3D in the critical render path. Lighthouse/CLS unaffected on first load.

### Fallback: 2D remains primary

- Every spatial feature has a 2D equivalent already on the page (dot grid, photo, table, Google Maps link).
- Spatial toggles are `aria-expanded` controls with keyboard access; they never hide the booking CTA.
- If WebXR isn't supported (older Android, some browsers), the button is hidden or shows the fallback photo.

### Asset need: none exist yet

- No 3D models, no vehicle photos, no logo. This is the biggest blocker.
- Options: commission simple low-poly glTF models of the four vehicles (exterior + schematic interior), or use photogrammetry from real vehicle photos once sourced. Do not use stock "generic bus" models — they misrepresent the actual fleet and erode trust.
- Photo first: `docs/CONTENT-GAPS.md` already says real vehicle photos are needed. Photos come before models.

### Integration points

- `src/components.mjs` — `seatFinder()` results, `seats()` dot graphic, `bookLink()`, `waButton()`.
- `src/pages.mjs` — fleet table rows (`fleet`), home page ladder, services tiles, contact page booking form and map slot.
- `src/content.mjs` — vehicle definitions (would add a `model` URL field later), services.
- `src/styles.css` — any new spatial toggle buttons would use existing ocean/sunset tokens.

---

## 4. Risks & constraints

| Risk | Detail | Mitigation |
|---|---|---|
| **No photos/models exist** | Content gap blocks everything visual. | Source vehicle photos first; model only after photos approved. |
| **India mobile networks** | 3D assets can be large; 4G spotty outside cities. | Lazy-load, Draco-compressed glTF, poster image fallback, <3 MB per model, cache via service worker if added later. |
| **Accessibility (WCAG AA)** | Spatial features must not break keyboard path or screen readers. | All 3D toggles keyboard-operable, labelled, `aria-hidden` decorative 3D content, text alternatives for seat counts, reduced-motion respected, no color-only meaning. |
| **Cost vs conversion** | Local agency; bookings close on WhatsApp, not the site. | Spatial is progressive enhancement only. No paid platform (no 8th Wall). Phase 1 uses free `model-viewer` + simple models. |
| **Device fragmentation** | WebXR/AR support varies (iOS Safari AR Quick Look, Android Scene Viewer, some browsers lack it). | Detect support; hide AR button when unsupported; always show 2D fallback. |
| **Maintenance burden** | 3D assets need updating when fleet changes. | Keep models simple (low-poly shells), one shared material system, version with vehicle changes in `content.mjs`. |
| **"Metaverse" scope creep** | Temptation to build avatars, virtual showroom, multiplayer. | Explicitly out of scope. This site books cars and temple tours; spatial exists only to answer "which vehicle" and "will it fit." |

---

## 5. Recommendation table

| # | Idea | User value | Technical complexity | Phase | Files to touch |
|---|---|---|---|---|---|
| 1 | 3D schematic seat map toggle (all 4 vehicles; "+1" tangible) | High — answers "where do I sit / will my group fit" | Medium | **Now (phase 1)** | `src/components.mjs` (`seats()`, `seatFinder()`), `src/pages.mjs` (fleet table seat cell), `src/styles.css` |
| 2 | WebAR vehicle driveway preview (King Tourister + Tempo Traveller) | Medium — "will this fit outside my gate / on temple streets" | Medium | **Now (phase 1)** | `src/pages.mjs` (fleet table rows), new `model-viewer` markup, glTF assets |
| 3 | Group-size AR footprint extending seat finder | Medium — tangible group fit | Medium | **6 months** | `src/components.mjs` (seat finder), `src/pages.mjs` (home) |
| 4 | WebAR "will it fit?" luggage space (Tempo vs King Tourister) | Low-medium — mainly for airport/family packages | Medium | **6 months** | `src/pages.mjs` (services tiles, booking form), glTF with boot |
| 5 | 360° / spatial tour destination preview (temples) | Low-medium — prettier, not conversion-critical | Medium-high | **12 months** | `src/pages.mjs` (services tiles), 360° photo assets |
| 6 | Spatial booking summary "trip board" before WhatsApp | Low — adds delight, no confirmed-booking step yet | High | **12 months / never** | `src/pages.mjs` (contact form, calculator result) |
| 7 | Temple route 3D map (Tamil Nadu circuits) | Low — doesn't move booking forward | High | **Defer** | `src/pages.mjs` (services/temple panel) |
| 8 | AR office wayfinding (station/bus stand → office) | Low — Google Maps already covers this | Medium | **Do not build** | `src/pages.mjs` (contact page) |

### Phasing summary

- **Phase 1 (now):** Idea 1 + Idea 2. Cheapest, highest value, directly extends existing seat finder and fleet table. Requires the first two vehicle 3D models (King Tourister, Tempo Traveller) and the existing map-style lazy-load pattern.
- **Phase 2 (6 months):** Ideas 3 + 4, only if phase 1 shows engagement (taps, dwell time, WhatsApp clicks from AR pages).
- **Phase 3 (12 months+):** Ideas 5 + 6, only after fixed temple routes and photos exist, and only if the agency wants to spend on differentiation.
- **Never:** Ideas 7 + 8 for this site.

---

## Final recommendation

**Build nothing spatial until real vehicle photos exist.** `docs/CONTENT-GAPS.md` already flags this as the top content gap; 3D models require photos as reference anyway.

Once photos are approved, start with **Phase 1**: a 3D schematic seat-map toggle (low cost, high value, no AR permissions needed) plus a WebAR 1:1 preview for the King Tourister and Tempo Traveller only. Keep everything behind a tap, keep the 2D seat finder as default, and measure whether AR taps lead to WhatsApp clicks before investing further.

This keeps ARN Travels a booking site, not a metaverse product.

---

*Spatial opportunity assessment, design ideas, implementation notes, risks, and prioritized recommendation table. No code was written.*