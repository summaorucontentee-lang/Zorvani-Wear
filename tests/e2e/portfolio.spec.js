import { test, expect } from '@playwright/test';

test.describe('Vignesh Digital Marketing Executive Portfolio', () => {
  test('renders Profile, Skills, SEO Audits, Meta vs Google Campaigns, Personal Info & Resume, WhatsApp, Socials, and GTM', async ({ page }) => {
    await page.goto('/');

    // 1. GTM scripts intact
    const html = await page.content();
    expect(html).toContain('GTM-5HJF92LL');
    expect(html).toContain('GTM-N23BH6LV');

    // 2. Profile & Heading
    await expect(page.locator('h1')).toContainText('Vignesh');
    await expect(page.locator('h1')).toContainText('Digital Marketing Executive');

    // 3. Skills section
    const skillCards = page.locator('#skills-grid .skill-card');
    await expect(skillCards).toHaveCount(4);

    // 4. SEO Audit PDFs + View Modal
    const seoCards = page.locator('#seo-audit-list .pdf-card');
    await expect(seoCards).toHaveCount(2);

    await seoCards.first().locator('[data-view-pdf]').click();
    const modal = page.locator('#pdf-viewer-modal');
    await expect(modal).toBeVisible();
    await expect(page.locator('#pdf-modal-title')).toContainText('Technical SEO Audit Report');
    await page.locator('[data-close-modal]').click();
    await expect(modal).toBeHidden();

    // 5. Campaign Creation: Meta Ads vs Google Ads differentiation & tabs
    await expect(page.locator('#meta-campaign-panel')).toBeVisible();
    await expect(page.locator('#google-campaign-panel')).toBeVisible();

    await page.locator('[data-campaign-tab="meta"]').click();
    await expect(page.locator('#meta-campaign-panel')).toBeVisible();
    await expect(page.locator('#google-campaign-panel')).toBeHidden();

    await page.locator('[data-campaign-tab="google"]').click();
    await expect(page.locator('#google-campaign-panel')).toBeVisible();
    await expect(page.locator('#meta-campaign-panel')).toBeHidden();

    await page.locator('[data-campaign-tab="all"]').click();
    await expect(page.locator('#meta-campaign-panel')).toBeVisible();
    await expect(page.locator('#google-campaign-panel')).toBeVisible();

    // 6. Personal Info & Resume inside Personal Info
    await expect(page.locator('#personal-info')).toContainText('Vignesh');
    await expect(page.locator('#personal-info')).toContainText('Digital Marketing Executive');
    await expect(page.locator('#resume-card-box iframe')).toBeVisible();

    // 7. WhatsApp CTA & Social Media Links (LinkedIn, Instagram, YouTube)
    await expect(page.locator('.floating-whatsapp')).toBeVisible();
    await expect(page.locator('.floating-whatsapp')).toHaveAttribute('href', /wa\.me/);

    await expect(page.locator('#hero-social-links [data-social-id="linkedin"]')).toBeVisible();
    await expect(page.locator('#hero-social-links [data-social-id="instagram"]')).toBeVisible();
    await expect(page.locator('#hero-social-links [data-social-id="youtube"]')).toBeVisible();
  });

  test('supports interactive PDF upload for SEO Audit and pushes GTM dataLayer event', async ({ page }) => {
    await page.goto('/');

    const samplePdfBytes = Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n', 'ascii');
    await page.locator('#upload-title-seo').fill('Client E-Commerce SEO Audit 2026');
    await page.locator('#upload-seo-input').setInputFiles({
      name: 'client-seo-audit.pdf',
      mimeType: 'application/pdf',
      buffer: samplePdfBytes,
    });

    await expect(page.locator('#upload-status-seo')).toContainText('Client E-Commerce SEO Audit 2026');
    await expect(page.locator('#seo-audit-list')).toContainText('Client E-Commerce SEO Audit 2026');

    const hasUploadEvent = await page.evaluate(() =>
      Array.isArray(window.dataLayer) && window.dataLayer.some((e) => e && e.event === 'pdf_upload')
    );
    expect(hasUploadEvent).toBe(true);
  });
});
