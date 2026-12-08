import {
  PROFILE,
  SOCIAL_LINKS,
  SKILLS,
  DEFAULT_PDF_DOCS,
  CAMPAIGN_PLATFORMS,
  getWhatsAppUrl,
  pushDataLayerEvent,
} from './portfolio-data.js';
import {
  saveUploadedPdf,
  loadUploadedPdfs,
  deleteUploadedPdf,
} from './pdf-vault.js';

let customPdfs = [];
let activeCampaignTab = 'all';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAllDocsByCategory(category) {
  const uploaded = customPdfs.filter((doc) => doc.category === category);
  const defaults = DEFAULT_PDF_DOCS.filter((doc) => doc.category === category);
  // Uploaded PDFs appear first so Vignesh sees his newly uploaded files immediately
  return [...uploaded, ...defaults];
}

function getActiveResume() {
  const uploadedResume = customPdfs.find((doc) => doc.category === 'resume');
  return uploadedResume || DEFAULT_PDF_DOCS.find((doc) => doc.category === 'resume');
}

function getDocById(id) {
  return [...customPdfs, ...DEFAULT_PDF_DOCS].find((doc) => doc.id === id);
}

// ─── Renderers ──────────────────────────────────────────────────────

function renderSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.innerHTML = SKILLS.map(
    (skill) => `
      <article class="skill-card skill-card--${escapeHtml(skill.accent)}">
        <div class="skill-card-head">
          <span class="skill-badge">${escapeHtml(skill.badge)}</span>
          <h3>${escapeHtml(skill.category)}</h3>
          <p>${escapeHtml(skill.summary)}</p>
        </div>
        <ul class="skill-tags">
          ${skill.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </article>
    `
  ).join('');
}

function renderPdfCard(doc, platformLabel) {
  const tagsHtml = (doc.tags || [])
    .map((tag) => `<span class="pdf-tag">${escapeHtml(tag)}</span>`)
    .join('');

  const highlightsHtml = (doc.highlights || [])
    .map((line) => `<li>${escapeHtml(line)}</li>`)
    .join('');

  const removeBtn = !doc.isSample
    ? `<button type="button" class="btn-icon-danger" data-delete-pdf="${escapeHtml(doc.id)}" aria-label="Remove uploaded PDF ${escapeHtml(doc.title)}" title="Remove uploaded PDF">Remove</button>`
    : '';

  return `
    <article class="pdf-card ${doc.isSample ? '' : 'pdf-card--uploaded'}" data-pdf-id="${escapeHtml(doc.id)}">
      <div class="pdf-card-top">
        <div class="pdf-file-icon" aria-hidden="true">PDF</div>
        <div class="pdf-meta">
          <span class="pdf-source-badge">${escapeHtml(doc.isSample ? platformLabel : 'Uploaded by Vignesh')}</span>
          <h4 class="pdf-title">${escapeHtml(doc.title)}</h4>
          <p class="pdf-subtitle">${escapeHtml(doc.subtitle)}</p>
        </div>
      </div>
      <div class="pdf-tags-row">${tagsHtml}</div>
      <ul class="pdf-highlights">${highlightsHtml}</ul>
      <div class="pdf-card-actions">
        <button type="button" class="btn-pdf-view" data-view-pdf="${escapeHtml(doc.id)}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          View PDF
        </button>
        <a href="${escapeHtml(doc.url)}" download="${escapeHtml(doc.fileName)}" class="btn-pdf-download" data-download-pdf="${escapeHtml(doc.id)}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Download
        </a>
        ${removeBtn}
      </div>
    </article>
  `;
}

function renderSeoAudits() {
  const container = document.getElementById('seo-audit-list');
  if (!container) return;
  const docs = getAllDocsByCategory('seo');
  container.innerHTML = docs.map((doc) => renderPdfCard(doc, 'SEO Audit PDF')).join('');
}

