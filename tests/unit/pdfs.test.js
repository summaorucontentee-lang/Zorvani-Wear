import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_PDF_DOCS } from '../../src/js/portfolio-data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SRC_DIR = path.resolve(__dirname, '..', '..', 'src');

describe('Generated Portfolio PDFs Verification', () => {
  it('every default PDF file exists on disk and has valid PDF header/footer', () => {
    for (const doc of DEFAULT_PDF_DOCS) {
      const rel = doc.url.replace(/^\//, '');
      const fullPath = path.join(SRC_DIR, rel);
      assert.ok(fs.existsSync(fullPath), `Missing PDF file: ${fullPath}`);

      const content = fs.readFileSync(fullPath, 'ascii');
      assert.ok(content.startsWith('%PDF-'), `${doc.fileName} must start with %PDF-`);
      assert.ok(content.includes('%%EOF'), `${doc.fileName} must contain %%EOF`);
    }
  });
});
