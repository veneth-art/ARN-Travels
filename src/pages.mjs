import { business, vehicles, services, reasons, about } from './content.mjs';
import {
  icon, esc, price, seats, seatFinder, quotes, contactBand, pageIntro,
  bookLink, callButton, waButton, addressLine,
} from './components.mjs';

const serviceById = Object.fromEntries(services.map((s) => [s.id, s]));

const reasonsBlock = () => `<ul class="reasons">
  ${reasons.map((r) => `<li>${icon(r.icon, 'icon icon-lg')}<div><h3>${r.title}</h3><p>${r.text}</p></div></li>`).join('')}
</ul>`;

/* ---------- Home ---------- */
const home = {
  file: 'index.html',
  title: 'ARN Travels | Car and coach rental in Virudhunagar',
  description: `A/C car and coach rental and tour packages from ARN Travels, ${addressLine()}. ${business.hours.label}. ${business.notice}`,
  body: `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <p class="notice enter" style="--d:0">${business.notice}</p>
      <h1 class="enter" style="--d:1">Cars and coaches from Virudhunagar</h1>
      <p class="lede enter" style="--d:2">Tour packages and A/C vehicle rental with experienced drivers. ${business.hours.label}, ${business.hours.days}.</p>
      <div class="actions enter" style="--d:3">
        <a class="btn btn-primary" href="${bookLink()}">Book a trip</a>
        ${callButton()}
      </div>
    </div>
    ${seatFinder()}
  </div>
</section>

<section class="section" aria-labelledby="fleet-title">
  <div class="wrap">
    <div class="section-head">
      <h2 id="fleet-title">Vehicles with ${vehicles[0].seats} + 1 to ${vehicles.at(-1).seats} + 1 seats</h2>
      <p>${about.cars}</p>
    </div>
    <ul class="ladder">
      ${vehicles
        .map(
          (v) => `<li>
        <div class="ladder-name">${icon(v.icon, 'icon icon-lg')}<h3>${v.name}</h3></div>
        <div class="ladder-seats">${seats(v.seats, { label: false })}<span>${v.seats} + 1 seats, A/C</span></div>
        ${price(v.rate)}
      </li>`,
        )
        .join('')}
    </ul>
    <a class="btn btn-quiet mt-8" href="fleet.html">Compare vehicles and rates</a>
  </div>
</section>

<section class="section" aria-labelledby="services-title">
  <div class="wrap">
    <div class="section-head">
      <h2 id="services-title">Packages for every kind of trip</h2>
      <p>${about.destination}</p>
    </div>
    <ul class="bento">
      ${['tour', 'historical', 'family', 'day', 'education', 'business', 'airport']
        .map((id) => {
          const s = serviceById[id];
          return `<li class="tile tile-${id}"><a href="services.html#${id}">${icon(s.icon, 'icon icon-xl')}<h3>${s.name}</h3><p>${s.ask}</p>${price(s.rate)}</a></li>`;
        })
        .join('')}
    </ul>
  </div>
</section>

<section class="section section-tint" aria-labelledby="why-title">
  <div class="wrap why">
    <h2 id="why-title">Why travel with ARN</h2>
    ${reasonsBlock()}
  </div>
</section>

<section class="section" aria-labelledby="words-title">
  <div class="wrap">
    <div class="section-head">
      <h2 id="words-title">What customers say</h2>
    </div>
    ${quotes()}
  </div>
</section>
${contactBand('Plan your next journey', business.tagline)}`,
};

