// Build script for Vignesh - Digital Marketing Executive Portfolio
import { execSync } from 'child_process';

console.log('--- Step 1: Generating Portfolio Sample PDFs ---');
execSync('npm run generate:pdfs', { stdio: 'inherit' });

console.log('--- Step 2: Generating Sitemap & Robots ---');
execSync('npm run generate:sitemap', { stdio: 'inherit' });

console.log('--- Step 3: Running Unit Tests ---');
execSync('npm test', { stdio: 'inherit' });

if (process.env.VERCEL || process.env.NETLIFY || process.env.CI || process.env.NOW_BUILDER) {
  console.log('Vercel/Netlify/CI deployment environment detected: skipping Playwright browser test run.');
} else {
  console.log('--- Step 4: Running End-to-End Tests ---');
  execSync('npm run test:e2e', { stdio: 'inherit' });
}

console.log('--- Build Finished Successfully ---');
