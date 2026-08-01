/**
 * ==========================================
 * PERSONAL PORTFOLIO DYNAMIC APP ENGINE
 * ==========================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Load active configuration (localStorage overrides or PORTFOLIO_CONFIG)
  let activeConfig = getActiveConfig();

  // 2. Initialize application views
  renderPortfolio(activeConfig);
  setupEventListeners();
  setupMobileNav();
  setupLiveEditor(activeConfig);
});

/**
 * Retrieve configuration, merging default config.js with any saved edits in localStorage
 */
function getActiveConfig() {
  const defaultConfig = window.PORTFOLIO_CONFIG || {};
  const savedConfig = localStorage.getItem('user_portfolio_config');
  if (savedConfig) {
    try {
      const parsed = JSON.parse(savedConfig);
      return { ...defaultConfig, ...parsed };
    } catch (e) {
      console.error('Failed to parse saved config from localStorage', e);
    }
  }
  return defaultConfig;
}

/**
 * Render all sections of the portfolio page dynamically
 */
function renderPortfolio(config) {
  // --- HERO SECTION ---
  safeSetText('nav-name-display', config.name);
  safeSetText('hero-name', config.name);
  safeSetText('hero-tagline', config.tagline);
  safeSetText('hero-badge-text', config.status?.badgeText || "Available for Collaboration");

  const avatarImg = document.getElementById('hero-avatar-img');
  if (avatarImg && config.profileImage) {
    avatarImg.src = config.profileImage;
    avatarImg.alt = `${config.name}'s Profile Picture`;
  }

  // Social Links
  safeSetHref('hero-whatsapp-link', config.whatsapp || "https://wa.me/8801349953611");
  safeSetHref('hero-facebook-link', config.facebook);
  safeSetHref('hero-instagram-link', config.instagram);

  // --- MY STATUS SECTION ---
  safeSetText('status-quote-text', config.status?.quote);
  safeSetText('status-mood-text', config.status?.mood);
  safeSetText('status-time', config.status?.lastUpdated || "Just updated");

  // --- ABOUT ME SECTION ---
  if (config.aboutMe) {
    safeSetText('about-headline', config.aboutMe.headline);
    safeSetText('about-bio-1', config.aboutMe.bioParagraph1);
    safeSetText('about-bio-2', config.aboutMe.bioParagraph2);

    // Render Skills Pills
    const skillsContainer = document.getElementById('about-skills-container');
    if (skillsContainer && config.aboutMe.skills) {
      skillsContainer.innerHTML = config.aboutMe.skills
        .map(skill => `<span class="skill-pill">${escapeHTML(skill)}</span>`)
        .join('');
    }

    // Render Highlights Grid
    const highlightsContainer = document.getElementById('about-highlights-container');
    if (highlightsContainer && config.aboutMe.highlights) {
      highlightsContainer.innerHTML = config.aboutMe.highlights
        .map(hl => `
          <div class="glass-card highlight-card">
            <div class="highlight-icon-box">
              <i data-lucide="${hl.icon || 'sparkles'}"></i>
            </div>
            <h4 class="highlight-title">${escapeHTML(hl.title)}</h4>
            <p class="highlight-desc">${escapeHTML(hl.description)}</p>
          </div>
        `).join('');
    }
  }

  // --- MY LIFE GOAL SECTION ---
  if (config.lifeGoals) {
    safeSetText('goals-title', config.lifeGoals.title);
    safeSetText('goals-subtitle', config.lifeGoals.subtitle);
    safeSetText('goals-vision-statement', config.lifeGoals.visionStatement);

    // Render Milestones Grid
    const milestonesContainer = document.getElementById('goals-milestones-container');
    if (milestonesContainer && config.lifeGoals.milestones) {
      milestonesContainer.innerHTML = config.lifeGoals.milestones
        .map(m => `
          <div class="milestone-card">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <span class="milestone-num">${m.number}</span>
                  <div class="milestone-icon-badge">
                    <i data-lucide="${m.icon || 'target'}"></i>
                  </div>
                </div>
                <span class="milestone-badge">${escapeHTML(m.category)}</span>
              </div>
              <h4 class="milestone-title">${escapeHTML(m.title)}</h4>
              <p class="milestone-desc">${escapeHTML(m.description)}</p>
            </div>
            <div class="milestone-footer">
              <span>Status: <strong style="color: var(--accent-pink);">${escapeHTML(m.status)}</strong></span>
              <span>${escapeHTML(m.timeframe)}</span>
            </div>
          </div>
        `).join('');
    }
  }

  // --- PHOTO GALLERY SECTION ---
  const galleryContainer = document.getElementById('gallery-grid-container');
  if (galleryContainer && config.gallery) {
    galleryContainer.innerHTML = config.gallery.map((item, index) => `
      <div class="gallery-item" data-index="${index}">
        <img src="${item.src}" alt="${escapeHTML(item.title)}" loading="lazy">
        <div class="gallery-overlay">
          <span class="gallery-cat">${escapeHTML(item.category || 'Photo')}</span>
          <h3 class="gallery-item-title">${escapeHTML(item.title)}</h3>
          <p class="gallery-caption">${escapeHTML(item.caption)}</p>
        </div>
      </div>
    `).join('');

    // Attach click handlers for Lightbox
    const items = galleryContainer.querySelectorAll('.gallery-item');
    items.forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.getAttribute('data-index'), 10);
        openLightbox(config.gallery[idx]);
      });
    });
  }

  // --- SOCIAL MEDIA & CONTACT SECTION ---
  if (config.contact) {
    safeSetText('contact-title', config.contact.title);
    safeSetText('contact-subtitle', config.contact.subtitle);
    safeSetText('footer-text', `© ${new Date().getFullYear()} ${config.name}. ${config.contact.footerMessage || ''}`);
    
    const emailBtn = document.getElementById('contact-email-btn');
    if (emailBtn && config.contact.email) {
      emailBtn.href = `mailto:${config.contact.email}`;
    }
  }

  safeSetHref('card-whatsapp-link', config.whatsapp || "https://wa.me/8801349953611");
  safeSetHref('card-facebook-link', config.facebook);
  safeSetHref('card-instagram-link', config.instagram);
  safeSetText('card-whatsapp-sub', config.whatsappNumber || '01349953611');
  safeSetText('card-facebook-sub', config.facebook ? "facebook.com/share/14mhkKKoVKe/" : 'Connect on Facebook');
  safeSetText('card-instagram-sub', config.instagram ? "@_sultan_69_x" : 'Follow on Instagram');

  // Initialize Lucide Icons after dynamic HTML injection
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/**
 * Setup Lightbox Modal events
 */
