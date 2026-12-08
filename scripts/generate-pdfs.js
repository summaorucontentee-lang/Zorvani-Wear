// Generates valid, structured PDF documents for Vignesh's Portfolio.
// If a PDF file already exists (e.g. replaced by user with real audit/resume PDF),
// it is preserved unless --force is passed.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PDF_DIR = path.resolve(__dirname, '..', 'src', 'pdfs');

function escapePdfText(str) {
  return String(str)
    .replace(/[^\x20-\x7E]/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

/**
 * Build a minimal, standards-compliant PDF 1.4 buffer with exact xref byte offsets.
 * @param {string} title
 * @param {string} subtitle
 * @param {Array<{heading: string, lines: string[]}>} sections
 * @returns {Buffer}
 */
export function buildPdfBuffer(title, subtitle, sections) {
  const cmds = [];
  // Top header banner (Deep Navy #0F172A -> 0.059 0.090 0.165)
  cmds.push('0.059 0.090 0.165 rg');
  cmds.push('0 742 612 100 re f');

  // Accent bar (#3B82F6 -> 0.231 0.510 0.965)
  cmds.push('0.231 0.510 0.965 rg');
  cmds.push('0 738 612 4 re f');

  // Title text in white
  cmds.push('BT');
  cmds.push('/F2 20 Tf');
  cmds.push('1 1 1 rg');
  cmds.push(`48 796 Td (${escapePdfText(title)}) Tj`);
  cmds.push('/F1 11 Tf');
  cmds.push('0.80 0.85 0.95 rg');
  cmds.push(`0 -22 Td (${escapePdfText(subtitle)}) Tj`);
  cmds.push('ET');

  let y = 702;

  for (const section of sections) {
    if (y < 90) break;
    // Section heading
    cmds.push('BT');
    cmds.push('/F2 13 Tf');
    cmds.push('0.059 0.090 0.165 rg');
    cmds.push(`48 ${y} Td (${escapePdfText(section.heading)}) Tj`);
    cmds.push('ET');
    y -= 6;

    // Underline
    cmds.push('0.88 0.91 0.94 rg');
    cmds.push(`48 ${y} 516 1 re f`);
    y -= 16;

    for (const line of section.lines) {
      if (y < 60) break;
      cmds.push('BT');
      cmds.push('/F1 10.5 Tf');
      cmds.push('0.20 0.25 0.33 rg');
      cmds.push(`54 ${y} Td (${escapePdfText(line)}) Tj`);
      cmds.push('ET');
      y -= 15;
    }
    y -= 10;
  }

  // Footer
  cmds.push('BT');
  cmds.push('/F1 9 Tf');
  cmds.push('0.45 0.50 0.58 rg');
  cmds.push(`48 36 Td (${escapePdfText('Vignesh | Digital Marketing Executive Portfolio - Replace with your custom PDF anytime')}) Tj`);
  cmds.push('ET');

  const streamContent = cmds.join('\n');
  const streamLen = Buffer.byteLength(streamContent, 'ascii');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamLen} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  const header = '%PDF-1.4\n';
  const chunks = [Buffer.from(header, 'ascii')];
  const offsets = [0];
  let currentOffset = Buffer.byteLength(header, 'ascii');

  for (const obj of objects) {
    offsets.push(currentOffset);
    const buf = Buffer.from(obj, 'ascii');
    chunks.push(buf);
    currentOffset += buf.length;
  }

  const xrefOffset = currentOffset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  xref += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  chunks.push(Buffer.from(xref, 'ascii'));
  return Buffer.concat(chunks);
}

export const PORTFOLIO_PDFS = [
  {
    filename: 'seo-audit-technical-report.pdf',
    title: 'Technical SEO Audit Report (Sample)',
    subtitle: 'Prepared by Vignesh | Digital Marketing Executive',
    sections: [
      {
        heading: '1. Executive Summary & Crawl Health',
        lines: [
          '- Scope: Full site crawl, indexability, Core Web Vitals, and structured data check.',
          '- Findings: 18 missing meta descriptions, 7 duplicate H1 tags, 4 broken 404 internal links.',
          '- Action Plan: XML Sitemap cleanup, canonical tag enforcement, robots.txt optimization.',
        ],
      },
      {
        heading: '2. Core Web Vitals & Page Speed Optimization',
        lines: [
          '- LCP improved from 4.1s to 1.9s via next-gen image compression & lazy loading.',
          '- CLS stabilized below 0.05 by setting explicit image dimensions and font preloading.',
          '- Mobile usability audit passed across all primary commercial & blog templates.',
        ],
      },
      {
        heading: '3. Schema Markup & Google Search Console Tracking',
        lines: [
          '- Implemented Organization, BreadcrumbList, Product, and FAQ JSON-LD schemas.',
          '- Connected GA4 + Google Tag Manager (GTM) conversion triggers for organic leads.',
          '- Estimated Organic Traffic Uplift: +42% within 90 days of implementation.',
        ],
      },
    ],
  },
  {
    filename: 'seo-audit-onpage-checklist.pdf',
    title: 'On-Page & Keyword Gap SEO Audit (Sample)',
    subtitle: 'Prepared by Vignesh | Digital Marketing Executive',
    sections: [
      {
        heading: '1. Keyword Research & Search Intent Mapping',
        lines: [
          '- Clustered 120+ high-intent commercial and informational keywords into topic silos.',
          '- Identified 25 low-difficulty quick-win keywords ranking in positions 11-20.',
          '- Mapped primary & secondary keywords to dedicated landing pages (zero cannibalization).',
        ],
      },
      {
        heading: '2. On-Page Optimization Blueprint',
        lines: [
          '- Rewrote Title Tags (<60 chars) and Meta Descriptions (<155 chars) to boost CTR.',
          '- Structured clean H1 -> H2 -> H3 hierarchy with semantic LSI entities.',
          '- Added descriptive ALT attributes and contextual internal anchor links.',
        ],
      },
      {
        heading: '3. Local SEO & Off-Page Authority',
        lines: [
          '- Google Business Profile optimization (categories, NAP consistency, Q&A, updates).',
          '- Competitor backlink gap analysis and toxic link disavow review.',
        ],
      },
    ],
  },
  {
    filename: 'meta-ads-campaign-example.pdf',
    title: 'Meta Ads Campaign Creation Case Study (Sample)',
    subtitle: 'Facebook & Instagram Funnel Strategy | By Vignesh',
    sections: [
      {
        heading: '1. Campaign Structure (Full-Funnel ABO/CBO)',
        lines: [
          '- Platform: Meta Ads Manager (Facebook Feed, Instagram Reels, Stories, Explore).',
          '- Objective: Leads & Website Conversions (Pixel + Conversions API verified via GTM).',
          '- Budget Split: 60% Cold Prospecting (TOF), 25% Warm Retargeting (MOF), 15% DPA/Offer (BOF).',
        ],
      },
      {
        heading: '2. Audience Targeting & Creative Testing Matrix',
        lines: [
          '- Audiences: Broad + Interest Stacks + 1% Lookalike (Website Purchasers / High-Intent Leads).',
          '- Ad Formats: 3x Short-Form UGC Reels Hooks, 2x Carousel Product/Service Breakdowns.',
          '- Copywriting: PAS (Problem-Agitate-Solve) framework with clear WhatsApp & Landing CTAs.',
        ],
      },
      {
        heading: '3. Sample Performance Benchmarks & Optimization',
        lines: [
          '- CTR (Link Click-Through Rate): 2.45% | Hook Rate (3-sec video view): 38%.',
          '- Cost Per Lead (CPL): Reduced by 31% after cutting underperforming placements.',
          '- Blended ROAS Target: 3.8x with weekly creative refresh cadence.',
        ],
      },
    ],
  },
  {
    filename: 'google-ads-campaign-example.pdf',
    title: 'Google Ads Campaign Creation Case Study (Sample)',
    subtitle: 'Search & Performance Max Architecture | By Vignesh',
    sections: [
      {
        heading: '1. Account & Campaign Architecture',
        lines: [
          '- Campaign 1: High-Intent Search (Exact & Phrase Match SKAG/STAG themed ad groups).',
          '- Campaign 2: Performance Max (Asset groups segmented by category + audience signals).',
          '- Campaign 3: Brand Protection Search + Display Remarketing for cart/lead abandoners.',
        ],
      },
      {
        heading: '2. Ad Copy, Extensions & Negative Keywords',
        lines: [
          '- Responsive Search Ads (RSAs): 15 Headlines + 4 Descriptions pinned by value prop.',
          '- Assets Enabled: Sitelinks, Callouts, Structured Snippets, Call & Lead Form extensions.',
          '- Negative Keyword List: 150+ irrelevant terms excluded to prevent wasted ad spend.',
        ],
      },
      {
        heading: '3. Bidding, Quality Score & GTM Conversion Tracking',
        lines: [
          '- Bid Strategy: Maximize Conversions -> Target CPA / Target ROAS post-learning phase.',
          '- Quality Score Focus: 8/10+ via tight keyword-to-ad-to-landing-page message match.',
          '- Tracking: Enhanced Conversions & GTM dataLayer purchase/lead event firing.',
        ],
      },
    ],
  },
  {
    filename: 'vignesh-resume.pdf',
    title: 'VIGNESH - RESUME',
    subtitle: 'Digital Marketing Executive | SEO, Meta Ads, Google Ads, GTM & GA4',
    sections: [
      {
        heading: 'Profile Summary',
        lines: [
          'Results-focused Digital Marketing Executive skilled in Technical & On-Page SEO Audits,',
          'Google Ads (Search, Display, PMax), Meta Ads Manager, Google Tag Manager (GTM), and GA4.',
          'Passionate about turning data insights into measurable traffic, leads, and ROI.',
        ],
      },
      {
        heading: 'Core Competencies',
        lines: [
          '- SEO: Technical Audits, Keyword Research, On-Page/Off-Page SEO, Search Console, Schema.',
          '- Paid Ads: Meta Ads (FB/IG Funnel, Pixel, CAPI), Google Ads (Search, PMax, Bidding).',
          '- Analytics: Google Tag Manager (GTM), GA4 Events, dataLayer, Looker Studio, UTMs.',
          '- Social & Content: LinkedIn, Instagram, YouTube Growth, Ad Copy, WhatsApp Marketing.',
        ],
      },
      {
        heading: 'Tools & Platforms',
        lines: [
          'Google Ads | Meta Business Suite | Google Tag Manager | GA4 | Google Search Console',
          'SEMrush | Ahrefs | Screaming Frog | Looker Studio | Canva | WordPress | Excel / Sheets',
        ],
      },
      {
        heading: 'Personal Details',
        lines: [
          'Name: Vignesh | Target Role: Digital Marketing Executive | Languages: Tamil, English',
          'Portfolio: https://www.zorvaniwear.shop | Availability: Immediate / Full-Time',
        ],
      },
    ],
  },
];

export function generateAllPdfs(force = false) {
  fs.mkdirSync(PDF_DIR, { recursive: true });
  const generated = [];

  for (const spec of PORTFOLIO_PDFS) {
    const outPath = path.join(PDF_DIR, spec.filename);
    if (!fs.existsSync(outPath) || force) {
      const buf = buildPdfBuffer(spec.title, spec.subtitle, spec.sections);
      fs.writeFileSync(outPath, buf);
      generated.push({ filename: spec.filename, status: 'written', bytes: buf.length });
    } else {
      generated.push({ filename: spec.filename, status: 'preserved' });
    }
  }
  return generated;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isMain) {
  const force = process.argv.includes('--force');
  const results = generateAllPdfs(force);
  for (const r of results) {
    console.log(`PDF ${r.status}: src/pdfs/${r.filename}${r.bytes ? ` (${r.bytes} bytes)` : ''}`);
  }
}