function renderCampaignSections() {
  const metaWrapper = document.getElementById('meta-campaign-panel');
  const googleWrapper = document.getElementById('google-campaign-panel');
  const metaList = document.getElementById('meta-pdf-list');
  const googleList = document.getElementById('google-pdf-list');

  if (metaWrapper) {
    metaWrapper.hidden = activeCampaignTab === 'google';
  }
  if (googleWrapper) {
    googleWrapper.hidden = activeCampaignTab === 'meta';
  }

  if (metaList) {
    const metaDocs = getAllDocsByCategory('meta');
    metaList.innerHTML = metaDocs.map((doc) => renderPdfCard(doc, 'Meta Ads PDF')).join('');
  }
  if (googleList) {
    const googleDocs = getAllDocsByCategory('google');
    googleList.innerHTML = googleDocs.map((doc) => renderPdfCard(doc, 'Google Ads PDF')).join('');
  }

  const blueprintContainer = document.getElementById('campaign-blueprints');
  if (blueprintContainer) {
    const metaInfo = CAMPAIGN_PLATFORMS.meta;
    const googleInfo = CAMPAIGN_PLATFORMS.google;
    const metaBlueprintEl = document.getElementById('meta-blueprint-rows');
    const googleBlueprintEl = document.getElementById('google-blueprint-rows');

    if (metaBlueprintEl) {
      metaBlueprintEl.innerHTML = metaInfo.blueprint
        .map(
          (row) => `
            <div class="blueprint-row">
              <span class="blueprint-label">${escapeHtml(row.label)}</span>
              <span class="blueprint-val">${escapeHtml(row.value)}</span>
            </div>`
        )
        .join('');
    }
    if (googleBlueprintEl) {
      googleBlueprintEl.innerHTML = googleInfo.blueprint
        .map(
          (row) => `
            <div class="blueprint-row">
              <span class="blueprint-label">${escapeHtml(row.label)}</span>
              <span class="blueprint-val">${escapeHtml(row.value)}</span>
            </div>`
        )
        .join('');
    }
  }
}

function renderResumeCard() {
  const container = document.getElementById('resume-card-box');
  if (!container) return;

  const resume = getActiveResume();
  if (!resume) return;

  const resetBtn = !resume.isSample
    ? `<button type="button" class="btn-icon-danger" data-delete-pdf="${escapeHtml(resume.id)}">Restore Default</button>`
    : '';

  container.innerHTML = `
    <div class="resume-preview-header">
      <div class="resume-badge-row">
        <span class="resume-status-pill">${resume.isSample ? 'Resume PDF Ready' : 'Custom Resume Uploaded'}</span>
        <span class="resume-file-name">${escapeHtml(resume.fileName)}</span>
      </div>
      <h4>${escapeHtml(resume.title)}</h4>
      <p>${escapeHtml(resume.subtitle)}</p>
    </div>

    <div class="resume-mini-frame">
      <iframe src="${escapeHtml(resume.url)}#toolbar=0&navpanes=0" title="Vignesh Resume PDF Preview" loading="lazy"></iframe>
    </div>

    <div class="resume-actions">
      <button type="button" class="btn-primary-sm" data-view-pdf="${escapeHtml(resume.id)}">
        View Full Resume PDF
      </button>
      <a href="${escapeHtml(resume.url)}" download="${escapeHtml(resume.fileName)}" class="btn-secondary-sm" data-download-pdf="${escapeHtml(resume.id)}" data-is-resume="true">
        Download Resume
      </a>
      <label class="btn-upload-inline" for="upload-resume-input">
        Upload / Update Resume PDF
        <input id="upload-resume-input" type="file" accept=".pdf,application/pdf" data-upload-category="resume" hidden>
      </label>
      ${resetBtn}
    </div>
  `;
}

