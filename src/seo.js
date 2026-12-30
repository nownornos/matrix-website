// Structured data (schema.org) builders for every page and language.
// All user-visible strings come from the i18n dictionaries.

import { SITE, LANGUAGES, canonicalFor } from './i18n/index.js';

export { SITE };

const ORG = {
  '@type': 'Organization',
  '@id': SITE + '/#organization',
  name: '杭州矩阵翻译服务有限公司',
  alternateName: [
    'Matrix Translation Service Co., Ltd.',
    '杭州矩阵翻译服务有限公司',
    'マトリックス翻訳サービス',
  ],
  url: SITE + '/',
  logo: SITE + '/logo-trim.png',
  foundingDate: '2016',
  email: 'trans@matrix-t.com',
  telephone: '+86-13386537621',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '西湖区马塍路8号',
    addressLocality: '杭州市',
    addressRegion: '浙江省',
    addressCountry: 'CN',
  },
  // Registered (legal) address differs from the office address; expose both so
  // search engines and business directories see a consistent explanation.
  location: {
    '@type': 'Place',
    name: 'Registered office',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '滨江区聚业路28号',
      addressLocality: '杭州市',
      addressRegion: '浙江省',
      addressCountry: 'CN',
    },
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+86-13386537621',
    email: 'trans@matrix-t.com',
    contactType: 'sales',
    availableLanguage: LANGUAGES.map((l) => l.hreflang),
  },
};

// Trail of { name, url } for the visible breadcrumb and BreadcrumbList schema.
export function breadcrumbs(lang, key) {
  const home = { name: lang.ui.breadcrumbHome, url: canonicalFor(lang.code, '/') };
  if (key === '/') return [];
  if (key.startsWith('/services/')) {
    const landing = lang.landings[key.slice('/services/'.length)];
    return [
      home,
      { name: lang.ui.breadcrumbServices, url: canonicalFor(lang.code, '/services') },
      { name: landing ? landing.h1 : key, url: canonicalFor(lang.code, key) },
    ];
  }
  if (key === '/services') return [home, { name: lang.ui.breadcrumbServices, url: canonicalFor(lang.code, key) }];
  if (key === '/products') return [home, { name: lang.ui.breadcrumbProducts, url: canonicalFor(lang.code, key) }];
  if (key.startsWith('/products/')) {
    return [
      home,
      { name: lang.ui.breadcrumbProducts, url: canonicalFor(lang.code, '/products') },
      { name: lang.productDetail[key.slice('/products/'.length)].h1, url: canonicalFor(lang.code, key) },
    ];
  }
  if (key === '/about') return [home, { name: lang.about.h1, url: canonicalFor(lang.code, key) }];
  if (key === '/faq') return [home, { name: lang.faq.h1, url: canonicalFor(lang.code, key) }];
  if (key === '/pricing') return [home, { name: lang.pricing.h1, url: canonicalFor(lang.code, key) }];
  if (key === '/contact') return [home, { name: lang.contact.h1, url: canonicalFor(lang.code, key) }];
  if (key === '/recruit') return [home, { name: lang.recruit.h1, url: canonicalFor(lang.code, key) }];
  if (key === '/contact-success') {
    return [home, { name: lang.contact.success.h1, url: canonicalFor(lang.code, key) }];
  }
  return [home, { name: lang.siteName, url: canonicalFor(lang.code, '/') }];
}

function faqPage(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

function servicesItemList(lang) {
  const items = [];
  for (const p of lang.services.pairs || []) {
    items.push({ name: p.title, description: p.desc, key: p.key });
  }
  for (const o of lang.services.other || []) {
    items.push({ name: o.title, description: o.desc, key: o.key });
  }
  if (lang.landings) {
    for (const [slug, l] of Object.entries(lang.landings)) {
      items.push({ name: l.h1, description: l.lead, key: '/services/' + slug });
    }
  }
  return {
    '@type': 'ItemList',
    name: lang.services.h1,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: it.name,
        description: it.description,
        provider: { '@id': ORG['@id'] },
        ...(it.key && lang.landings && lang.landings[it.key.replace('/services/', '')]
          ? { url: canonicalFor(lang.code, it.key) }
          : {}),
      },
    })),
  };
}

