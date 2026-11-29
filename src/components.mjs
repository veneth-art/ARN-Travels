import { readFileSync } from 'node:fs';
import { business, vehicles, testimonials } from './content.mjs';

const iconCache = new Map();

/** Decorative Phosphor Light icon, inlined at build time. */
export function icon(name, cls = 'icon') {
  if (!iconCache.has(name)) {
    const url = new URL(`../node_modules/@phosphor-icons/core/assets/light/${name}-light.svg`, import.meta.url);
    iconCache.set(name, readFileSync(url, 'utf8'));
  }
  return iconCache.get(name).replace('<svg ', `<svg class="${cls}" aria-hidden="true" focusable="false" `);
}

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const nav = [
  { href: 'index.html', label: 'Home' },
  { href: 'fleet.html', label: 'Fleet and rates' },
  { href: 'services.html', label: 'Services' },
  { href: 'about.html', label: 'About' },
  { href: 'faq.html', label: 'FAQ' },
  { href: 'contact.html', label: 'Contact' },
];

export const waLink = (message = 'Hello ARN Travels, I would like to enquire about a booking.') =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const bookLink = (params = {}) => {
  const q = new URLSearchParams(params).toString();
  return `contact.html${q ? `?${q}` : ''}#book`;
};

export const addressLine = () => {
  const a = business.address;
  return `${a.street}, ${a.city} - ${a.postalCode}`;
};

export const price = (rate) =>
  rate
    ? `<span class="rate"><strong>${esc(rate.amount)}</strong> ${esc(rate.unit)}${rate.note ? `<small>${esc(rate.note)}</small>` : ''}</span>`
    : `<span class="rate rate-ask">Price on request</span>`;

const [mobile, landline] = business.phones;

export const callButton = (cls = 'btn btn-quiet', label = `Call ${mobile.display}`) =>
  `<a class="${cls}" href="tel:${mobile.tel}">${icon('phone')}<span>${label}</span></a>`;

export const waButton = (cls = 'btn btn-quiet', label = 'WhatsApp us', message) =>
  `<a class="${cls}" href="${waLink(message)}" target="_blank" rel="noopener">${icon('whatsapp-logo')}<span>${label}</span><span class="sr-only"> (opens in a new tab)</span></a>`;

const logo = `<a class="logo" href="index.html">
  <span class="logo-mark" aria-hidden="true"></span>
  <span>ARN Travels</span>
</a>`;

export function header(current) {
  const links = nav
    .map((n) => `<li><a href="${n.href}"${n.href === current ? ' aria-current="page"' : ''}>${n.label}</a></li>`)
    .join('');
  return `<header class="site-header">
  <div class="header-bar">
    ${logo}
    <nav class="site-nav" aria-label="Main">
      <button class="menu-button" type="button" popovertarget="site-menu">${icon('list')}<span>Menu</span></button>
      <ul id="site-menu" class="site-menu" popover>
        <div class="menu-header">
          ${logo}
          <button class="site-menu-close" type="button" aria-label="Close menu">${icon('x')}</button>
        </div>
        <nav class="menu-list" aria-label="Main navigation">
          ${links}
        </nav>
        <div class="menu-divider"></div>
        <div class="menu-actions">
          <a class="btn btn-primary" href="${bookLink()}">${icon('calendar-check')}Book a trip</a>
          <a class="btn btn-quiet" href="${waLink()}">${icon('whatsapp-logo')}WhatsApp us</a>
          <a class="btn btn-quiet" href="tel:${mobile.tel}">${icon('phone')}${mobile.display}</a>
        </div>
      </ul>
    </nav>
    <div class="header-actions">
      <a class="header-phone" href="tel:${mobile.tel}">${icon('phone')}<span>${mobile.display}</span></a>
      <a class="btn btn-primary btn-small" href="${bookLink()}">Book a trip</a>
    </div>
  </div>
</header>`;
}