function renderSocialLinks() {
  const heroContainer = document.getElementById('hero-social-links');
  const contactContainer = document.getElementById('personal-social-links');
  const footerContainer = document.getElementById('footer-social-links');

  const getIcon = (id) => {
    if (id === 'linkedin') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>';
    }
    if (id === 'instagram') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>';
    }
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>';
  };

  if (heroContainer) {
    heroContainer.innerHTML = SOCIAL_LINKS.map(
      (s) => `
        <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-pill social-pill--${escapeHtml(s.id)}" data-social-id="${escapeHtml(s.id)}" aria-label="${escapeHtml(s.name)}">
          ${getIcon(s.id)}
          <span>${escapeHtml(s.name)}</span>
        </a>`
    ).join('');
  }

  if (contactContainer) {
    contactContainer.innerHTML = SOCIAL_LINKS.map(
      (s) => `
        <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-card social-card--${escapeHtml(s.id)}" data-social-id="${escapeHtml(s.id)}">
          <span class="social-card-icon">${getIcon(s.id)}</span>
          <span class="social-card-info">
            <strong>${escapeHtml(s.name)}</strong>
            <small>${escapeHtml(s.handle)}</small>
          </span>
        </a>`
    ).join('');
  }

  if (footerContainer) {
    footerContainer.innerHTML = SOCIAL_LINKS.map(
      (s) => `
        <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="footer-social-btn" data-social-id="${escapeHtml(s.id)}" aria-label="Vignesh on ${escapeHtml(s.name)}">
          ${getIcon(s.id)}
          <span>${escapeHtml(s.name)}</span>
        </a>`
    ).join('');
  }
}

// ─── PDF Viewer Modal ───────────────────────────────────────────────

function openPdfModal(doc) {
  const modal = document.getElementById('pdf-viewer-modal');
  const titleEl = document.getElementById('pdf-modal-title');
  const frameEl = document.getElementById('pdf-modal-frame');
  const downloadEl = document.getElementById('pdf-modal-download');
  const newTabEl = document.getElementById('pdf-modal-newtab');

  if (!modal || !doc) return;
  if (titleEl) titleEl.textContent = doc.title;
  if (frameEl) frameEl.src = doc.url;
  if (downloadEl) {
    downloadEl.href = doc.url;
    downloadEl.setAttribute('download', doc.fileName || 'document.pdf');
  }
  if (newTabEl) newTabEl.href = doc.url;

  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  pushDataLayerEvent('pdf_view', {
    pdf_id: doc.id,
    pdf_title: doc.title,
    pdf_category: doc.category,
  });
}

function closePdfModal() {
  const modal = document.getElementById('pdf-viewer-modal');
  const frameEl = document.getElementById('pdf-modal-frame');
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (frameEl) frameEl.src = 'about:blank';
}

// ─── Upload Handlers ────────────────────────────────────────────────

function showUploadStatus(category, message, isError = false) {
  const el = document.getElementById(`upload-status-${category}`);
  if (!el) return;
  el.textContent = message;
  el.className = `upload-status ${isError ? 'upload-status--error' : 'upload-status--success'}`;
  el.hidden = false;
}

async function handlePdfUpload(file, category) {
  const titleInput = document.getElementById(`upload-title-${category}`);
  const customTitle = titleInput ? titleInput.value.trim() : '';

  try {
    const saved = await saveUploadedPdf(file, category, { title: customTitle });
    if (category === 'resume') {
      customPdfs = customPdfs.filter((d) => d.category !== 'resume');
    }
    customPdfs.unshift(saved);

    if (titleInput) titleInput.value = '';
    renderAllPdfSections();
    showUploadStatus(category, `Uploaded "${saved.title}" successfully! Preview & download are live.`);
    pushDataLayerEvent('pdf_upload', {
      pdf_category: category,
      pdf_title: saved.title,
      pdf_filename: saved.fileName,
    });
  } catch (err) {
    showUploadStatus(category, err.message || 'Upload failed. Please select a valid PDF.', true);
  }
}

function renderAllPdfSections() {
  renderSeoAudits();
  renderCampaignSections();
  renderResumeCard();
}