/* ---------- Fleet and rates ---------- */
const fleet = {
  file: 'fleet.html',
  title: 'Fleet and rental rates | ARN Travels',
  description: 'Compare Toyota Etios, Toyota Innova, Tempo Traveller and King Tourister: A/C vehicles with 4 + 1 to 23 + 1 seats from ARN Travels, Virudhunagar.',
  body: `
${pageIntro('Fleet and rates', about.cars)}
<section class="section section-flush" aria-labelledby="compare-title">
  <div class="wrap">
    <h2 id="compare-title" class="sr-only">Vehicle comparison</h2>
    <div class="table-wrap">
      <table class="compare">
        <caption>All listed vehicles are air-conditioned. Ask us for the current rate for your route and dates.</caption>
        <thead><tr><th scope="col">Vehicle</th><th scope="col">Seats</th><th scope="col">Air conditioning</th><th scope="col">Rental price</th><th scope="col"><span class="sr-only">Booking</span></th></tr></thead>
        <tbody>
          ${vehicles
            .map(
              (v) => `<tr id="${v.id}">
            <th scope="row"><span class="vehicle">${icon(v.icon, 'icon icon-lg')}${v.name}</span></th>
            <td data-label="Seats"><span class="seat-cell"><strong>${v.seats} + 1</strong>${seats(v.seats, { label: false })}</span></td>
            <td data-label="Air conditioning">${v.ac ? 'A/C' : 'Non A/C'}</td>
            <td data-label="Rental price">${price(v.rate)}</td>
            <td class="cell-actions">
              <a class="btn btn-primary btn-small" href="${bookLink({ vehicle: v.id })}">Book a trip<span class="sr-only"> in the ${v.name}</span></a>
              ${waButton('btn btn-quiet btn-small', 'Ask the rate', `Hello ARN Travels, please share the rental rate for the ${v.name}.`).replace('<span>Ask the rate</span>', `<span>Ask the rate<span class="sr-only"> for the ${v.name} on WhatsApp</span></span>`)}
            </td>
          </tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>
    <p class="footnote">Seat counts are shown as listed by ARN Travels. The seat dots show capacity, not the seating layout.</p>
  </div>
</section>

<section class="section" aria-labelledby="pkg-title">
  <div class="wrap">
    <div class="section-head">
      <h2 id="pkg-title">Package prices</h2>
      <p>Choose a package to ask for a quote for your dates and group.</p>
    </div>
    <ul class="price-list">
      ${services
        .map((s) => `<li><a href="${bookLink({ service: s.id })}"><span class="price-name">${icon(s.icon)}${s.name}</span>${price(s.rate)}</a></li>`)
        .join('')}
    </ul>
  </div>
</section>

<section class="section section-tint" aria-labelledby="quote-title">
  <div class="wrap split">
    <div>
      <h2 id="quote-title">What to send for a quote</h2>
      <p class="lede">These details help us prepare your quote.</p>
    </div>
    <ul class="checks">
      ${['Travel date and return date', 'Pickup point', 'Places you want to visit', 'Number of passengers', 'Preferred vehicle, if you have one']
        .map((t) => `<li>${icon('check')}${t}</li>`)
        .join('')}
    </ul>
  </div>
</section>
${contactBand('Get your rate')}`,
};

/* ---------- Services ---------- */
const group = (id, title, text, ids) => `<section class="service-group" aria-labelledby="${id}">
  <div class="service-group-head"><h2 id="${id}">${title}</h2>${text ? `<p>${text}</p>` : ''}</div>
  <ul>
    ${ids
      .map((sid) => {
        const s = serviceById[sid];
        return `<li class="service" id="${s.id}">
      ${icon(s.icon, 'icon icon-xl')}
      <div class="service-body"><h3>${s.name}</h3><p>${s.ask}</p>${price(s.rate)}</div>
      <a class="btn btn-quiet btn-small" href="${bookLink({ service: s.id })}">Book a trip<span class="sr-only">: ${s.name}</span></a>
    </li>`;
      })
      .join('')}
  </ul>
</section>`;

const servicesPage = {
  file: 'services.html',
  title: 'Tour, business and airport packages | ARN Travels',
  description: 'Tour, day, family, historical place, education, business trip and airport packages from ARN Travels, Virudhunagar.',
  body: `
${pageIntro('Services', about.journeys[1])}
<div class="wrap">
  ${group('g-holiday', 'Holidays and sightseeing', about.journeys[0], ['tour', 'day', 'family', 'historical'])}
  ${group('g-study', 'Schools and colleges', '', ['education'])}
  ${group('g-work', 'Business and airport travel', '', ['business', 'airport'])}
</div>
<section class="section" aria-labelledby="temple-title">
  <div class="wrap">
    <div class="callout">
      ${icon('map-pin', 'icon icon-xl')}
      <div>
        <h2 id="temple-title">Visiting temples in Tamil Nadu?</h2>
        <p>List the temples you want to visit, your travel date and group size. Please check each temple’s darshan timings before you travel.</p>
        <p class="hours-line">${icon('clock')}<span><strong>${business.hours.label}</strong>, ${business.hours.days}</span></p>
        <div class="actions">
          <a class="btn btn-primary" href="${bookLink({ service: 'historical', trip: 'temple' })}">Book a trip</a>
          ${callButton()}
          ${waButton('btn btn-quiet', 'WhatsApp us', 'Hello ARN Travels, I would like to plan a temple visit.')}
        </div>
      </div>
    </div>
  </div>
</section>
${contactBand('Tell us about your trip')}`,
};

/* ---------- About ---------- */
const aboutPage = {
  file: 'about.html',
  title: 'About ARN Travels | Virudhunagar',
  description: 'ARN Travels is a car and coach rental company in Virudhunagar with more than 10 years of experience, serving domestic and foreign guests.',
  body: `
${pageIntro('About ARN Travels', about.intro.join(' '))}
<section class="section section-flush" aria-labelledby="story-title">
  <div class="wrap story">
    <div class="figure-block">
      <p><strong>10+</strong> years in car and coach rental</p>
      <p><strong>24/7</strong> support, every day of the week</p>
    </div>
    <div class="prose">
      <h2 id="story-title">Travel on your timetable</h2>
      <p>${business.tagline}</p>
      <p>${about.destination}</p>
      ${about.journeys.map((p) => `<p>${p}</p>`).join('')}
      <p>${about.cars}</p>
    </div>
  </div>
</section>
<section class="section section-tint" aria-labelledby="why-title">
  <div class="wrap why"><h2 id="why-title">Why choose ARN</h2>${reasonsBlock()}</div>
</section>
<section class="section" aria-labelledby="words-title">
  <div class="wrap">
    <div class="section-head"><h2 id="words-title">What customers say</h2></div>
    ${quotes()}
  </div>
</section>
${contactBand('Travel with us')}`,
};

/* ---------- Contact and booking ---------- */
const field = ({ id, label, type = 'text', required = false, error, attrs = '', hint = '', wide = false }) => `
<div class="field${wide ? ' field-wide' : ''}">
  <label for="${id}">${label}${required ? '' : ' <span class="optional">(optional)</span>'}</label>
  ${hint ? `<span class="hint" id="${id}-hint">${hint}</span>` : ''}
  ${type === 'textarea'
    ? `<textarea id="${id}" name="${id}" rows="4" ${attrs}></textarea>`
    : `<input id="${id}" name="${id}" type="${type}" ${required ? 'required' : ''} ${attrs}${hint ? ` aria-describedby="${id}-hint"` : ''}>`}
  ${error ? `<p class="error" id="${id}-error" data-message="${esc(error)}" hidden></p>` : ''}
</div>`;

const select = ({ id, label, options, required = false, error, blank }) => `
<div class="field">
  <label for="${id}">${label}${required ? '' : ' <span class="optional">(optional)</span>'}</label>
  <select id="${id}" name="${id}" ${required ? 'required' : ''}>
    <option value="">${blank}</option>
    ${options.map((o) => `<option value="${o.id}" ${o.data || ''}>${o.name}</option>`).join('')}
  </select>
  ${error ? `<p class="error" id="${id}-error" data-message="${esc(error)}" hidden></p>` : ''}
</div>`;

const contact = {
  file: 'contact.html',
  title: 'Contact and booking | ARN Travels, Virudhunagar',
  description: `Book or enquire online, call ${business.phones[0].display} or message ARN Travels on WhatsApp. ${addressLine()}. ${business.hours.label}.`,
  body: `
${pageIntro('Contact and booking', `${business.notice} Send an enquiry, call, or message us on WhatsApp.`)}
<section class="section section-flush">
  <div class="wrap booking">
    <div class="form-shell" id="book">
      <form class="form" id="booking-form" action="mailto:${business.email}" method="post" enctype="text/plain"
        aria-labelledby="form-title" data-whatsapp="${business.whatsappNumber}" data-email="${business.email}" data-endpoint="${esc(business.formEndpoint)}">
        <h2 id="form-title">Booking enquiry</h2>
        <p class="form-intro">Fields are required unless marked optional. Sending an enquiry does not confirm a booking.</p>
        <div class="fields">
          ${field({ id: 'name', label: 'Your name', required: true, error: 'Enter your name.', attrs: 'autocomplete="name" maxlength="80"' })}
          ${field({ id: 'phone', label: 'Phone number', type: 'tel', required: true, error: 'Enter a phone number with at least 10 digits, without letters.', attrs: 'autocomplete="tel" inputmode="tel" maxlength="20" pattern="(?=(?:[^0-9]*[0-9]){10})[0-9+\\(\\) .\\-]+"' })}
          ${select({ id: 'service', label: 'Service', required: true, blank: 'Choose a service', error: 'Choose a service.', options: [{ id: 'rental', name: 'Vehicle rental' }, ...services] })}
          ${select({ id: 'vehicle', label: 'Vehicle', blank: 'Not sure yet', options: vehicles.map((v) => ({ id: v.id, name: `${v.name} (${v.seats} + 1 seats)`, data: `data-seats="${v.seats}" data-name="${v.name}"` })) })}
          ${field({ id: 'date', label: 'Travel date', type: 'date', required: true, error: 'Choose today or a later date.' })}
          ${field({ id: 'passengers', label: 'Passengers', type: 'text', required: true, error: 'Enter the number of passengers, from 1 to 999.', attrs: 'inputmode="numeric" pattern="[1-9][0-9]{0,2}" maxlength="3"' })}
          ${field({ id: 'pickup', label: 'Pickup point', required: true, error: 'Enter where we should pick you up.', attrs: 'maxlength="150"' })}
          ${field({ id: 'destination', label: 'Destination', attrs: 'maxlength="150"' })}
          ${field({ id: 'message', label: 'Other details', type: 'textarea', wide: true, hint: 'Return date, flight time or places to visit.', attrs: 'maxlength="600" aria-describedby="message-hint"' })}
        </div>
        <p class="form-note" id="capacity-note" role="status"></p>
        <div class="actions">
          <button class="btn btn-primary" type="submit" value="whatsapp" data-needs-js hidden>${icon('whatsapp-logo')}<span>${business.formEndpoint ? 'Send enquiry' : 'Continue on WhatsApp'}</span></button>
          <button class="btn btn-quiet" type="submit" value="email">${icon('envelope')}<span>Continue by email</span></button>
        </div>
        <div class="form-status" id="form-status" role="status" tabindex="-1"></div>
        <noscript><p class="form-fallback">This form opens your email app. You can also call <a href="tel:${business.phones[0].tel}">${business.phones[0].display}</a> or <a href="https://wa.me/${business.whatsappNumber}">message us on WhatsApp</a>.</p></noscript>
      </form>
    </div>

    <aside class="contact-side" aria-labelledby="direct-title">
      <h2 id="direct-title">Reach us directly</h2>
      <p class="open-now">${icon('clock')}<span><strong>${business.hours.label}</strong>, ${business.hours.days}</span></p>
      <ul class="contact-list">
        ${[...business.phones, business.customerCare]
          .map((p) => `<li><a href="tel:${p.tel}">${icon('phone')}<span><small>${p.label}</small>${p.display}</span></a></li>`)
          .join('')}
        <li><a href="${`https://wa.me/${business.whatsappNumber}`}" target="_blank" rel="noopener">${icon('whatsapp-logo')}<span><small>WhatsApp</small>Message us<span class="sr-only"> (opens in a new tab)</span></span></a></li>
        <li><a href="mailto:${business.email}">${icon('envelope')}<span><small>Email</small>${business.email}</span></a></li>
      </ul>
      <h3>Follow ARN Travels</h3>
      <ul class="follow">
        ${business.social.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${icon(s.icon)}${s.name}<span class="sr-only"> (opens in a new tab)</span></a></li>`).join('')}
      </ul>
    </aside>
  </div>
</section>

<section class="section" aria-labelledby="visit-title">
  <div class="wrap">
    <div class="visit">
      <div>
        <h2 id="visit-title">Visit our office</h2>
        <address>${business.address.street},<br>${business.address.city} - ${business.address.postalCode}</address>
        <div class="actions">
          <a class="btn btn-quiet" href="${business.mapUrl}" target="_blank" rel="noopener">${icon('map-pin')}<span>Get directions</span><span class="sr-only"> (opens in a new tab)</span></a>
          <button class="btn btn-quiet" type="button" id="load-map" data-src="${esc(business.mapEmbed)}" hidden>Show map here</button>
        </div>
      </div>
      <div class="map" id="map-slot">
        ${icon('map-pin-area', 'icon icon-hero')}
        <p>${addressLine()}</p>
      </div>
    </div>
  </div>
</section>`,
};

export const pages = [home, fleet, servicesPage, aboutPage, contact];
