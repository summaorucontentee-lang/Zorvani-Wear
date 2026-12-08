import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  PROFILE,
  SOCIAL_LINKS,
  SKILLS,
  DEFAULT_PDF_DOCS,
  CAMPAIGN_PLATFORMS,
  getWhatsAppUrl,
} from '../../src/js/portfolio-data.js';
import {
  validatePdfUpload,
  formatFileSize,
} from '../../src/js/pdf-vault.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..');

describe('Portfolio Configuration & Content', () => {
  it('defines Vignesh as Digital Marketing Executive', () => {
    assert.equal(PROFILE.name, 'Vignesh');
    assert.equal(PROFILE.role, 'Digital Marketing Executive');
    assert.ok(PROFILE.whatsappNumber.length >= 10);
  });

  it('includes LinkedIn, Instagram, and YouTube social links', () => {
    const ids = SOCIAL_LINKS.map((s) => s.id);
    assert.deepEqual(ids, ['linkedin', 'instagram', 'youtube']);
    for (const s of SOCIAL_LINKS) {
      assert.match(s.url, /^https:\/\//);
    }
  });

  it('builds a valid WhatsApp link with encoded text', () => {
    const url = getWhatsAppUrl('Hi Vignesh');
    assert.ok(url.startsWith(`https://wa.me/${PROFILE.whatsappNumber}?text=`));
    assert.ok(url.includes('Hi%20Vignesh'));
  });

  it('includes distinct Meta Ads and Google Ads campaign frameworks', () => {
    assert.ok(CAMPAIGN_PLATFORMS.meta.name.includes('Meta Ads'));
    assert.ok(CAMPAIGN_PLATFORMS.google.name.includes('Google Ads'));
    assert.notEqual(CAMPAIGN_PLATFORMS.meta.summary, CAMPAIGN_PLATFORMS.google.summary);
  });

  it('includes skills across SEO, Meta Ads, Google Ads, and Analytics', () => {
    assert.equal(SKILLS.length, 4);
    const categories = SKILLS.map((s) => s.id);
    assert.deepEqual(categories, ['seo', 'meta-ads', 'google-ads', 'analytics']);
  });

  it('includes default PDFs for SEO audit, Meta Ads, Google Ads, and Resume', () => {
    const categories = new Set(DEFAULT_PDF_DOCS.map((d) => d.category));
    assert.ok(categories.has('seo'));
    assert.ok(categories.has('meta'));
    assert.ok(categories.has('google'));
    assert.ok(categories.has('resume'));
  });
});

describe('PDF Vault Validation & Formatting', () => {
  it('accepts valid PDF files within size limit', () => {
    const res = validatePdfUpload(
      { name: 'audit-report.pdf', type: 'application/pdf', size: 1024 * 500 },
      'seo'
    );
    assert.equal(res.valid, true);
  });

  it('rejects non-PDF files and invalid categories', () => {
    const badExt = validatePdfUpload(
      { name: 'image.png', type: 'image/png', size: 2048 },
      'seo'
    );
    assert.equal(badExt.valid, false);

    const badCat = validatePdfUpload(
      { name: 'doc.pdf', type: 'application/pdf', size: 2048 },
      'unknown'
    );
    assert.equal(badCat.valid, false);
  });

  it('rejects oversized or empty PDFs', () => {
    assert.equal(validatePdfUpload({ name: 'empty.pdf', type: 'application/pdf', size: 0 }, 'meta').valid, false);
    assert.equal(validatePdfUpload({ name: 'huge.pdf', type: 'application/pdf', size: 20 * 1024 * 1024 }, 'google').valid, false);
  });

  it('formats byte sizes cleanly', () => {
    assert.equal(formatFileSize(512), '512 B');
    assert.equal(formatFileSize(2048), '2.0 KB');
    assert.equal(formatFileSize(2 * 1024 * 1024), '2.00 MB');
  });
});

describe('Index HTML GTM Preservation', () => {
  it('preserves GTM-5HJF92LL head, noscript, and GTM-N23BH6LV scripts in src/index.html', () => {
    const html = fs.readFileSync(path.join(ROOT, 'src', 'index.html'), 'utf-8');
    assert.ok(html.includes('GTM-5HJF92LL'), 'GTM-5HJF92LL must remain in index.html');
    assert.ok(html.includes('ns.html?id=GTM-5HJF92LL'), 'GTM-5HJF92LL noscript iframe must remain in index.html');
    assert.ok(html.includes('GTM-N23BH6LV'), 'GTM-N23BH6LV script must remain in index.html');
  });
});
