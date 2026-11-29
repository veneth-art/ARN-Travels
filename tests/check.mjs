/** Browser checks. Run `npm test` after `npm run build`. */
import { createRequire } from 'node:module';
import AxeBuilder from '@axe-core/playwright';

// Needs Playwright with Chromium: npm i -D playwright && npx playwright install chromium
let chromium;
try {
  chromium = createRequire(import.meta.url)('playwright-core').chromium;
} catch {
  chromium = createRequire(import.meta.url)('playwright').chromium;
}
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  let path = join('dist', normalize(new URL(req.url, 'http://x').pathname));
  if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html');
  if (!existsSync(path)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[extname(path)] || 'text/plain' });
  res.end(readFileSync(path));
}).listen(0);
const base = `http://localhost:${server.address().port}`;
const pages = ['index', 'fleet', 'services', 'about', 'contact', 'calculator'];
const shots = process.env.SHOTS;
if (shots) mkdirSync(shots, { recursive: true });
let failures = 0, passes = 0;
const check = (ok, msg) => { if (ok) passes++; else { failures++; console.log('FAIL', msg); } };

const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const sizes = { phone320: [320, 640], phone375: [375, 667], iphone17promax: [440, 956], tablet: [768, 1024], laptop: [1024, 768], desktop: [1366, 768], mbp16: [1728, 1117] };
for (const scheme of ['light', 'dark']) {
  for (const [size, [width, height]] of Object.entries(sizes)) {
    const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (r) => errors.push(`request failed ${r.url()}`));
    page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    for (const name of pages) {
      const id = `${name} ${size} ${scheme}`;
      await page.goto(`${base}/${name}.html`, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      check(overflow <= 0, `${id}: horizontal overflow ${overflow}px`);
      const clipped = await page.evaluate(() => [...document.querySelectorAll('main *, header *')].filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 1 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.sr-only,.skip,[popover]') && (r.right > innerWidth + 1 || r.left < -1);
      }).slice(0, 4).map((e) => `${e.tagName}.${e.getAttribute('class')}`));
      check(!clipped.length, `${id}: outside viewport ${clipped}`);
      if (['phone320', 'phone375', 'desktop', 'tablet'].includes(size)) {
        const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
        check(!axe.violations.length, `${id}: axe ${axe.violations.map((v) => `${v.id}(${v.nodes.length}) ${v.nodes[0].target} ${v.nodes[0].any[0]?.message ?? ''}`).join(' | ')}`);
      }
      if (name === 'index' && ['iphone17promax', 'desktop', 'mbp16', 'laptop', 'phone375'].includes(size)) {
        const b = await page.locator('.hero .actions .btn-primary').boundingBox();
        check(b && b.y + b.height <= height - (width < 1248 ? 70 : 0), `${id}: hero CTA below fold (${b?.y})`);
      }
      if (width >= 992) {
        const h = await page.locator('.header-bar').boundingBox();
        check(h.height <= 80, `${id}: header ${h.height}px tall`);
        const wraps = await page.evaluate(() => [...document.querySelectorAll('.btn, .site-menu a')].filter((e) => e.offsetParent && e.getBoundingClientRect().height > 60).map((e) => e.textContent.trim()));
        check(!wraps.length, `${id}: wrapped labels ${wraps}`);
      }
      if (shots && ['iphone17promax', 'mbp16'].includes(size)) {
        await page.screenshot({ path: `${shots}/${name}-${size}-${scheme}.png`, fullPage: true });
        await page.screenshot({ path: `${shots}/${name}-${size}-${scheme}-fold.png` });
      }
    }
    check(!errors.length, `${size} ${scheme}: console/network ${[...new Set(errors)].slice(0, 4)}`);
    await ctx.close();
  }
}

/* Content rules */
for (const name of pages) {
  const html = readFileSync(`dist/${name}.html`, 'utf8');
  check(!/trich|tiruchi/i.test(html), `${name}: mentions Trichy`);
  check(!/[–—·]/.test(html), `${name}: dash or middot present`);
  check((html.match(/<h1[\s>]/g) || []).length === 1, `${name}: h1 count`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  check(new Set(ids).size === ids.length, `${name}: duplicate ids`);
  for (const [, href] of html.matchAll(/href="([a-z]+\.html[^"]*)"/g)) {
    const url = new URL(href, `${base}/`);
    const target = `dist${url.pathname}`;
    check(existsSync(target) && (!url.hash || readFileSync(target, 'utf8').includes(`id="${url.hash.slice(1)}"`)), `${name}: broken link ${href}`);
  }
}

