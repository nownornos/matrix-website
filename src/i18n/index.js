// Language registry and routing helpers for the Matrix Translation website.
// All pages are generated from content dictionaries in this folder.

import zh from './zh.js';
import zhTw from './zh-tw.js';
import en from './en.js';
import ja from './ja.js';
import ko from './ko.js';
import de from './de.js';
import fr from './fr.js';
import es from './es.js';
import pt from './pt.js';
import ru from './ru.js';
import ar from './ar.js';
import it from './it.js';

export const SITE = 'https://www.matrix-t.com';

// Order used in the language switcher.
export const LANGUAGES = [zh, zhTw, en, ja, ko, de, fr, es, pt, ru, ar, it];
export const LANG_MAP = Object.fromEntries(LANGUAGES.map((l) => [l.code, l]));

export const LANDING_SLUGS = [
  'japanese-chinese',
  'chinese-english',
  'medical-translation',
  'patent-translation',
  'game-localization',
  'legal-translation',
  'interpreting',
  'ai-post-editing',
  'terminology-management',
];

export const LANDING_KEYS = LANDING_SLUGS.map((s) => '/services/' + s);

export const BASE_KEYS = [
  '/',
  '/services',
  '/products',
  '/products/mtm',
  '/products/dta',
  '/about',
  '/faq',
  '/pricing',
  '/contact',
  '/contact-success',
];

export const ALL_KEYS = [...BASE_KEYS, '/recruit', ...LANDING_KEYS];

export function getLanguage(code) {
  return LANG_MAP[code];
}

export function landingSlug(key) {
  if (!key.startsWith('/services/')) return null;
  const slug = key.slice('/services/'.length);
  return LANDING_SLUGS.includes(slug) ? slug : null;
}

export function isKeyAvailable(lang, key) {
  if (!lang) return false;
  const slug = landingSlug(key);
  if (slug) return Boolean(lang.landings && lang.landings[slug]);
  if (key === '/recruit') return Boolean(lang.recruit);
  return BASE_KEYS.includes(key);
}

export function isKeyAvailableInLang(langCode, key) {
  return isKeyAvailable(LANG_MAP[langCode], key);
}

// Path for a language + page key. The default language (zh) lives at the root.
export function pathFor(langCode, key) {
  const lang = typeof langCode === 'string' ? LANG_MAP[langCode] : langCode;
  if (!lang) return '/';
  const prefix = lang.prefix || '';
  if (key === '/') return prefix ? prefix + '/' : '/';
  return prefix + key + '/';
}

export function canonicalFor(langCode, key) {
  return SITE + pathFor(langCode, key);
}

export function alternatesFor(key) {
  const langs = LANGUAGES.filter((l) => isKeyAvailable(l, key));
  const list = langs.map((l) => ({
    hreflang: l.hreflang,
    href: canonicalFor(l.code, key),
  }));
  const fallback = langs.find((l) => l.code === 'zh') || langs[0];
  if (fallback) list.push({ hreflang: 'x-default', href: canonicalFor(fallback.code, key) });
  return list;
}

// Language switcher entries for the current page.
export function switchLinksFor(key, currentCode) {
  return LANGUAGES.filter((l) => isKeyAvailable(l, key)).map((l) => ({
    code: l.code,
    label: l.label,
    hreflang: l.hreflang,
    href: pathFor(l.code, key),
    active: l.code === currentCode,
  }));
}

// Path only when the page exists in this language; otherwise null.
export function exactPath(lang, key) {
  const l = typeof lang === 'string' ? LANG_MAP[lang] : lang;
  if (!l || !key) return null;
  return isKeyAvailable(l, key) ? pathFor(l.code, key) : null;
}

// Like exactPath, but degrades gracefully to the closest existing page so a
// link never 404s in a language that only has the core pages.
export function resolvePath(lang, key) {
  const l = typeof lang === 'string' ? LANG_MAP[lang] : lang;
  if (!l) return '/';
  if (!key) return pathFor(l.code, '/');
  if (!key.startsWith('/')) return key; // external URL or mailto/tel
  if (isKeyAvailable(l, key)) return pathFor(l.code, key);
  if (key.startsWith('/services/')) return pathFor(l.code, '/services');
  if (key.startsWith('/products/')) return pathFor(l.code, '/products');
  if (key === '/recruit') return pathFor(l.code, '/contact');
  return pathFor(l.code, '/');
}

// Landing pages that exist in a given language, as [{ slug, key, label }].
export function landingsFor(langCode) {
  const lang = typeof langCode === 'string' ? LANG_MAP[langCode] : langCode;
  if (!lang || !lang.landings) return [];
  return LANDING_SLUGS.filter((s) => lang.landings[s]).map((s) => ({
    slug: s,
    key: '/services/' + s,
    label: lang.landings[s].h1,
    icon: lang.landings[s].icon,
  }));
}

function routeSlug(lang, key) {
  const base = (lang.prefix || '').replace(/^\//, '');
  if (key === '/') return base || undefined;
  return (base ? base + key : key).replace(/^\//, '');
}

// Flat list for Astro getStaticPaths. Root page keeps slug undefined.
export function allRoutes() {
  const routes = [];
  for (const lang of LANGUAGES) {
    for (const key of ALL_KEYS) {
      if (!isKeyAvailable(lang, key)) continue;
      routes.push({ langCode: lang.code, key, slug: routeSlug(lang, key) });
    }
  }
  return routes;
}