export function footer() {
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      ${logo}
      <p class="mt-4 max-w-xs">Car and coach rental and tour packages. ${business.notice}</p>
      <ul class="social">
        ${business.social
      .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener" aria-label="ARN Travels ${s.name} (opens in a new tab)">${icon(s.icon)}</a></li>`)
      .join('')}
      </ul>
    </div>
    <div>
      <h2>Office</h2>
      <address>${business.address.street},<br>${business.address.city} - ${business.address.postalCode}</address>
      <a class="text-link" href="${business.mapUrl}" target="_blank" rel="noopener">Open in Google Maps<span class="sr-only"> (opens in a new tab)</span></a>
    </div>
    <div>
      <h2>Call or write</h2>
      <ul class="plain">
        ${[mobile, landline, business.customerCare].map((p) => `<li><span>${p.label}</span> <a href="tel:${p.tel}">${p.display}</a></li>`).join('')}
        <li><a href="mailto:${business.email}">${business.email}</a></li>
      </ul>
    </div>
    <div>
      <h2>Hours</h2>
      <p>${business.hours.days}<br>${business.hours.label}</p>
      <ul class="plain mt-4">${nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul>
    </div>
  </div>
  <div class="wrap footer-base">
    <p>© ${new Date().getFullYear()} ARN Travels. <a href="${business.url}">www.arntravels.com</a></p>
  </div>
  <aside aria-label="Direct support">${floatButton()}</aside>
</footer>
<nav class="dock" aria-label="Quick contact">
  <a href="tel:${mobile.tel}">${icon('phone')}<span>Call</span></a>
  <a href="${waLink()}" target="_blank" rel="noopener">${icon('whatsapp-logo')}<span>WhatsApp</span><span class="sr-only"> (opens in a new tab)</span></a>
  <a class="dock-book" href="${bookLink()}">${icon('calendar-check')}<span>Book</span></a>
</nav>`;
}

/** Schematic seat count. The outlined seat is the "+ 1" shown on the current site. */
export function seats(count, { label = true } = {}) {
  const dots = Array.from({ length: count }, (_, i) => `<i style="--i:${i}"></i>`).join('');
  const a11y = label ? `role="img" aria-label="${count} + 1 seats"` : 'aria-hidden="true"';
  return `<span class="seats" ${a11y}><i class="seat-extra"></i>${dots}</span>`;
}

/** "How many are travelling?" Works without JavaScript through :has(). */
export function seatFinder() {
  const largest = Math.max(...vehicles.map((v) => v.seats));
  const options = [
    ...vehicles.map((v) => ({ id: v.id, label: v.group })),
    { id: 'more', label: `More than ${largest}` },
  ];
  return `<div class="finder-shell enter" style="--d:3">
  <section class="finder" aria-labelledby="finder-title">
    <fieldset>
      <legend id="finder-title">How many are travelling?</legend>
      <div class="finder-options">
        ${options
      .map(
        (o, i) => `<label class="chip"><input type="radio" name="group" id="g-${o.id}" value="${o.id}"${i === 1 ? ' checked' : ''}><span>${o.label}</span></label>`,
      )
      .join('')}
      </div>
    </fieldset>
    <div class="finder-results">
      ${vehicles
      .map(
        (v) => `<div class="result" data-for="${v.id}">
        <div class="result-head">
          <h2>${v.name}</h2>
          <p>${v.seats} + 1 seats, ${v.ac ? 'A/C' : 'Non A/C'}</p>
        </div>
        ${seats(v.seats)}
        <div class="result-foot">
          ${price(v.rate)}
          <a class="btn btn-primary" href="${bookLink({ vehicle: v.id })}">Book a trip<span class="sr-only"> in the ${v.name}</span></a>
        </div>
      </div>`,
      )
      .join('')}
      <div class="result" data-for="more">
        <div class="result-head">
          <h2>Larger group</h2>
          <p>The biggest vehicle listed seats ${largest} + 1. Call us to talk through your options.</p>
        </div>
        <div class="result-foot"></div>
      </div>
    </div>
    <p class="sr-only" id="finder-status" role="status"></p>
  </section>
</div>`;
}

export function quotes() {
  const [first, ...rest] = testimonials;
  const q = (t, cls = '') =>
    `<figure class="quote ${cls}"><blockquote><p>“${esc(t.quote)}”</p></blockquote><figcaption>${esc(t.name)}</figcaption></figure>`;
  return `<div class="quotes">${q(first, 'quote-lead')}<div class="quote-stack">${rest.map((t) => q(t)).join('')}</div></div>`;
}

export function contactBand(title, text = '') {
  return `<section class="section" aria-labelledby="band-title">
  <div class="wrap">
    <div class="band">
      <div>
        <h2 id="band-title">${title}</h2>
        ${text ? `<p>${text}</p>` : ''}
        <p>${business.hours.label}, ${business.hours.days}. ${business.notice}</p>
      </div>
      <div class="actions">
        <a class="btn btn-primary" href="${bookLink()}">Book a trip</a>
        ${waButton('btn btn-on-band')}
      </div>
    </div>
  </div>
</section>`;
}

export function pageIntro(title, text) {
  return `<section class="page-intro">
  <div class="wrap">
    <h1 class="enter" style="--d:0">${title}</h1>
    <p class="lede enter" style="--d:1">${text}</p>
  </div>
</section>`;
}

/** Floating WhatsApp action button shown on every page. */
export function floatButton() {
  return `<a class="float-wa" href="${waLink()}" target="_blank" rel="noopener" aria-label="Message ARN Travels on WhatsApp">
    ${icon('whatsapp-logo', 'icon float-wa-icon')}
    <span class="float-wa-label">WhatsApp</span>
  </a>`;
}

export function destinationCard(d) {
  const waMsg = `Hello ARN Travels, I would like to enquire about the ${d.name} tour package (${d.distance}).`;
  return `<article class="dest-card">
    <div class="dest-media">
      <img src="${d.image}" alt="${esc(d.name)}" loading="lazy" width="600" height="380">
      <span class="dest-badge">${icon('map-pin')} ${esc(d.distance)} - ${esc(d.duration)}</span>
    </div>
    <div class="dest-content">
      <div class="dest-head">
        <h3>${esc(d.name)}</h3>
        <span class="dest-rate">${esc(d.rateEstimate)}</span>
      </div>
      <p class="dest-desc">${esc(d.description)}</p>
      <div class="dest-meta">
        <p class="dest-highlights"><strong>Highlights:</strong> ${esc(d.highlights)}</p>
        <p class="dest-vehicle"><strong>Recommended:</strong> ${esc(d.recommended)}</p>
      </div>
      <div class="dest-actions">
        <a class="btn btn-primary btn-small" href="${bookLink({ destination: d.id })}">Book trip<span class="sr-only"> to ${esc(d.name)}</span></a>
        ${waButton('btn btn-quiet btn-small', 'WhatsApp quote', waMsg)}
      </div>
    </div>
  </article>`;
}

export function fleetCard(v) {
  return `<article class="fleet-card">
    <div class="fleet-media">
      <img src="${v.image}" alt="${esc(v.name)} car and coach rental" loading="lazy" width="600" height="360">
      <span class="fleet-badge">${icon('user-check')} ${v.seats} + 1 Seats, A/C</span>
    </div>
    <div class="fleet-content">
      <div class="fleet-head">
        <h3>${esc(v.name)}</h3>
        ${price(v.rate)}
      </div>
      <p class="fleet-luggage">${icon('briefcase')} Luggage: ${esc(v.luggage)}</p>
      <ul class="fleet-features">
        ${v.features.map((f) => `<li>${icon('check')}<span>${esc(f)}</span></li>`).join('')}
      </ul>
      <div class="fleet-actions">
        <a class="btn btn-primary btn-small" href="${bookLink({ vehicle: v.id })}">Book this vehicle<span class="sr-only">: ${esc(v.name)}</span></a>
        ${waButton('btn btn-quiet btn-small', 'Enquire rate', `Hello ARN Travels, please share the rate and availability for ${v.name}.`)}
      </div>
    </div>
  </article>`;
}

export function pillarCard(p) {
  return `<div class="pillar-card">
    <div class="pillar-icon">${icon(p.icon, 'icon icon-lg')}</div>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.text)}</p>
  </div>`;
}

export function stepCard(s) {
  return `<div class="step-card">
    <div class="step-num">${s.step}</div>
    <div class="step-body">
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
    </div>
  </div>`;
}
