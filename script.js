// Initialize Lucide Icons
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // CUSTOM CURSOR WORKFLOW
  // ==========================================================================
  const cursor = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');

  if (cursor && cursorDot) {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Instant dot tracking
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });

    function updateCursorPosition() {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;

      // Interpolate outer circle position smoothly (lerp)
      cursorX += dx * 0.12;
      cursorY += dy * 0.12;

      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(updateCursorPosition);
    }
    requestAnimationFrame(updateCursorPosition);

    const hoverables = document.querySelectorAll('a, button, select, input, textarea, .skill-pill, .bento-card, .project-card, .dot, .toggle-btn');

    hoverables.forEach(item => {
      item.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
      });
      item.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
      });
    });
  }

  // ==========================================================================
  // INTERACTIVE 3D TILT & GLOW CARDS
  // ==========================================================================
  const interactiveCards = document.querySelectorAll('.bento-card, .project-card, .profile-card');
  interactiveCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // Calculate 3D card tilt
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((centerY - y) / centerY) * 4; // Max 4 elements rotation
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.setProperty('--rotate-x', `${rotateX}deg`);
      card.style.setProperty('--rotate-y', `${rotateY}deg`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--rotate-x', '0deg');
      card.style.setProperty('--rotate-y', '0deg');
    });
  });

  // ==========================================================================
  // MAGNETIC BTN HOVER DYNAMICS
  // ==========================================================================
  const magneticItems = document.querySelectorAll('.logo-group, .social-icon-btn, .theme-toggle-btn, .mobile-menu-btn, .btn-primary, .btn-secondary, .toggle-btn');
  magneticItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Pull slightly towards mouse
      item.style.transform = `translate3d(${x * 0.25}px, ${y * 0.25}px, 0)`;
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = 'translate3d(0px, 0px, 0px)';
    });
  });

  // ==========================================================================
  // THEME SWITCHER (DARK/LIGHT)
  // ==========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  // Set default theme from localStorage or system preference
  const savedTheme = localStorage.getItem('theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // ==========================================================================
  // MOBILE MENU TRIGGER
  // ==========================================================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (mobileMenu.classList.contains('active')) {
        icon.setAttribute('data-lucide', 'x');
      } else {
        icon.setAttribute('data-lucide', 'menu');
      }
      lucide.createIcons();
    });

    // Close menu when links are clicked
    const mobileLinks = document.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      });
    });
  }

  // ==========================================================================
  // BENTO SLIDER (PHILOSOPHY SLIDESHOW)
  // ==========================================================================
  const slides = document.querySelectorAll('.philosophy-slide');
  const dots = document.querySelectorAll('.philosophy-dots .dot');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      dots[i].classList.remove('active');
    });
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  }

  function startSlideShow() {
    slideInterval = setInterval(() => {
      let nextSlide = (currentSlide + 1) % slides.length;
      showSlide(nextSlide);
    }, 4500);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      clearInterval(slideInterval);
      const targetIndex = parseInt(e.target.getAttribute('data-slide'));
      showSlide(targetIndex);
      startSlideShow();
    });
  });

  if (slides.length > 0) {
    startSlideShow();
  }

  // ==========================================================================
  // INTERACTIVE SKILLS DISPLAY WORKFLOW
  // ==========================================================================
  const skillPills = document.querySelectorAll('.skill-pill');
  const detailPanel = document.getElementById('skills-detail-panel');
  const placeholderContent = detailPanel.querySelector('.panel-placeholder');
  const panelContent = document.getElementById('panel-content');
  const panelTitle = document.getElementById('panel-title');
  const panelDesc = document.getElementById('panel-desc');
  const panelBar = document.getElementById('panel-bar');

  const skillData = {
    'UI/UX Designing': {
      desc: 'Creating visual layouts and systems using hierarchy, alignment, typography, and color theory. I design detailed user interfaces with custom UI grids and components, focusing heavily on modern desktop and mobile guidelines.',
      proficiency: 95
    },
    'User Experience Design': {
      desc: 'Understanding user behavior and architectural psychology. Translating raw feedback into user personas, journey maps, high-level task analysis, and functional wireframes that make applications intuitive.',
      proficiency: 90
    },
    'Design Systems': {
      desc: 'Formulating robust design systems in Figma. Utilizing variables, tokens, nesting components, auto-layouts, and properties to build highly-maintainable interfaces that developers can translate into code seamlessly.',
      proficiency: 85
    },
    'Interactive Prototyping': {
      desc: 'Creating high-fidelity, production-like interactive mockups. Demonstrating application flows, modal behaviors, page-swaps, and rich micro-interactions to stakeholders or during client testing.',
      proficiency: 90
    },
    'User Research & Testing': {
      desc: 'Running qualitative user testing, system usability tests, and conducting structure interviews. Synthesizing data into practical UX insights to resolve blocking design flaws.',
      proficiency: 80
    },
    'Interaction Design': {
      desc: 'Detailing micro-animations, physical transitions, states (hover, focus, disabled), and gesture mechanics. I bridge the physical hand-eye response with digital screens to build immersive feedback loops.',
      proficiency: 88
    }
  };

  skillPills.forEach(pill => {
    const handleSkillActivation = () => {
      const skillName = pill.querySelector('span').textContent.trim();
      const data = skillData[skillName];

      if (data) {
        skillPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        detailPanel.classList.add('active-detail');
        placeholderContent.style.display = 'none';
        panelContent.classList.remove('hidden');

        panelTitle.textContent = skillName;
        panelDesc.textContent = data.desc;

        // Timeout to animate width fill
        panelBar.style.width = '0%';
        setTimeout(() => {
          panelBar.style.width = `${data.proficiency}%`;
        }, 50);
      }
    };

    pill.addEventListener('mouseenter', handleSkillActivation);
    pill.addEventListener('click', handleSkillActivation);
  });

  // ==========================================================================
  // INTERACTIVE SANDBOX (PLAYGROUND PREVIEW ENGINE)
  // ==========================================================================
  const radiusInput = document.getElementById('control-radius');
  const spacingInput = document.getElementById('control-spacing');
  const contrastInput = document.getElementById('control-contrast');
  const fontButtons = document.querySelectorAll('.toggle-btn[data-font]');
  const resetBtn = document.getElementById('reset-lab');
  const demoCard = document.getElementById('demo-card');

  // Diagnostic control bindings
  const toggleGridBtn = document.getElementById('toggle-grid');
  const toggleInspectBtn = document.getElementById('toggle-inspect');
  const applyGloballyCheckbox = document.getElementById('apply-globally');
  const gridOverlayElem = document.getElementById('grid-overlay');

  // Values display
  const valRadius = document.getElementById('val-radius');
  const valSpacing = document.getElementById('val-spacing');
  const valContrast = document.getElementById('val-contrast');

  function updateLabStyles() {
    if (!radiusInput || !spacingInput || !contrastInput) return;

    const r = radiusInput.value;
    const s = spacingInput.value;
    const c = contrastInput.value;

    valRadius.textContent = `${r}px`;
    valSpacing.textContent = `${s}px`;
    valContrast.textContent = `${c}%`;

    // Local Preview settings
    demoCard.style.setProperty('--preview-radius', `${r}px`);
    demoCard.style.setProperty('--preview-padding', `${s}px`);
    demoCard.style.setProperty('--preview-contrast', `${c}`);

    const activeBtn = document.querySelector('.toggle-btn.active[data-font]');
    if (activeBtn) {
      const fontType = activeBtn.getAttribute('data-font');
      const fontVal = fontType === 'elegant' ? 'var(--font-serif)' : 'var(--font-sans)';
      demoCard.style.setProperty('--preview-font', fontVal);

      if (applyGloballyCheckbox && applyGloballyCheckbox.checked) {
        document.documentElement.style.setProperty('--font-sans', fontVal);
      }
    }

    // Apply globally handler
    if (applyGloballyCheckbox && applyGloballyCheckbox.checked) {
      document.body.classList.add('global-override-active');
      document.documentElement.style.setProperty('--sandbox-radius', `${r}px`);
      document.documentElement.style.setProperty('--sandbox-spacing', `${s}px`);
    } else {
      document.body.classList.remove('global-override-active');
      document.documentElement.style.removeProperty('--sandbox-radius');
      document.documentElement.style.removeProperty('--sandbox-spacing');
    }
  }

  if (radiusInput) radiusInput.addEventListener('input', updateLabStyles);
  if (spacingInput) spacingInput.addEventListener('input', updateLabStyles);
  if (contrastInput) contrastInput.addEventListener('input', updateLabStyles);

  fontButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      fontButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateLabStyles();
    });
  });

  if (applyGloballyCheckbox) {
    applyGloballyCheckbox.addEventListener('change', () => {
      updateLabStyles();
      if (!applyGloballyCheckbox.checked) {
        document.documentElement.style.removeProperty('--font-sans');
      }
    });
  }

  // Diagnostic overlay controllers
  if (toggleGridBtn && gridOverlayElem) {
    toggleGridBtn.addEventListener('click', () => {
      gridOverlayElem.classList.toggle('active');
      toggleGridBtn.classList.toggle('active');
    });
  }

  if (toggleInspectBtn) {
    toggleInspectBtn.addEventListener('click', () => {
      document.body.classList.toggle('inspect-mode-active');
      toggleInspectBtn.classList.toggle('active');
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      radiusInput.value = 12;
      spacingInput.value = 20;
      contrastInput.value = 10;

      fontButtons.forEach(b => b.classList.remove('active'));
      if (fontButtons[0]) fontButtons[0].classList.add('active'); // Set Modern Sans as default

      if (applyGloballyCheckbox) {
        applyGloballyCheckbox.checked = false;
        document.documentElement.style.removeProperty('--font-sans');
      }

      if (toggleGridBtn && gridOverlayElem) {
        gridOverlayElem.classList.remove('active');
        toggleGridBtn.classList.remove('active');
      }

      if (toggleInspectBtn) {
        document.body.classList.remove('inspect-mode-active');
        toggleInspectBtn.classList.remove('active');
      }

      updateLabStyles();
    });
  }

  // ==========================================================================
  // LIVE KATHMANDU CLOCK WORKFLOW
  // ==========================================================================
  function updateKathmanduTime() {
    const clockEl = document.getElementById('kathmandu-time');
    if (!clockEl) return;

    // Get UTC time
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);

    // Kathmandu Time is UTC + 5 hours 45 minutes
    const ktOffset = 5.75;
    const ktTime = new Date(utc + (3600000 * ktOffset));

    let hours = ktTime.getHours();
    let minutes = ktTime.getMinutes();
    let seconds = ktTime.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    clockEl.textContent = `Kathmandu: ${hours}:${minutes}:${seconds} ${ampm}`;
  }

  setInterval(updateKathmanduTime, 1000);
  updateKathmanduTime();

  // ==========================================================================
  // PORTFOLIO DETAILED CASE STUDY MODAL DYNAMICS
  // ==========================================================================
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close-btn');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalContentArea = document.getElementById('modal-content-area');
  const viewProjectBtns = document.querySelectorAll('.btn-view-project, .project-link');

  const caseStudies = {
    yatri: `
      <div class="modal-hero">
        <span class="section-tag">Case Study</span>
        <h3 class="modal-hero-title">Yatri — Redefining Kathmandu Transit</h3>
        <p class="modal-hero-tagline">Solving route optimization, real-time dispatch, and multi-modal transit coordination in a hyper-dense metropolitan area.</p>
      </div>

      <div class="modal-grid-meta">
        <div class="meta-col">
          <span class="meta-label">Role</span>
          <span class="meta-value">Lead UI/UX Designer</span>
        </div>
        <div class="meta-col">
          <span class="meta-label">Duration</span>
          <span class="meta-value">4 Weeks (Concept)</span>
        </div>
        <div class="meta-col">
          <span class="meta-label">Project Scope</span>
          <span class="meta-value">Mobile App (iOS/Android)</span>
        </div>
        <div class="meta-col">
          <span class="meta-label">Key Tools</span>
          <span class="meta-value">Figma, Miro, Adobe Illustrator</span>
        </div>
      </div>

      <div class="modal-body-section">
        <div class="modal-image-full">
          <img src="assets/project_mobile.png" alt="Yatri interface screens">
        </div>

        <div class="modal-block">
          <h4>The Problem Statement</h4>
          <p>Kathmandu is one of the fastest-growing urban areas in South Asia, characterized by organic, non-grid road layouts, severe traffic congestion, and lack of standardized transit mapping. Existing ride-sharing options struggle with accurate mapping, passenger-driver coordination, and fluctuating demand patterns.</p>
        </div>

        <div class="modal-block">
          <h4>The Solution Methodology</h4>
          <p>Yatri addresses transit complexity with three core pillars: hyper-localized micro-mapping, visual multi-modal routes, and conversational feedback UI. We designed simplified routing cards that guide users step-by-step from hailing a local micro-bus to securing a private rider, showing real-time fares and delays in a clean, high-contrast, beautiful dark interface.</p>
        </div>

        <div class="modal-block">
          <h4>Visual System & Aesthetics</h4>
          <p>To fit the "creamy night" aesthetic of this portfolio, Yatri utilizes an exquisite warm dark background (#0E0D0C) to save phone battery during outdoor night usage, accented with golden sand tones (#E5B870) for maps and route markers to give a tactile, premium texture. Component systems emphasize spacious touch targets (minimum 48x48dp) suitable for bumpy vehicle rides.</p>
        </div>
      </div>
    `,
    mithila: `
      <div class="modal-hero">
        <span class="section-tag">Case Study</span>
        <h3 class="modal-hero-title">Mithila Craft — Digital Heritage Store</h3>
        <p class="modal-hero-tagline">Preserving and cataloging cultural heritage through modern, minimalist desktop web layouts and immersive e-commerce layouts.</p>
      </div>

      <div class="modal-grid-meta">
        <div class="meta-col">
          <span class="meta-label">Role</span>
          <span class="meta-value">Visual Designer & Researcher</span>
        </div>
        <div class="meta-col">
          <span class="meta-label">Duration</span>
          <span class="meta-value">3 Weeks</span>
        </div>
        <div class="meta-col">
          <span class="meta-label">Project Scope</span>
          <span class="meta-value">Desktop E-Commerce</span>
        </div>
        <div class="meta-col">
          <span class="meta-label">Key Tools</span>
          <span class="meta-value">Figma, Photoshop, HTML/CSS</span>
        </div>
      </div>

      <div class="modal-body-section">
        <div class="modal-block">
          <h4>The Problem Statement</h4>
          <p>Mithila art (traditional folk art from southeastern Nepal) has a rich heritage, but local artists lack access to premium digital storefronts that communicate the spiritual and historical context of their work. Standard templates collapse these expressive paintings into clinical grid-products, reducing conversions and devaluing local craft.</p>
        </div>

        <div class="modal-block">
          <h4>The Solution Methodology</h4>
          <p>We built a content-first luxury storefront where each painting is cataloged with an interactive "Provenance Map", displaying the artist biography, the materials used (e.g. natural pigments from mud and leaves), and the symbolic meaning behind the patterns. The checkout flow is simplified to a single-screen accordion to prevent digital abandonment.</p>
        </div>

        <div class="modal-block">
          <h4>Visual Design System</h4>
          <p>The layout uses structural serif headlines with ample horizontal margins to mimic high-end museum catalogs. The color palette focuses on rich cream bases with raw charcoal borders and golden amber buttons, evoking a natural clay and pottery feel that mirrors the physical origins of Mithila art.</p>
        </div>
      </div>
    `
  };

  function openModal(projectKey) {
    const content = caseStudies[projectKey];
    if (content) {
      modalContentArea.innerHTML = content;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock background scroll
      lucide.createIcons();
    }
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scroll
    setTimeout(() => {
      modalContentArea.innerHTML = '';
    }, 400);
  }

  viewProjectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectKey = btn.getAttribute('data-project');
      openModal(projectKey);
    });
  });

  if (modalClose && modalOverlay) {
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
  }

  // ==========================================================================
  // CONTACT FORM VALIDATION & SIMULATED SUBMISSION
  // ==========================================================================
  const contactForm = document.getElementById('portfolio-contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('.btn-submit');
      const submitBtnText = submitBtn.querySelector('span');
      const originalText = submitBtnText.textContent;

      // Visual feedback loading state
      submitBtn.disabled = true;
      submitBtnText.textContent = 'Sending Message...';
      formFeedback.textContent = '';
      formFeedback.className = 'form-feedback';

      // Simulate API submit delay
      setTimeout(() => {
        const userName = document.getElementById('user-name').value.trim();

        submitBtn.disabled = false;
        submitBtnText.textContent = originalText;

        formFeedback.textContent = `Thank you, ${userName}! Your message has been received. I will get back to you shortly.`;
        formFeedback.classList.add('success');

        // Reset form
        contactForm.reset();
      }, 1500);
    });
  }

  // ==========================================================================
  // YEAR AUTO UPDATE
  // ==========================================================================
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
