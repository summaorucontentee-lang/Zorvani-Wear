# Vignesh — Digital Marketing Executive Portfolio

Personal digital marketing portfolio showcasing **Profile**, **Skills**, **SEO Audit PDFs**, **Meta Ads & Google Ads Campaign Creation**, **Personal Info & Resume PDF**, **WhatsApp CTA**, **Social Links (LinkedIn, Instagram, YouTube)**, and **Google Tag Manager (GTM)** tracking.

## Uploading Your Real PDFs
1. **Quick browser upload**: Click any **Upload PDF** button on the live page (`SEO Audit`, `Meta Ads`, `Google Ads`, or `Resume`) to upload and preview PDFs immediately.
2. **Permanent GitHub / Vercel hosting**: Replace or add `.pdf` files inside `src/pdfs/` (`seo-audit-technical-report.pdf`, `seo-audit-onpage-checklist.pdf`, `meta-ads-campaign-example.pdf`, `google-ads-campaign-example.pdf`, `vignesh-resume.pdf`) and push to GitHub. `scripts/generate-pdfs.js` preserves existing PDF files during builds.

## Customizing Social Links & WhatsApp Number
Edit `src/js/portfolio-data.js` (`PROFILE.whatsappNumber`, `SOCIAL_LINKS`) to point to your exact handles and WhatsApp number.

## Scripts
- `npm run dev` — Run local static server on `http://127.0.0.1:3000`
- `npm test` — Run unit tests (`node --test tests/unit/*.test.js`)
- `npm run test:e2e` — Run Playwright end-to-end tests
- `npm run build` — Generate PDFs (if missing), generate sitemap/robots, and run tests
