// Shared SEO metadata for the Matrix Translation website.
// Single source of truth for canonical URLs, hreflang alternates,
// per-page descriptions and structured data.

export const SITE = 'https://www.matrix-t.com';

// Page keys are language-neutral paths without trailing slash: '/', '/services', ...
export const PAGES = [
  '/',
  '/services',
  '/products',
  '/about',
  '/contact',
  '/recruit',
];

export const DESCRIPTIONS = {
  zh: {
    '/': '杭州矩阵翻译服务有限公司成立于2016年，专注日中、中日、英中、中英笔译与口译，以及基于自研AI模型的译后编辑（AIPE），覆盖医药、专利、机械、法律、游戏等领域。',
    '/services': '矩阵翻译服务项目：日中、中日、英中、中英、日英、英日笔译，现场口译与在线口译，AI译后编辑（AIPE），术语库制作、校对以及多语言排版本地化。',
    '/products': '矩阵翻译自研产品：MTM 矩阵术语管家（Matrix Terminology Manager）联网验证术语、消除AI幻觉；DTA 达尔文翻译助手（Darwin Translation Assistant）交叉比对、自主进化。',
    '/about': '了解杭州矩阵翻译服务有限公司：2016年成立，累计翻译超1亿字，服务100+企业，以术语先行、严选译员、资深校对、专家精校的矩阵翻译法保障译文品质。',
    '/contact': '联系杭州矩阵翻译服务有限公司获取翻译报价。微信/电话：13386537621，邮箱：trans@matrix-t.com，地址：杭州市西湖区马塍路8号。',
    '/recruit': '杭州矩阵翻译服务有限公司招聘：兼职国内营销专员、兼职海外营销专员（英语）、兼职海外营销专员（日语）。欢迎投递简历至 trans@matrix-t.com。',
    '/contact-success': '感谢您提交翻译需求，矩阵翻译将尽快与您联系。',
  },
  en: {
    '/': 'Matrix Translation Service Co., Ltd. (Hangzhou, China, since 2016) provides Japanese, English and Chinese translation, interpreting and AI-assisted post-editing for pharma, patent, legal, machinery and game clients.',
    '/services': 'Matrix Translation services: Japanese-Chinese, Chinese-Japanese, English-Chinese, Chinese-English, Japanese-English translation; on-site and online interpreting; AI post-editing (AIPE); terminology management, proofreading and DTP localization.',
    '/products': 'Matrix Translation in-house tools: MTM (Matrix Terminology Manager) verifies terminology online to eliminate AI hallucinations; DTA (Darwin Translation Assistant) cross-compares and evolves AI translations for higher quality.',
    '/about': 'About Matrix Translation Service Co., Ltd. — founded in 2016 in Hangzhou, 100M+ characters translated, 100+ enterprise clients, quality ensured by terminology-first workflow, senior translators and expert reviewers.',
    '/contact': 'Contact Matrix Translation Service for a quote. WeChat/Phone: +86 133 8653 7621, Email: trans@matrix-t.com, Address: No. 8 Macheng Road, Xihu District, Hangzhou, China.',
    '/recruit': 'Careers at Matrix Translation Service: part-time domestic marketing specialist, overseas marketing specialist (English), overseas marketing specialist (Japanese). Send your CV to trans@matrix-t.com.',
    '/contact-success': 'Thank you for submitting your translation request. Matrix Translation will contact you shortly.',
  },
  ja: {
    '/': 'マトリックス翻訳サービス（2016年設立、中国杭州）は、日中・中日・英中・中英の翻訳、通訳、自社AIモデルによるポストエディット（AIPE）を提供。医薬、特許、法務、機械、ゲーム分野に対応。',
    '/services': 'マトリックス翻訳のサービス一覧：日中・中日・英中・中英・日英・英日の翻訳、現場通訳・オンライン通訳、AIポストエディット（AIPE）、用語集作成、校正、多言語レイアウト・ローカライズ。',
    '/products': 'マトリックス翻訳の自社製品：MTM（Matrix Terminology Manager）はオンラインで用語を検証しAIハルシネーションを排除。DTA（Darwin Translation Assistant）はクロスチェックでAI翻訳を進化させ高品質な訳文を実現。',
    '/about': '会社概要：マトリックス翻訳サービスは2016年設立、累計翻訳字数1億字以上、100社以上の企業にサービス提供。用語先行・厳選翻訳者・ベテラン校正・専門家精校の手法で品質を保証します。',
    '/contact': 'お問い合わせ・お見積り：WeChat/電話 +86 133 8653 7621、メール trans@matrix-t.com、所在地 中国浙江省杭州市西湖区馬塍路8号。',
    '/recruit': '採用情報：マトリックス翻訳サービスでは、国内マーケティング担当（パートタイム）、海外マーケティング担当（英語・日本語・パートタイム）を募集しています。',
    '/contact-success': 'お問い合わせありがとうございます。担当者より折り返しご連絡いたします。',
  },
};

