// Portfolio Configuration & Content Data for Vignesh — Digital Marketing Executive

export const PROFILE = {
  name: 'Vignesh',
  role: 'Digital Marketing Executive',
  tagline:
    'Data-driven Digital Marketing Executive specializing in Technical & On-Page SEO Audits, Meta Ads, Google Ads, Google Tag Manager (GTM), and GA4 performance analytics.',
  location: 'India (Open to On-Site, Hybrid & Remote)',
  languages: 'Tamil, English',
  availability: 'Immediate Joiner / Full-Time',
  experienceFocus: 'SEO Audits • Meta Ads • Google Ads • GTM & GA4',
  email: 'vignesh.digitalmarketing@gmail.com',
  whatsappNumber: '919876543210',
  whatsappDisplay: '+91 98765 43210',
  defaultWhatsappMessage:
    'Hello Vignesh, I viewed your Digital Marketing Executive portfolio and would like to connect regarding an opportunity.',
};

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'linkedin.com/in/vignesh-digital-marketing',
    url: 'https://www.linkedin.com/in/vignesh-digital-marketing',
    color: '#0A66C2',
    description: 'Professional experience, certifications & marketing network',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@vignesh.digitalmarketing',
    url: 'https://www.instagram.com/vignesh.digitalmarketing',
    color: '#E1306C',
    description: 'Reels hooks, ad creative breakdowns & growth tips',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@vigneshdigitalmarketing',
    url: 'https://www.youtube.com/@vigneshdigitalmarketing',
    color: '#FF0000',
    description: 'SEO audit walkthroughs & Google/Meta Ads tutorials',
  },
];

export const SKILLS = [
  {
    id: 'seo',
    category: 'SEO & Organic Growth',
    badge: 'Search Visibility',
    accent: 'blue',
    summary:
      'End-to-end site crawling, technical fixes, keyword gap analysis, and search console reporting.',
    items: [
      'Technical SEO Audits',
      'On-Page & Off-Page SEO',
      'Keyword Research & Clustering',
      'Google Search Console',
      'Schema Markup (JSON-LD)',
      'Core Web Vitals Optimization',
      'XML Sitemap & Robots.txt',
      'Screaming Frog / SEMrush / Ahrefs',
    ],
  },
  {
    id: 'meta-ads',
    category: 'Meta Ads (FB & IG)',
    badge: 'Paid Social',
    accent: 'indigo',
    summary:
      'Full-funnel Facebook & Instagram campaigns engineered for leads, traffic, and e-commerce ROAS.',
    items: [
      'Meta Ads Manager (ABO / CBO)',
      'Lead Generation & Conversion Funnels',
      'Meta Pixel & Conversions API',
      'Custom & Lookalike Audiences',
      'Reels & Carousel Creative Strategy',
      'A/B Creative & Hook Testing',
      'Retargeting & Dynamic Product Ads',
      'WhatsApp Click-to-Chat Ads',
    ],
  },
  {
    id: 'google-ads',
    category: 'Google Ads (Search & PMax)',
    badge: 'Paid Search',
    accent: 'emerald',
    summary:
      'High-intent Search, Display, and Performance Max campaigns focused on Quality Score & lower CPA.',
    items: [
      'Search & Performance Max (PMax)',
      'Keyword Planner & Match Types',
      'Negative Keyword Sculpting',
      'Responsive Search Ads (RSAs)',
      'Ad Extensions & Asset Groups',
      'Target CPA / Target ROAS Bidding',
      'Quality Score Optimization',
      'Display & YouTube Remarketing',
    ],
  },
  {
    id: 'analytics',
    category: 'Analytics, GTM & Social',
    badge: 'Tracking & Growth',
    accent: 'amber',
    summary:
      'Accurate server/client conversion tracking via GTM & GA4 paired with social & content marketing.',
    items: [
      'Google Tag Manager (GTM)',
      'Google Analytics 4 (GA4)',
      'dataLayer Event Architecture',
      'UTM Campaign Attribution',
      'Looker Studio Reporting',
      'LinkedIn, Instagram & YouTube Growth',
      'Landing Page CRO',
      'Ad Copywriting & Funnel Audits',
    ],
  },
];

