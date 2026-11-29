/** Static build: src/ -> dist/. Run with `npm run build`. */
import { mkdirSync, writeFileSync, copyFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { business } from './src/content.mjs';
import { header, footer, esc } from './src/components.mjs';
import { pages } from './src/pages.mjs';

const out = 'dist';
rmSync(out, { recursive: true, force: true });
for (const dir of ['', 'assets/css', 'assets/js', 'assets/fonts', 'assets/images']) mkdirSync(`${out}/${dir}`, { recursive: true });

const a = business.address;
const schema = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: business.name,
  url: business.url,
  email: business.email,
  telephone: business.phones.map((p) => p.tel),
  address: {
    '@type': 'PostalAddress',
    streetAddress: a.street,
    addressLocality: a.city,
    postalCode: a.postalCode,
    addressRegion: a.region,
    addressCountry: 'IN',
  },
  hasMap: business.mapUrl,
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', ...business.hours.schema },
  sameAs: business.social.map((s) => s.url),
};

/* The current site is one page with #anchors. Send old bookmarks to the new pages. */
const legacyAnchors = `<script>
(function(){var m={"#about":"about.html","#why_choose_us":"about.html","#gallery":"fleet.html","#testimonial":"about.html#words-title","#contact":"contact.html"};if(m[location.hash])location.replace(m[location.hash]);})();
</script>`;

for (const page of pages) {
  const canonical = `${business.url}/${page.file === 'index.html' ? '' : page.file}`;
  const html = `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${business.name}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${business.url}/assets/images/hero-travel.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css">
<script src="assets/js/main.js" defer></script>
${page.file === 'index.html' ? legacyAnchors : ''}
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(page.file)}
<main id="main" tabindex="-1">${page.body}
</main>
${footer()}
</body>
</html>
`;
  writeFileSync(`${out}/${page.file}`, html);
}

const font = (family) => `node_modules/@fontsource-variable/${family}`;
copyFileSync(`${font('bricolage-grotesque')}/files/bricolage-grotesque-latin-wght-normal.woff2`, `${out}/assets/fonts/bricolage.woff2`);
copyFileSync(`${font('figtree')}/files/figtree-latin-wght-normal.woff2`, `${out}/assets/fonts/figtree.woff2`);
for (const [pkg, short] of [['bricolage-grotesque', 'bricolage'], ['figtree', 'figtree']]) {
  copyFileSync(`${font(pkg)}/files/${pkg}-latin-ext-wght-normal.woff2`, `${out}/assets/fonts/${short}-ext.woff2`);
}
copyFileSync(`${font('bricolage-grotesque')}/LICENSE`, `${out}/assets/fonts/LICENSE-bricolage.txt`);
copyFileSync(`${font('figtree')}/LICENSE`, `${out}/assets/fonts/LICENSE-figtree.txt`);
copyFileSync('src/main.js', `${out}/assets/js/main.js`);

writeFileSync(
  `${out}/assets/favicon.svg`,
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><clipPath id="c"><circle cx="16" cy="16" r="16"/></clipPath><g clip-path="url(#c)"><path fill="#b83b0b" d="M0 0h32v18H0z"/><path fill="#fcfefd" d="M0 18h32v3H0z"/><path fill="#0a5c6b" d="M0 21h32v11H0z"/></g></svg>\n',
);
writeFileSync(`${out}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${business.url}/sitemap.xml\n`);
writeFileSync(
  `${out}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${business.url}/${p.file === 'index.html' ? '' : p.file}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);

if (existsSync('src/images')) {
  for (const file of readdirSync('src/images')) {
    copyFileSync(`src/images/${file}`, `${out}/assets/images/${file}`);
  }
}

execFileSync('node', ['node_modules/@tailwindcss/cli/dist/index.mjs', '-i', 'src/styles.css', '-o', `${out}/assets/css/site.css`, '--minify'], { stdio: 'inherit' });
console.log(`Built ${pages.length} pages into ${out}/`);
