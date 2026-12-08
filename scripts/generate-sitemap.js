// Sitemap & Robots Generator for Vignesh Portfolio
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const BASE_URL = 'https://www.zorvaniwear.shop';

const pages = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/pdfs/vignesh-resume.pdf', changefreq: 'monthly', priority: '0.8' },
  { loc: '/pdfs/seo-audit-technical-report.pdf', changefreq: 'monthly', priority: '0.8' },
  { loc: '/pdfs/seo-audit-onpage-checklist.pdf', changefreq: 'monthly', priority: '0.8' },
  { loc: '/pdfs/meta-ads-campaign-example.pdf', changefreq: 'monthly', priority: '0.8' },
  { loc: '/pdfs/google-ads-campaign-example.pdf', changefreq: 'monthly', priority: '0.8' },
];

const today = new Date().toISOString().split('T')[0];

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

for (const page of pages) {
  xml += `  <url>
    <loc>${BASE_URL}${page.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>
`;
}

xml += `</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`;

const srcDir = path.join(ROOT, 'src');
fs.mkdirSync(srcDir, { recursive: true });

fs.writeFileSync(path.join(srcDir, 'sitemap.xml'), xml, 'utf-8');
console.log(`Written: src/sitemap.xml (${pages.length} URLs)`);

fs.writeFileSync(path.join(srcDir, 'robots.txt'), robotsTxt, 'utf-8');
console.log('Written: src/robots.txt');