// ─── Wire Events & Init ─────────────────────────────────────────────

function bindGlobalInteractions() {
  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('nav-open');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('nav-open');
      });
    });
  }

  // Campaign platform tabs (All / Meta Ads / Google Ads)
  document.querySelectorAll('[data-campaign-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      activeCampaignTab = tabBtn.getAttribute('data-campaign-tab') || 'all';
      document.querySelectorAll('[data-campaign-tab]').forEach((b) => {
        const isActive = b === tabBtn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      renderCampaignSections();
      pushDataLayerEvent('campaign_filter_change', { campaign_tab: activeCampaignTab });
    });
  });

  // File input change delegation (SEO, Meta, Google, Resume)
  document.addEventListener('change', (e) => {
    const input = e.target.closest('input[data-upload-category]');
    if (!input || !input.files || !input.files[0]) return;
    const category = input.getAttribute('data-upload-category');
    handlePdfUpload(input.files[0], category);
    input.value = '';
  });

  // Drag-and-drop PDF dropzones
  document.querySelectorAll('[data-drop-category]').forEach((zone) => {
    const category = zone.getAttribute('data-drop-category');
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('dropzone--active');
    });
    zone.addEventListener('dragleave', () => {
      zone.classList.remove('dropzone--active');
    });
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('dropzone--active');
      const file = e.dataTransfer?.files?.[0];
      if (file) {
        handlePdfUpload(file, category);
      }
    });
  });

  // Click delegation for View PDF, Delete PDF, Modal close, WhatsApp & Social GTM events
  document.addEventListener('click', async (e) => {
    const viewBtn = e.target.closest('[data-view-pdf]');
    if (viewBtn) {
      const id = viewBtn.getAttribute('data-view-pdf');
      const doc = getDocById(id);
      if (doc) openPdfModal(doc);
      return;
    }

    const deleteBtn = e.target.closest('[data-delete-pdf]');
    if (deleteBtn) {
      const id = deleteBtn.getAttribute('data-delete-pdf');
      await deleteUploadedPdf(id);
      customPdfs = customPdfs.filter((d) => d.id !== id);
      renderAllPdfSections();
      return;
    }

    const downloadLink = e.target.closest('[data-download-pdf]');
    if (downloadLink) {
      const id = downloadLink.getAttribute('data-download-pdf');
      const doc = getDocById(id);
      const isResume = downloadLink.getAttribute('data-is-resume') === 'true';
      pushDataLayerEvent(isResume ? 'resume_download' : 'pdf_download', {
        pdf_id: id,
        pdf_title: doc?.title || id,
        pdf_category: doc?.category || 'unknown',
      });
      return;
    }

    const whatsappLink = e.target.closest('[data-whatsapp-cta]');
    if (whatsappLink) {
      pushDataLayerEvent('whatsapp_click', {
        cta_location: whatsappLink.getAttribute('data-whatsapp-cta') || 'unknown',
      });
      return;
    }

    const socialLink = e.target.closest('[data-social-id]');
    if (socialLink) {
      pushDataLayerEvent('social_click', {
        social_platform: socialLink.getAttribute('data-social-id'),
      });
      return;
    }

    if (e.target.closest('[data-close-modal]') || e.target.id === 'pdf-viewer-modal') {
      closePdfModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePdfModal();
    }
  });
}

function hydrateWhatsAppLinks() {
  const url = getWhatsAppUrl();
  document.querySelectorAll('a[data-whatsapp-href]').forEach((a) => {
    a.href = url;
  });
}

export async function initPortfolio() {
  hydrateWhatsAppLinks();
  renderSkills();
  renderSocialLinks();
  bindGlobalInteractions();

  customPdfs = await loadUploadedPdfs();
  renderAllPdfSections();

  pushDataLayerEvent('portfolio_ready', {
    role: PROFILE.role,
    uploaded_pdf_count: customPdfs.length,
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
  } else {
    initPortfolio();
  }
}