/* Interactions */
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await ctx.route(/wa\.me|google\.com/, (r) => r.fulfill({ body: 'stub', contentType: 'text/html' }));
await page.goto(`${base}/index.html`);
check(await page.locator('[data-for="innova"]').isVisible(), 'finder default');
for (const id of ['etios', 'tempo', 'tourister', 'more']) {
  await page.locator(`label:has(#g-${id})`).click();
  check((await page.locator('.result:visible').count()) === 1 && (await page.locator(`[data-for="${id}"]`).isVisible()), `finder ${id}`);
}
await page.locator('#g-etios').focus();
await page.keyboard.press('ArrowRight');
check(await page.locator('#g-innova').isChecked(), 'finder keyboard arrows');
check(!(await page.locator('#site-menu').isVisible()), 'menu closed initially');
await page.getByRole('button', { name: 'Menu' }).press('Enter');
check(await page.locator('#site-menu').isVisible(), 'menu opens by keyboard');
await page.keyboard.press('Escape');
await page.locator('#site-menu').waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
check(!(await page.locator('#site-menu').isVisible()), 'menu closes on Escape');
await page.goto('about:blank');
await page.goto(`${base}/index.html#contact`); await page.waitForURL(/contact\.html/);
check(page.url().endsWith('contact.html'), 'legacy anchor redirect');
await page.keyboard.press('Tab');
check(await page.evaluate(() => document.activeElement.className === 'skip'), 'skip link first');

await page.goto(`${base}/contact.html?vehicle=tempo#book`);
check((await page.inputValue('#vehicle')) === 'tempo' && (await page.inputValue('#service')) === 'rental', 'prefill');
await page.locator('#service').selectOption('');
await page.locator('button[value="whatsapp"]').click();
check((await page.locator('[aria-invalid="true"]').count()) === 6, `empty submit errors ${await page.locator('[aria-invalid="true"]').count()}`);
check(await page.evaluate(() => document.activeElement.id === 'name'), 'focus first invalid');
if (shots) await page.screenshot({ path: `${shots}/form-errors.png`, fullPage: true });
await page.fill('#name', '   '); await page.locator('#name').blur();
check((await page.getAttribute('#name', 'aria-invalid')) === 'true', 'blank name rejected');
await page.fill('#phone', '12345'); await page.locator('#phone').blur();
check((await page.getAttribute('#phone', 'aria-invalid')) === 'true', 'short phone rejected');
await page.fill('#date', '2020-01-01'); await page.locator('#date').blur();
check((await page.getAttribute('#date', 'aria-invalid')) === 'true', 'past date rejected');
await page.fill('#name', 'Test <img src=x onerror=alert(1)> & Co');
await page.fill('#phone', '+91 90000 00000');
await page.selectOption('#service', 'airport');
await page.fill('#date', '2099-01-02');
await page.fill('#passengers', '9');
await page.fill('#pickup', 'Virudhunagar bus stand');
check((await page.locator('[aria-invalid="true"]').count()) === 0, 'errors clear');
const [popup] = await Promise.all([ctx.waitForEvent('page'), page.locator('button[value="whatsapp"]').click()]);
const wa = new URL(popup.url());
const text = wa.searchParams.get('text') || '';
check(wa.pathname === '/918883299000' && text.includes('Service: Airport packages') && text.includes('Passengers: 9') && text.includes('Vehicle: Tempo Traveller'), `whatsapp message: ${text}`);
check((await page.locator('#form-status').innerText()).includes('not sent yet'), 'honest status');
check((await page.locator('#form-status img').count()) === 0, 'no injection');
/* Optional endpoint: success and failure */
for (const [code, expected] of [[200, 'Enquiry sent'], [500, 'was not sent']]) {
  await page.route('**/enquiry', (r) => r.fulfill({ status: code, body: '{}' }));
  await page.goto(`${base}/contact.html`);
  await page.evaluate((u) => { document.getElementById('booking-form').dataset.endpoint = u; }, `${base}/enquiry`);
  for (const [k, v] of [['name', 'A'], ['phone', '9000000000'], ['date', '2099-01-02'], ['passengers', '2'], ['pickup', 'x']]) await page.fill(`#${k}`, v);
  await page.selectOption('#service', 'day');
  await page.locator('button[value="whatsapp"]').click();
  await page.waitForFunction((t) => document.getElementById('form-status').textContent.includes(t), expected, { timeout: 5000 }).catch(() => {});
  check((await page.locator('#form-status').innerText()).includes(expected), `endpoint ${code}`);
  await page.unroute('**/enquiry');
}
await page.goto(`${base}/contact.html`);
await page.getByRole('button', { name: 'Show map here' }).click();
check((await page.locator('#map-slot iframe').count()) === 1, 'map loads on request');

