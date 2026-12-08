// Client-side PDF Vault (IndexedDB + in-memory fallback)
// Allows Vignesh to upload, preview, download, and manage PDFs for:
// - 'seo' (SEO Audits)
// - 'meta' (Meta Ads Campaigns)
// - 'google' (Google Ads Campaigns)
// - 'resume' (Personal Resume)

const DB_NAME = 'vignesh-portfolio-pdf-vault';
const STORE_NAME = 'pdfs';
const DB_VERSION = 1;
const MAX_PDF_BYTES = 15 * 1024 * 1024; // 15 MB

const ALLOWED_CATEGORIES = new Set(['seo', 'meta', 'google', 'resume']);

let memoryStore = [];

/**
 * Validate a candidate file before storing as a PDF.
 * @param {{ name?: string, type?: string, size?: number }} file
 * @param {string} category
 * @returns {{ valid: boolean, error?: string }}
 */
export function validatePdfUpload(file, category) {
  if (!ALLOWED_CATEGORIES.has(category)) {
    return { valid: false, error: 'Unsupported PDF category.' };
  }
  if (!file) {
    return { valid: false, error: 'Please select a PDF file.' };
  }
  const name = (file.name || '').toLowerCase();
  const type = (file.type || '').toLowerCase();
  const isPdf = type === 'application/pdf' || name.endsWith('.pdf');
  if (!isPdf) {
    return { valid: false, error: 'Only .pdf files are supported.' };
  }
  if (typeof file.size === 'number' && file.size <= 0) {
    return { valid: false, error: 'Selected PDF file appears to be empty.' };
  }
  if (typeof file.size === 'number' && file.size > MAX_PDF_BYTES) {
    return { valid: false, error: 'PDF size must be 15 MB or smaller.' };
  }
  return { valid: true };
}

/**
 * Format file byte sizes into human-readable labels.
 * @param {number} bytes
 * @returns {string}
 */
export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'PDF';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function openVaultDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });
}

function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    if (typeof file.arrayBuffer === 'function') {
      file.arrayBuffer().then(resolve).catch(reject);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error('Could not read file'));
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Save an uploaded PDF into IndexedDB (or memory fallback).
 * @param {File} file
 * @param {'seo' | 'meta' | 'google' | 'resume'} category
 * @param {{ title?: string, subtitle?: string }} [meta]
 * @returns {Promise<object>}
 */
export async function saveUploadedPdf(file, category, meta = {}) {
  const check = validatePdfUpload(file, category);
  if (!check.valid) {
    throw new Error(check.error);
  }

  const buffer = await readFileAsArrayBuffer(file);
  const cleanBaseName = file.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').trim();
  const title = (meta.title || '').trim() || cleanBaseName || 'Uploaded PDF';
  const subtitle =
    (meta.subtitle || '').trim() ||
    `Uploaded PDF (${formatFileSize(file.size)}) • Saved in browser`;

  const record = {
    id: category === 'resume' ? 'custom-resume-active' : `upload-${category}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    category,
    title,
    subtitle,
    fileName: file.name,
    size: file.size,
    uploadedAt: new Date().toISOString(),
    buffer,
    isSample: false,
    tags: [
      category === 'seo'
        ? 'SEO Audit PDF'
        : category === 'meta'
        ? 'Meta Ads PDF'
        : category === 'google'
        ? 'Google Ads PDF'
        : 'Resume PDF',
      formatFileSize(file.size),
    ],
    highlights: [
      `Filename: ${file.name}`,
      `Uploaded on ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}`,
      'Click View PDF to read inside the portfolio viewer or Download anytime',
    ],
  };

  try {
    const db = await openVaultDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    if (category === 'resume') {
      memoryStore = memoryStore.filter((item) => item.id !== 'custom-resume-active');
    }
    memoryStore.push(record);
  }

  return attachObjectUrl(record);
}

/**
 * Load all uploaded PDFs from IndexedDB (or memory fallback).
 * @returns {Promise<Array<object>>}
 */
export async function loadUploadedPdfs() {
  try {
    const db = await openVaultDb();
    const rows = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return rows.map(attachObjectUrl);
  } catch {
    return memoryStore.map(attachObjectUrl);
  }
}

/**
 * Delete a custom uploaded PDF by id.
 * @param {string} id
 */
export async function deleteUploadedPdf(id) {
  try {
    const db = await openVaultDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    memoryStore = memoryStore.filter((item) => item.id !== id);
  }
}

function attachObjectUrl(record) {
  const blob = new Blob([record.buffer], { type: 'application/pdf' });
  const url = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
    ? URL.createObjectURL(blob)
    : '#';
  return {
    ...record,
    url,
    dateLabel: record.isSample
      ? 'Sample PDF'
      : `Uploaded • ${formatFileSize(record.size)}`,
  };
}
