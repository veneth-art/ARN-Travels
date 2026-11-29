# ARN Travels website

Five static pages: Home, Fleet and rates, Services, About, Contact and booking.

## Just publish it

Upload the **contents** of `dist/` to any web host. No server code is needed.
Before that, read `docs/CONTENT-GAPS.md`: WhatsApp number, prices and several claims need your confirmation.

## Preview on your computer

    cd dist
    python3 -m http.server 4173

Then open http://localhost:4173

## Edit and rebuild (Node.js 20 or newer)

    npm install
    npm run build

| To change | Edit |
|---|---|
| Phone, address, hours, links, WhatsApp number | `src/content.mjs` |
| Prices | `rate` on each vehicle or service in `src/content.mjs` |
| Page text and sections | `src/pages.mjs` |
| Header, footer, shared blocks | `src/components.mjs` |
| Colours, type, layout | `src/styles.css` |
| Form and map behaviour | `src/main.js` |

Contact details, address and hours are read from `content.mjs`. Some wording is written directly in the pages, for example "Virudhunagar" in headings, "24/7" on the About page, and vehicle names and seat counts in the Fleet page description. After changing vehicles, hours or town, search `src/` for the old wording.

Do not edit files in `dist/`; the build replaces them.

### Add a price

    rate: { amount: '₹0', unit: 'per km', note: 'Toll and parking extra' }

Replace the example values with your real rate.

### Receive enquiries directly

By default the form opens WhatsApp or the visitor's email app, and the visitor presses send.
To receive enquiries directly, set `formEndpoint` to an HTTPS address that accepts a JSON POST and allows requests from your domain. Add a privacy notice and spam protection first.

## Test

    npm i -D playwright && npx playwright install chromium
    npm run build
    npm test

Always build before testing: the tests read `dist/`.

## Credits

Phosphor Icons (MIT), Bricolage Grotesque and Figtree (SIL Open Font License), Tailwind CSS (MIT).