function setupEventListeners() {
  const modal = document.getElementById('lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeEditorDrawer();
    }
  });
}

function openLightbox(galleryItem) {
  if (!galleryItem) return;
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const title = document.getElementById('lightbox-title');
  const desc = document.getElementById('lightbox-desc');

  if (img) img.src = galleryItem.src;
  if (title) title.textContent = galleryItem.title;
  if (desc) desc.textContent = galleryItem.caption;

  if (modal) modal.classList.add('active');
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (modal) modal.classList.remove('active');
}

/**
 * Mobile Navigation Toggle
 */
function setupMobileNav() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });
  }
}

/**
 * Live Customizer Drawer Logic
 */
function setupLiveEditor(currentConfig) {
  const triggerBtn = document.getElementById('floating-customize-btn');
  const openEditorBtn = document.getElementById('open-editor-btn');
  const drawer = document.getElementById('editor-drawer');
  const closeBtn = document.getElementById('editor-close-btn');
  const saveBtn = document.getElementById('editor-save-btn');
  const resetBtn = document.getElementById('editor-reset-btn');

  // Input Fields
  const inputName = document.getElementById('edit-name');
  const inputTagline = document.getElementById('edit-tagline');
  const inputFacebook = document.getElementById('edit-facebook');
  const inputInstagram = document.getElementById('edit-instagram');
  const inputStatusQuote = document.getElementById('edit-status-quote');
  const inputStatusMood = document.getElementById('edit-status-mood');
  const inputAboutBio = document.getElementById('edit-about-bio');
  const inputLifeGoal = document.getElementById('edit-life-goal');
  const inputAvatar = document.getElementById('edit-avatar');

  function populateDrawerInputs(cfg) {
    if (inputName) inputName.value = cfg.name || '';
    if (inputTagline) inputTagline.value = cfg.tagline || '';
    if (inputFacebook) inputFacebook.value = cfg.facebook || '';
    if (inputInstagram) inputInstagram.value = cfg.instagram || '';
    if (inputStatusQuote) inputStatusQuote.value = cfg.status?.quote || '';
    if (inputStatusMood) inputStatusMood.value = cfg.status?.mood || '';
    if (inputAboutBio) inputAboutBio.value = cfg.aboutMe?.headline || '';
    if (inputLifeGoal) inputLifeGoal.value = cfg.lifeGoals?.title || '';
    if (inputAvatar) inputAvatar.value = cfg.profileImage || '';
  }

  function openDrawer() {
    populateDrawerInputs(getActiveConfig());
    if (drawer) drawer.classList.add('open');
  }

  if (triggerBtn) triggerBtn.addEventListener('click', openDrawer);
  if (openEditorBtn) openEditorBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeEditorDrawer);

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const active = getActiveConfig();
      const updated = {
        ...active,
        name: inputName.value.trim() || active.name,
        tagline: inputTagline.value.trim() || active.tagline,
        facebook: inputFacebook.value.trim() || active.facebook,
        instagram: inputInstagram.value.trim() || active.instagram,
        profileImage: inputAvatar.value.trim() || active.profileImage,
        status: {
          ...active.status,
          quote: inputStatusQuote.value.trim() || active.status?.quote,
          mood: inputStatusMood.value.trim() || active.status?.mood,
          lastUpdated: "Just updated"
        },
        aboutMe: {
          ...active.aboutMe,
          headline: inputAboutBio.value.trim() || active.aboutMe?.headline
        },
        lifeGoals: {
          ...active.lifeGoals,
          title: inputLifeGoal.value.trim() || active.lifeGoals?.title
        }
      };

      localStorage.setItem('user_portfolio_config', JSON.stringify(updated));
      renderPortfolio(updated);
      closeEditorDrawer();

      // Show toast confirmation
      showNotification('Portfolio info updated successfully!');
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      localStorage.removeItem('user_portfolio_config');
      const defaultConfig = window.PORTFOLIO_CONFIG || {};
      renderPortfolio(defaultConfig);
      populateDrawerInputs(defaultConfig);
      showNotification('Reset to original config.js defaults!');
    });
  }
}

function closeEditorDrawer() {
  const drawer = document.getElementById('editor-drawer');
  if (drawer) drawer.classList.remove('open');
}

/**
 * Utility functions
 */
function safeSetText(id, text) {
  const el = document.getElementById(id);
  if (el && text !== undefined) {
    el.textContent = text;
  }
}

function safeSetHref(id, url) {
  const el = document.getElementById(id);
  if (el && url) {
    el.href = url;
  }
}

function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

function getCleanUrlDomain(url) {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace('www.', '');
  } catch (e) {
    return url;
  }
}

function showNotification(msg) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: var(--gradient-primary);
      color: #fff;
      padding: 12px 24px;
      border-radius: var(--radius-full);
      font-weight: 600;
      font-size: 0.9rem;
      box-shadow: var(--shadow-glow);
      z-index: 3000;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.transform = 'translateX(-50%) translateY(0)';
  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(100px)';
  }, 3000);
}