/* No JavaScript */
const plain = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
const p2 = await plain.newPage();
await p2.goto(`${base}/index.html`);
await p2.locator('label:has(#g-tempo)').click();
check(await p2.locator('[data-for="tempo"]').isVisible(), 'finder works without JS');
await p2.getByRole('button', { name: 'Menu' }).click();
check(await p2.locator('#site-menu').isVisible(), 'menu works without JS');

/* 200% default text size */
for (const width of [320, 390, 768, 1366]) {
  const big = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
  const p3 = await big.newPage();
  const cdp = await big.newCDPSession(p3);
  await cdp.send('Page.enable');
  await cdp.send('Page.setFontSizes', { fontSizes: { standard: 32 } });
  for (const name of pages) {
    await p3.goto(`${base}/${name}.html`, { waitUntil: 'networkidle' });
    const r = await p3.evaluate(() => ({
      root: getComputedStyle(document.documentElement).fontSize,
      overflow: document.documentElement.scrollWidth - innerWidth,
      outside: [...document.querySelectorAll('main *, header *, .dock *')].filter((e) => {
        const b = e.getBoundingClientRect();
        return b.width > 1 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.sr-only,.skip,[popover]') && (b.right > innerWidth + 1 || b.left < -1);
      }).slice(0, 4).map((e) => `${e.tagName}.${e.getAttribute('class')}`),
    }));
    check(r.root === '32px', `${name} ${width}: large text not applied (${r.root})`);
    check(r.overflow <= 0 && !r.outside.length, `${name} ${width} 200% text: overflow ${r.overflow} ${r.outside}`);
    if (shots && name === 'index' && width === 320) await p3.screenshot({ path: `${shots}/large-text-320.png`, fullPage: true });
  }
  await big.close();
}

/* Short screen: every menu link reachable; menu closes when the window widens */
const short = await browser.newContext({ viewport: { width: 320, height: 256 } });
const p4 = await short.newPage();
await p4.goto(`${base}/index.html`);
await p4.getByRole('button', { name: 'Menu' }).click();
const last = p4.locator('#site-menu a').last();
await last.focus();
await p4.waitForTimeout(400);
const lb = await last.boundingBox();
check(lb.y >= 0 && lb.y + lb.height <= 256, `short screen menu link at ${lb.y}`);
await p4.setViewportSize({ width: 1280, height: 800 });
await p4.waitForFunction(() => !document.getElementById('site-menu').matches(':popover-open'), null, { timeout: 3000 }).catch(() => {});
check(!(await p4.evaluate(() => document.getElementById('site-menu').matches(':popover-open'))), 'menu closes on widen');

/* Finder announcement, input edge cases, temple contact */
await page.goto(`${base}/index.html`);
await page.locator('label:has(#g-tempo)').click();
check((await page.locator('#finder-status').textContent()).includes('Tempo Traveller'), 'finder announces');
await page.goto(`${base}/contact.html?vehicle=etios`);
await page.fill('#phone', 'call me 1234567890'); await page.locator('#phone').blur();
check((await page.getAttribute('#phone', 'aria-invalid')) === 'true', 'phone with letters rejected');
await page.fill('#phone', '(04562) 22-66-00'); await page.locator('#phone').blur();
check((await page.getAttribute('#phone', 'aria-invalid')) === 'false', 'formatted phone accepted');
await page.fill('#passengers', ' 40'); await page.locator('#passengers').blur();
check((await page.inputValue('#passengers')) === '40' && (await page.getAttribute('#passengers', 'aria-invalid')) === 'false', 'passengers trimmed');
check((await page.locator('#capacity-note').textContent()).includes('fewer than your 40'), 'capacity note');
await page.selectOption('#vehicle', '');
check((await page.locator('#capacity-note').textContent()) === '', 'capacity note clears');
await page.goto(`${base}/services.html`);
check((await page.locator('.callout a[href^="tel:"]').count()) === 1, 'temple call button');
await p2.goto(`${base}/contact.html`);
check((await p2.locator('button[type="submit"]:visible').count()) === 1 && (await p2.getByRole('button', { name: 'Continue by email' }).isVisible()), 'no-JS shows email only');

console.log(`${passes} passed, ${failures} failed`);
await browser.close(); server.close();
process.exit(failures ? 1 : 0);