export function jsonLd(lang, key) {
  const meta = lang.meta[key] || lang.meta['/'];
  const url = canonicalFor(lang.code, key);
  const crumbs = breadcrumbs(lang, key);

  const page = {
    '@type': key === '/contact' ? 'ContactPage' : key === '/about' ? 'AboutPage' : 'WebPage',
    '@id': url + '#webpage',
    url,
    name: meta.title,
    description: meta.desc,
    inLanguage: lang.hreflang,
    isPartOf: { '@id': SITE + '/#website' },
    about: { '@id': ORG['@id'] },
    ...(crumbs.length > 1
      ? {
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map((c, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: c.name,
              item: c.url,
            })),
          },
        }
      : {}),
  };

  const graph = [
    ORG,
    {
      '@type': 'WebSite',
      '@id': SITE + '/#website',
      url: SITE + '/',
      name: 'Matrix Translation Service',
      publisher: { '@id': ORG['@id'] },
      inLanguage: LANGUAGES.map((l) => l.hreflang),
    },
    page,
  ];

  if (key === '/') {
    graph.push({
      '@type': 'ProfessionalService',
      '@id': SITE + '/#service',
      name: lang.siteName,
      description: meta.desc,
      url,
      image: SITE + '/og-image.png',
      telephone: '+86-13386537621',
      email: 'trans@matrix-t.com',
      address: ORG.address,
      parentOrganization: { '@id': ORG['@id'] },
      availableLanguage: LANGUAGES.map((l) => l.hreflang),
      areaServed: { '@type': 'Place', name: 'Worldwide' },
    });
  }

  if (key === '/services') graph.push(servicesItemList(lang));

  if (key === '/products') {
    graph.push(
      {
        '@type': 'Product',
        '@id': url + '#mtm',
        name: 'MTM - Matrix Terminology Manager',
        alternateName: lang.products.mtm.fullName,
        description: lang.products.mtm.desc,
        brand: { '@type': 'Brand', name: 'Matrix Translation' },
        manufacturer: { '@id': ORG['@id'] },
        url: 'https://mtm.matrix-t.com',
      },
      {
        '@type': 'Product',
        '@id': url + '#dta',
        name: 'DTA - Darwin Translation Assistant',
        alternateName: lang.products.dta.fullName,
        description: lang.products.dta.desc,
        brand: { '@type': 'Brand', name: 'Matrix Translation' },
        manufacturer: { '@id': ORG['@id'] },
        url,
      }
    );
  }

  if (key === '/products/mtm' || key === '/products/dta') {
    const id = key.slice('/products/'.length);
    const detail = lang.productDetail[id];
    const product = lang.products[id];
    graph.push({
      '@type': 'Product',
      '@id': url + '#product',
      name: detail.h1,
      alternateName: product.fullName,
      description: detail.lead,
      brand: { '@type': 'Brand', name: 'Matrix Translation' },
      manufacturer: { '@id': ORG['@id'] },
      url: id === 'mtm' ? 'https://mtm.matrix-t.com' : url,
    });
    if (detail.faqs) graph.push(faqPage(detail.faqs));
  }

  if (key === '/faq') graph.push(faqPage(lang.faq.items));

  if (key === '/contact') graph.push(faqPage(lang.contact.faqs));

  if (key.startsWith('/services/')) {
    const landing = lang.landings[key.slice('/services/'.length)];
    if (landing) {
      graph.push({
        '@type': 'Service',
        '@id': url + '#service',
        name: landing.h1,
        serviceType: landing.h1,
        description: landing.metaDesc,
        url,
        provider: { '@id': ORG['@id'] },
        availableLanguage: LANGUAGES.map((l) => l.hreflang),
        areaServed: { '@type': 'Place', name: 'Worldwide' },
      });
      if (landing.faqs) graph.push(faqPage(landing.faqs));
    }
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
