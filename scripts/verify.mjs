// Post-build QA: validates SEO tags, structured data, headings and internal links.
import fs from 'fs';
import path from 'path';

const DIST = 'dist';
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})(DIST);

const exists = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) return true;
  let p = path.join(DIST, decodeURI(clean));
  if (clean.endsWith('/')) p = path.join(p, 'index.html');
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return true;
  return fs.existsSync(path.join(p, 'index.html'));
};

const problems = [];
let totalLd = 0;

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = file.replace(/\\/g, '/');
  const add = (msg) => problems.push(`${rel}: ${msg}`);

  const noindex = /<meta name="robots" content="noindex/.test(html);
  if (rel.endsWith('404.html') || noindex) {
    // Error and thank-you pages are intentionally kept out of the index.
    continue;
  }

  if (!/<title>[^<]{10,}<\/title>/.test(html)) add('missing/short title');
  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  if (!desc || desc[1].length < 50) add('missing/short description');
  if (/<meta name="description" content="[^"]*undefined/.test(html)) add('undefined in description');

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canonical) add('missing canonical');
  else if (!canonical[1].startsWith('https://www.matrix-t.com/')) add('bad canonical ' + canonical[1]);

  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
  if (alternates.length < 2) add('too few hreflang alternates');

  const htmlTag = html.match(/<html[^>]*>/)?.[0] || '';
  if (!htmlTag.includes('lang=')) add('missing html lang');

  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) add(`h1 count = ${h1s}`);

  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (lds.length === 0) add('missing JSON-LD');
  for (const m of lds) {
    totalLd++;
    try {
      JSON.parse(m[1]);
    } catch (e) {
      add('invalid JSON-LD: ' + e.message);
    }
  }

  if (/undefined|NaN|\[object Object\]/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) {
    add('template artifact in output');
  }

  for (const m of html.matchAll(/href="(\/[^"#]*|https:\/\/www\.matrix-t\.com[^"]*)"/g)) {
    let href = m[1];
    if (href.startsWith('https://www.matrix-t.com')) href = href.slice('https://www.matrix-t.com'.length) || '/';
    if (href.startsWith('/_astro')) continue;
    if (!exists(href)) add('broken internal link ' + href);
  }
}

console.log(`pages: ${files.length}, json-ld blocks: ${totalLd}`);
if (problems.length) {
  console.log(`problems: ${problems.length}`);
  const shown = problems.slice(0, 60);
  for (const p of shown) console.log(' - ' + p);
  if (problems.length > shown.length) console.log(` ... and ${problems.length - shown.length} more`);
  process.exitCode = 1;
} else {
  console.log('all checks passed');
}
