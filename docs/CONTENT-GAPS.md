# Content gaps: please confirm before launch

Research date: 28 November 2026. Sources: the live site (arntravels.com, a single page) and web search.
Only text that could be retrieved was checked. Images, logo files and page metadata on the old site were not inspected.

## 1. Address check (Trichy rule)

- No "Trichy" or "Tiruchirappalli" address was found in the text retrieved from arntravels.com, so **nothing was replaced**. Please check images, printed material and online listings, which were not inspected.
- The only address on the new site is Teppam East Bazaar, Virudhunagar - 626001. It matches the live site.
- A Justdial listing is titled "A R N Travels in Kooraikundu, Virudhunagar". The listing page could not be opened. Confirm whether it is yours, and whether it shows a second or old address: https://www.justdial.com/Virudhunagar/A-R-N-Travels-Kooraikundu/9999P4562-4562-201119185459-H1D2_BZDET
- arntravels.in belongs to what appears to be a different bus business in Dharmapuri. Nothing from it was used.

## 2. Confirm before launch (these affect bookings)

| Item | What the site does now | What to confirm |
|---|---|---|
| WhatsApp number | Sends chats to +91 88832 99000 | That this number is on WhatsApp. Edit `whatsappNumber` in `src/content.mjs`. |
| Booking form | Opens WhatsApp or email with the details filled in. Nothing is stored or sent by the site itself. | Whether you want enquiries sent straight to you (needs a form service; set `formEndpoint`). |
| Customer care +91 99629 91166 | Shown in the footer and contact page. Taken from the live site; it was not in the brief. | That it is still in use. |
| Landline 04562 22 66 00 | Shown. Taken from the brief; not found on the live site. | That it is correct. |
| Operating hours | "Open 24 hours, Monday to Sunday" (live site: "24 hours working Day") | Whether this covers phones, the office and trips alike. |
| Social links | The three links in the brief | The live site links to different Facebook and Instagram addresses: facebook.com/pages/category/Travel-Company/ARN-Travels-109277980717866/ and instagram.co/p/CZjF-n3vsoM/ |
| Map | "Get directions" uses the brief's link; "Show map here" uses the live site's Google embed | That both pins point to the office. Neither was checked visually. |

## 3. Prices (none found)

No rental or package price was found, so every item shows **"Price on request"**.
Please send, for each of the 4 vehicles and 7 packages:

- Rate and unit (per km, per day, or per trip)
- Minimum km or hours, and extra km or hour charges
- Driver allowance, toll, parking, permits, fuel and taxes: included or extra
- Advance, payment methods, cancellation and refund terms

Add a rate in `src/content.mjs` as `rate: { amount: '₹…', unit: 'per km', note: '…' }`.
It then appears wherever that item is listed with a price: the home page, Fleet and rates, and Services.

## 4. Fleet

- Listed on the live site: Toyota Etios 4+1, Toyota Innova 7+1, Tempo Traveller 12+1, King Tourister 23+1, all A/C.
- Confirm the meaning of "+1". The seat graphic treats it as one extra seat outside the passenger count.
- Four vehicle types are listed; how many of each you run is not stated.
- King Tourister make and model, model years, luggage space and number of each vehicle: not found.
- "Larger than 23": the site only invites a call. Confirm whether larger groups can be served.

## 5. Photos and brand

- No logo file was available. The sun-and-sea mark and "ARN Travels" wordmark are new placeholders.
- No photos were available. The site uses icons and seat graphics. Please send real photos of vehicles, drivers and the office, with permission to publish. No stock or AI images of "your" fleet were used.

## 6. Services and temple visits

- The live site names seven packages but gives no descriptions, destinations, durations or inclusions.
- The short line under each package ("Send us the places, your dates and the group size.") is **new guidance text** asking the customer for details. Please approve it.
- No temple names, routes, packages or darshan timings were found. The temple panel only invites an enquiry and asks visitors to check timings themselves.

## 7. Claims taken from the live site

- "More than 10 years of experience": undated on the live site (its footer says 2022). Confirm today's figure.
- "An experienced driver, with twenty years experience": the live site says **one** driver. The new home page says "experienced drivers" (no years). Confirm both statements.
- "Premium", "luxury", "affordable price", "entire destination management for both domestic and foreign guests", "24/7 support": confirm you stand behind each.
- Testimonials (Renuka Devi, Regina Arun, Regan Vinnarasi): copied as published. Confirm they are genuine and that you have consent to reuse them.

## 8. Wording changed from the live site

Spelling and grammar were corrected, for example "Toyota Innovo" to "Toyota Innova", "Planers" to "planners", "luxary" to "luxury", "passangers" to "passengers", "sofasticted" to "sophisticated". Some sentences were lightly rewritten for grammar. Please read `src/content.mjs` and approve. Testimonials may still contain the customers' own wording.

New headings, form labels, hints, error messages, notes and short calls to action were written for the redesign. Two of them describe how enquiries work, so please check them: "Sending an enquiry does not confirm a booking." and "Choose a package to ask for a quote for your dates and group." The line "Tour packages and A/C vehicle rental with experienced drivers" summarises facts from the live site.

## 9. Language

No Tamil text was found in the retrieved text of the live site, so the new site is in English only. If Tamil appears in images or you want it added, send the approved wording.

## 10. Not found, needed for a complete site

- Booking, cancellation and refund policy
- Privacy notice (the form collects a name, phone number and trip details)
- Business registration or tax details you want shown
- Frequently asked questions