export const LANG_META = {
  zh: { html: 'zh-CN', og: 'zh_CN', prefix: '' },
  en: { html: 'en', og: 'en_US', prefix: '/en' },
  ja: { html: 'ja', og: 'ja_JP', prefix: '/ja' },
};

// Normalise Astro.url.pathname to a page key (e.g. "/en/about/" -> "/about")
export function pageKey(pathname) {
  let p = pathname.replace(/\/+$/, '');
  if (p === '') return '/';
  if (p === '/en' || p === '/ja') return '/';
  if (p.startsWith('/en/')) p = p.slice(3);
  else if (p.startsWith('/ja/')) p = p.slice(3);
  return p;
}

export function detectLang(pathname) {
  if (pathname === '/en' || pathname.startsWith('/en/')) return 'en';
  if (pathname === '/ja' || pathname.startsWith('/ja/')) return 'ja';
  return 'zh';
}

export function pathFor(lang, key) {
  const prefix = LANG_META[lang].prefix;
  if (key === '/') return prefix + '/';
  return prefix + key + '/';
}

export function canonicalFor(lang, key) {
  return SITE + pathFor(lang, key);
}

export function alternatesFor(key) {
  return [
    { hreflang: 'zh-CN', href: SITE + pathFor('zh', key) },
    { hreflang: 'en', href: SITE + pathFor('en', key) },
    { hreflang: 'ja', href: SITE + pathFor('ja', key) },
    { hreflang: 'x-default', href: SITE + pathFor('zh', key) },
  ];
}

const ORG = {
  '@type': 'Organization',
  '@id': SITE + '/#organization',
  name: '杭州矩阵翻译服务有限公司',
  alternateName: ['Matrix Translation Service Co., Ltd.', 'マトリックス翻訳サービス'],
  url: SITE + '/',
  logo: SITE + '/logo.jpg',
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
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+86-13386537621',
    email: 'trans@matrix-t.com',
    contactType: 'sales',
    availableLanguage: ['zh-CN', 'en', 'ja'],
  },
};

const SERVICE_NAMES = {
  zh: ['日中翻译', '中日翻译', '英中翻译', '中英翻译', '日英翻译', '英日翻译', '现场口译', '在线口译', 'AI译后编辑（AIPE）', '术语库制作', '校对服务', '排版与本地化'],
  en: ['Japanese-Chinese Translation', 'Chinese-Japanese Translation', 'English-Chinese Translation', 'Chinese-English Translation', 'Japanese-English Translation', 'English-Japanese Translation', 'On-site Interpreting', 'Online Interpreting', 'AI Post-Editing (AIPE)', 'Terminology Management', 'Proofreading', 'DTP & Localization'],
  ja: ['日中翻訳', '中日翻訳', '英中翻訳', '中英翻訳', '日英翻訳', '英日翻訳', '現場通訳', 'オンライン通訳', 'AIポストエディット（AIPE）', '用語集作成', '校正サービス', 'レイアウト・ローカライズ'],
};

export function jsonLd(lang, key) {
  const graph = [
    ORG,
    {
      '@type': 'WebSite',
      '@id': SITE + '/#website',
      url: SITE + '/',
      name: 'Matrix Translation Service',
      publisher: { '@id': SITE + '/#organization' },
      inLanguage: ['zh-CN', 'en', 'ja'],
    },
    {
      '@type': 'WebPage',
      '@id': canonicalFor(lang, key),
      url: canonicalFor(lang, key),
      inLanguage: LANG_META[lang].html,
      isPartOf: { '@id': SITE + '/#website' },
    },
  ];

  if (key === '/services') {
    graph.push({
      '@type': 'ItemList',
      name: 'Services',
      itemListElement: SERVICE_NAMES[lang].map((name, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Service', name, provider: { '@id': SITE + '/#organization' } },
      })),
    });
  }

  if (key === '/products') {
    graph.push(
      {
        '@type': 'Product',
        name: 'MTM - Matrix Terminology Manager',
        alternateName: '矩阵术语管家',
        description: 'Automated terminology extraction and online verification to eliminate AI hallucination in translation.',
        brand: { '@type': 'Brand', name: 'Matrix Translation' },
        manufacturer: { '@id': SITE + '/#organization' },
        url: 'https://mtm.matrix-t.com',
      },
      {
        '@type': 'Product',
        name: 'DTA - Darwin Translation Assistant',
        alternateName: '达尔文翻译大臣',
        description: 'Multi-pass AI translation with cross-comparison and self-evolution to produce higher-quality output.',
        brand: { '@type': 'Brand', name: 'Matrix Translation' },
        manufacturer: { '@id': SITE + '/#organization' },
      }
    );
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
