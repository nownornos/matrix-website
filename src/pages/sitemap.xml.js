import {
  SITE,
  LANGUAGES,
  ALL_KEYS,
  isKeyAvailable,
  pathFor,
  alternatesFor,
} from '../i18n/index.js';

// Pages that must not be indexed and therefore stay out of the sitemap.
const EXCLUDE = new Set(['/contact-success']);

export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = [];

  for (const lang of LANGUAGES) {
    for (const key of ALL_KEYS) {
      if (EXCLUDE.has(key) || !isKeyAvailable(lang, key)) continue;
      const loc = SITE + pathFor(lang.code, key);
      const links = alternatesFor(key)
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
        .join('\n');
      urls.push(
        `  <url>\n    <loc>${loc}</loc>\n${links}\n    <lastmod>${lastmod}</lastmod>\n  </url>`
      );
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
