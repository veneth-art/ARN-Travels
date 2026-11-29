/* Progressive enhancement only. Every page works as plain HTML without this file. */
(() => {
  'use strict';

  /* Scroll reveal: fade elements in as they enter the viewport. Elements are
     hidden only after this script registers them, so content always survives
     a failed script load or a reduced-motion preference. */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach((el) => {
      el.classList.add('reveal-ready');
      observer.observe(el);
    });
  }

  /* Map: load Google's frame only when asked, to keep the page fast. */
  const mapButton = document.getElementById('load-map');
  if (mapButton) {
    mapButton.hidden = false;
    mapButton.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.src = mapButton.dataset.src;
      frame.title = 'Map showing the ARN Travels office in Virudhunagar';
      frame.loading = 'lazy';
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      document.getElementById('map-slot').replaceChildren(frame);
      mapButton.hidden = true;
      frame.focus();
    });
  }

  /* Menu: close the popover when the window grows into the desktop layout. */
  const menu = document.getElementById('site-menu');
  matchMedia('(min-width: 62em)').addEventListener('change', (query) => {
    if (query.matches && menu?.matches(':popover-open')) menu.hidePopover();
  });

  /* Seat finder: tell screen reader users which vehicle is now shown. */
  const finder = document.querySelector('.finder');
  finder?.addEventListener('change', (event) => {
    const result = finder.querySelector(`[data-for="${event.target.value}"]`);
    const parts = result.querySelectorAll('.result-head > *, .rate');
    document.getElementById('finder-status').textContent = [...parts].map((p) => p.textContent.trim()).join('. ');
  });

  const form = document.getElementById('booking-form');
  if (form) {
    form.noValidate = true;
    form.querySelectorAll('[data-needs-js]').forEach((el) => { el.hidden = false; });
    const status = document.getElementById('form-status');
    const controls = [...form.querySelectorAll('input, select, textarea')];

    /* Local calendar date as YYYY-MM-DD (not UTC, which lags in India). */
    const today = () => {
      const d = new Date();
      return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
    };
    form.elements.date.min = today();

    /* Prefill from links such as contact.html?vehicle=innova&service=airport */
    const params = new URLSearchParams(location.search);
    for (const key of ['service', 'vehicle']) {
      const control = form.elements[key];
      const value = params.get(key);
      if (value && [...control.options].some((o) => o.value === value)) control.value = value;
    }
    const destMap = {
      madurai: 'Madurai Heritage & Temples',
      rameswaram: 'Rameswaram Island & Pamban',
      kodaikanal: 'Kodaikanal Hill Station',
      courtallam: 'Courtallam Waterfalls & Spa',
    };
    const destParam = params.get('destination');
    if (destParam && form.elements.destination) {
      form.elements.destination.value = destMap[destParam] || destParam;
      if (!params.get('service')) form.elements.service.value = 'tour';
    }
    if (params.get('vehicle') && !params.get('service')) form.elements.service.value = 'rental';
    if (params.get('trip') === 'temple') form.elements.message.value = 'Temple visit. Temples we want to see: ';
    if (params.get('trip') === 'custom') {
      if (!params.get('service')) form.elements.service.value = 'tour';
      form.elements.message.value = 'Custom route enquiry. Places we want to visit: ';
    }

  /* A note, not an error: the visitor may still send the enquiry. */
  const note = document.getElementById('capacity-note');
  const checkCapacity = () => {
    const vehicle = form.elements.vehicle.selectedOptions[0];
    const count = Number(form.elements.passengers.value.trim());
    const text = vehicle.dataset.seats && count > Number(vehicle.dataset.seats)
      ? `The ${vehicle.dataset.name} is listed with ${vehicle.dataset.seats} + 1 seats, fewer than your ${count} passengers. You can still send the enquiry.`
      : '';
    if (note.textContent !== text) note.textContent = text;
  };
  form.elements.vehicle.addEventListener('change', checkCapacity);
  form.elements.passengers.addEventListener('change', checkCapacity);

  const trim = (control) => {
    if (control.tagName !== 'SELECT' && control.type !== 'date') control.value = control.value.trim();
  };

  const isValid = (control) => {
    if (control.required && !control.value.trim()) return false;
    return control.validity.valid;
  };

  const show = (control) => {
    const error = document.getElementById(`${control.id}-error`);
    if (!error) return true;
    const ok = isValid(control);
    error.hidden = ok;
    error.textContent = ok ? '' : error.dataset.message;
    control.setAttribute('aria-invalid', String(!ok));
    if (ok) control.removeAttribute('aria-describedby');
    else control.setAttribute('aria-describedby', error.id);
    return ok;
  };

  controls.forEach((control) => {
    let edited = false;
    control.addEventListener('input', () => {
      edited = true;
      if (control.getAttribute('aria-invalid') === 'true' && isValid(control)) show(control);
    });
    control.addEventListener('blur', () => { if (edited) { trim(control); show(control); } });
  });

  const composeMessage = () => {
    const lines = ['Booking enquiry for ARN Travels'];
    for (const control of controls) {
      const value = control.value.trim();
      if (!value) continue;
      const label = form.querySelector(`label[for="${control.id}"]`).firstChild.textContent.trim();
      const text = control.tagName === 'SELECT' ? control.selectedOptions[0].textContent : value;
      lines.push(`${label}: ${text}`);
    }
    return lines.join('\n');
  };

  /* Builds the message with DOM nodes so typed text is never parsed as HTML. */
  const say = (text, link) => {
    status.replaceChildren(document.createTextNode(`${text} `));
    if (link) {
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.label;
      if (link.href.startsWith('https:')) { a.target = '_blank'; a.rel = 'noopener'; }
      status.append(a);
    }
    status.focus();
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.replaceChildren();
    controls.forEach(trim);
    checkCapacity();
    const invalid = controls.filter((c) => !show(c));
    if (invalid.length) { invalid[0].focus(); return; }

    const channel = event.submitter?.value === 'email' ? 'email' : 'whatsapp';
    const message = composeMessage();
    const { whatsapp, email, endpoint } = form.dataset;

    if (channel === 'email') {
      const href = `mailto:${email}?subject=${encodeURIComponent('Booking enquiry')}&body=${encodeURIComponent(message)}`;
      location.href = href;
      say('Your enquiry is not sent yet. Press send in your email app.', { href, label: 'Open the email again' });
      return;
    }

    if (endpoint) {
      const button = event.submitter;
      if (button) button.disabled = true;
      status.textContent = 'Sending your enquiry.';
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok) throw new Error(String(response.status));
        form.reset();
        checkCapacity();
        say('Enquiry sent. This does not confirm a booking yet.');
      } catch {
        say('The enquiry was not sent. Check your connection, or', {
          href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, label: 'send it on WhatsApp.',
        });
      } finally {
        if (button) button.disabled = false;
      }
      return;
    }

    const href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(href, '_blank', 'noopener');
    say('Your enquiry is not sent yet. Press send in WhatsApp.', { href, label: 'Open WhatsApp again' });
  });
  }

  /* ---------- Trip cost calculator ---------- */
  const calcForm = document.getElementById('calculator');
  if (calcForm) {
    const calcVehicle = calcForm.elements.vehicle;
    const calcDistance = calcForm.elements.distance;
    const calcDays = calcForm.elements.days;
    const calcBtn = document.getElementById('calc-calculate');
    const calcError = document.getElementById('calc-error');
    const calcResult = document.getElementById('calc-result');
    const calcVehicleName = document.getElementById('calc-vehicle-name');
    const calcPerKm = document.getElementById('calc-perkm');
    const calcBase = document.getElementById('calc-base');
    const calcDriver = document.getElementById('calc-driver');
    const calcTotal = document.getElementById('calc-total');
    const calcBookLink = document.getElementById('calc-book-link');

    const parseMoney = (s) => Number(String(s).replace(/[^\d.]/g, ''));

    const calculate = () => {
      const distance = Number(calcDistance.value);
      const days = Number(calcDays.value);
      if (!distance || distance <= 0) {
        if (calcError) {
          calcError.textContent = 'Enter a valid trip distance in kilometres (greater than 0).';
          calcError.hidden = false;
        }
        calcResult.classList.add('hidden');
        calcDistance.focus();
        return;
      }
      if (!days || days < 1) {
        if (calcError) {
          calcError.textContent = 'Enter at least 1 day for the trip.';
          calcError.hidden = false;
        }
        calcResult.classList.add('hidden');
        calcDays.focus();
        return;
      }
      if (calcError) {
        calcError.textContent = '';
        calcError.hidden = true;
      }

      const option = calcVehicle.options[calcVehicle.selectedIndex];
      const perKm = parseMoney(option.dataset.perkm);
      const base = parseMoney(option.dataset.base);
      const driver = parseMoney(option.dataset.driver);

      const kmCost = perKm * distance;
      const driverCost = driver * days;
      const total = base + kmCost + driverCost;

      const vehicleName = option.textContent.trim().split(' (')[0];

      calcVehicleName.textContent = vehicleName;
      calcPerKm.textContent = `₹${perKm.toLocaleString('en-IN')} × ${distance} km = ₹${kmCost.toLocaleString('en-IN')}`;
      calcBase.textContent = `₹${base.toLocaleString('en-IN')}`;
      calcDriver.textContent = `₹${driver.toLocaleString('en-IN')} × ${days} day${days > 1 ? 's' : ''} = ₹${driverCost.toLocaleString('en-IN')}`;
      calcTotal.textContent = `₹${total.toLocaleString('en-IN')}`;

      if (calcBookLink && option.dataset.id) {
        calcBookLink.href = `contact.html?vehicle=${encodeURIComponent(option.dataset.id)}#book`;
      }

      calcResult.classList.remove('hidden');
      calcResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    calcBtn?.addEventListener('click', calculate);
    calcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      calculate();
    });

    document.querySelectorAll('[data-preset-km]').forEach((btn) => {
      btn.addEventListener('click', () => {
        calcDistance.value = btn.dataset.presetKm;
        calcDays.value = btn.dataset.presetDays || '1';
        calculate();
      });
    });

    calcForm.addEventListener('input', () => {
      if (calcError) {
        calcError.textContent = '';
        calcError.hidden = true;
      }
    });
  }
})();