export const DEFAULT_PDF_DOCS = [
  {
    id: 'seo-technical-sample',
    category: 'seo',
    title: 'Technical SEO Audit Report',
    subtitle: 'Crawl Health, Core Web Vitals & Schema Markup',
    dateLabel: 'Sample Audit PDF',
    tags: ['Technical SEO', 'Core Web Vitals', 'GSC'],
    highlights: [
      'Crawl & indexability diagnostics (404s, canonicals, sitemaps)',
      'LCP / CLS speed improvements & mobile usability checks',
      'JSON-LD Schema & GTM conversion tracking setup',
    ],
    url: '/pdfs/seo-audit-technical-report.pdf',
    fileName: 'seo-audit-technical-report.pdf',
    isSample: true,
  },
  {
    id: 'seo-onpage-sample',
    category: 'seo',
    title: 'On-Page & Keyword Gap SEO Audit',
    subtitle: 'Search Intent Mapping, Meta Tags & Local SEO',
    dateLabel: 'Sample Audit PDF',
    tags: ['On-Page SEO', 'Keyword Gap', 'Local SEO'],
    highlights: [
      '120+ high-intent keywords clustered into clean topic silos',
      'Title tag, meta description & H1-H3 semantic optimization',
      'Google Business Profile & competitor backlink gap plan',
    ],
    url: '/pdfs/seo-audit-onpage-checklist.pdf',
    fileName: 'seo-audit-onpage-checklist.pdf',
    isSample: true,
  },
  {
    id: 'meta-ads-sample',
    category: 'meta',
    title: 'Meta Ads Full-Funnel Campaign',
    subtitle: 'Facebook Feed, Instagram Reels & WhatsApp Leads',
    dateLabel: 'Meta Ads PDF',
    tags: ['Facebook & IG', 'Pixel & CAPI', '3.8x ROAS Target'],
    highlights: [
      'TOF / MOF / BOF campaign budget & audience architecture',
      'Lookalike 1% + interest stack + Reels UGC creative testing',
      'Pixel & GTM event setup with CTR & CPL benchmarks',
    ],
    url: '/pdfs/meta-ads-campaign-example.pdf',
    fileName: 'meta-ads-campaign-example.pdf',
    isSample: true,
  },
  {
    id: 'google-ads-sample',
    category: 'google',
    title: 'Google Ads Search & PMax Campaign',
    subtitle: 'High-Intent Keywords, RSAs & Quality Score 8+',
    dateLabel: 'Google Ads PDF',
    tags: ['Search & PMax', 'Target CPA', 'Enhanced Conv.'],
    highlights: [
      'Exact & phrase match ad groups + 150+ negative keywords',
      '15-headline Responsive Search Ads + full asset extensions',
      'Enhanced Conversions & GTM dataLayer purchase triggers',
    ],
    url: '/pdfs/google-ads-campaign-example.pdf',
    fileName: 'google-ads-campaign-example.pdf',
    isSample: true,
  },
  {
    id: 'vignesh-resume-default',
    category: 'resume',
    title: 'Vignesh — Digital Marketing Executive Resume',
    subtitle: 'Updated CV covering SEO Audits, Meta Ads, Google Ads & GTM',
    dateLabel: 'Official Resume PDF',
    tags: ['Resume / CV', 'PDF Format', 'Immediate Joiner'],
    highlights: [
      'Core Skills: SEO, Meta Ads, Google Ads, GTM & GA4',
      'Tools: Search Console, SEMrush, Ahrefs, Looker Studio',
      'Languages: Tamil & English | Full-Time Ready',
    ],
    url: '/pdfs/vignesh-resume.pdf',
    fileName: 'vignesh-resume.pdf',
    isSample: true,
  },
];

export const CAMPAIGN_PLATFORMS = {
  meta: {
    key: 'meta',
    name: 'Meta Ads Campaign Creation',
    platformLabel: 'Facebook • Instagram • WhatsApp Ads',
    badgeText: 'META ADS',
    summary:
      'Visual storytelling and demand-generation funnels built inside Meta Ads Manager across Feeds, Reels, and Stories.',
    blueprint: [
      { label: 'Campaign Objective', value: 'Leads / Sales Conversions (ABO & CBO)' },
      { label: 'Audience Strategy', value: 'Broad + Interest Stacks + 1% Lookalikes + Retargeting' },
      { label: 'Creative Angles', value: 'UGC Video Hooks, Carousel Benefits, Offer Static Ads' },
      { label: 'Core KPIs Tracked', value: 'Hook Rate, CTR, CPL, CPM, Blended ROAS' },
    ],
  },
  google: {
    key: 'google',
    name: 'Google Ads Campaign Creation',
    platformLabel: 'Search • Performance Max • Display • YouTube',
    badgeText: 'GOOGLE ADS',
    summary:
      'Intent-capture search and multi-channel Performance Max campaigns structured for high Quality Score and efficient CPA.',
    blueprint: [
      { label: 'Campaign Types', value: 'High-Intent Search, Performance Max, Brand & Remarketing' },
      { label: 'Keyword Architecture', value: 'Exact & Phrase Match Clusters + Negative Keyword Lists' },
      { label: 'Ad Assets & Copy', value: 'RSAs (15 Headlines), Sitelinks, Callouts & Lead Extensions' },
      { label: 'Core KPIs Tracked', value: 'Quality Score, Search Imp. Share, CPC, Conv. Rate, CPA' },
    ],
  },
};

/**
 * Build a WhatsApp chat URL using the configured WhatsApp number.
 * @param {string} [message]
 * @returns {string}
 */
export function getWhatsAppUrl(message = PROFILE.defaultWhatsappMessage) {
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Push a structured analytics event to window.dataLayer for Google Tag Manager.
 * @param {string} eventName
 * @param {Record<string, unknown>} [payload]
 */
export function pushDataLayerEvent(eventName, payload = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    portfolio_owner: PROFILE.name,
    ...payload,
  });
}
