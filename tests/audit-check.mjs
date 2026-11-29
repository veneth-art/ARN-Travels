import { readFileSync, existsSync } from 'node:fs';

const pages = ['index', 'fleet', 'services', 'about', 'contact', 'faq', 'calculator'];
let fail = 0;

for (const p of pages) {
  const file = `dist/${p}.html`;
  if (!existsSync(file)) {
    console.log('MISSING', file);
    fail++;
    continue;
  }
  const html = readFileSync(file, 'utf8');

  // Rule 1: No mention of Trichy
  if (/trich|tiruchi/i.test(html)) {
    console.log(p, 'FAIL mentions Trichy');
    fail++;
  }

  // Rule 2: No en-dash, em-dash, or middot
  if (/[–—·]/.test(html)) {
    console.log(p, 'FAIL contains prohibited character [–—·]');
    fail++;
  }

  // Rule 3: Exactly one <h1>
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) {
    console.log(p, 'FAIL h1 count:', h1s);
    fail++;
  }

  // Rule 4: No duplicate IDs
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dups = ids.filter((item, index) => ids.indexOf(item) !== index);
  if (dups.length) {
    console.log(p, 'FAIL duplicate ids:', dups);
    fail++;
  }

  // Rule 5: Check all image tags have alt attributes
  const imgs = [...html.matchAll(/<img([^>]+)>/g)];
  for (const [, attrs] of imgs) {
    if (!attrs.includes('alt="')) {
      console.log(p, 'FAIL image missing alt attribute:', attrs);
      fail++;
    }
  }

  // Rule 6: Check local links
  for (const [, href] of html.matchAll(/href="([a-z0-9_.-]+\.html[^"]*)"/g)) {
    const [pathWithQuery, hash] = href.split('#');
    const path = pathWithQuery.split('?')[0];
    const target = `dist/${path}`;
    if (!existsSync(target)) {
      console.log(p, 'FAIL broken link:', href);
      fail++;
    } else if (hash) {
      const targetHtml = readFileSync(target, 'utf8');
      if (!targetHtml.includes(`id="${hash}"`)) {
        console.log(p, `FAIL link target #${hash} not found in ${path}`);
        fail++;
      }
    }
  }
}

if (fail === 0) {
  console.log('SUCCESS: All 7 pages passed all content, accessibility & integrity audit checks!');
} else {
  console.error(`FAILED with ${fail} issues.`);
  process.exit(1);
}
