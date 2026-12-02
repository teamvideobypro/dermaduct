document.addEventListener('DOMContentLoaded', () => {
  /* ---------------------------------------------------------
     1. PRODUCTS MEGA MENU (Hover + Click + Keyboard)
     --------------------------------------------------------- */
  const productsNavItem = document.getElementById('productsNavItem');
  const productsMegaBtn = document.getElementById('productsMegaBtn');
  let hoverTimeout;
  let lastHoverOpenAt = 0;

  function openMega() {
    clearTimeout(hoverTimeout);
    if (!productsNavItem.classList.contains('is-open')) {
      lastHoverOpenAt = Date.now();
    }
    productsNavItem.classList.add('is-open');
    productsMegaBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMega() {
    productsNavItem.classList.remove('is-open');
    productsMegaBtn.setAttribute('aria-expanded', 'false');
  }

  if (productsNavItem && productsMegaBtn) {
    productsNavItem.addEventListener('mouseenter', openMega);
    productsNavItem.addEventListener('mouseleave', () => {
      hoverTimeout = setTimeout(closeMega, 140);
    });

    productsMegaBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = productsNavItem.classList.contains('is-open');
      if (isOpen && Date.now() - lastHoverOpenAt > 350) closeMega();
      else openMega();
    });

    document.addEventListener('click', (e) => {
      if (!productsNavItem.contains(e.target)) closeMega();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMega();
        closeAllModals();
      }
    });

    productsNavItem.querySelectorAll('.mega-card').forEach((card) => {
      card.addEventListener('click', () => {
        closeMega();
      });
    });
  }

  /* ---------------------------------------------------------
     2. MOBILE DRAWER & PRODUCTS ACCORDION
     --------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileProductsTrigger = document.getElementById('mobileProductsTrigger');
  const mobileProductsPanel = document.getElementById('mobileProductsPanel');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });

    mobileDrawer.querySelectorAll('a, .open-quote-modal').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (mobileProductsTrigger && mobileProductsPanel) {
    mobileProductsTrigger.addEventListener('click', () => {
      const open = mobileProductsPanel.classList.toggle('is-open');
      mobileProductsTrigger.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------------------------------------------------------
     3. PRODUCT FILTER PILLS (Bento Grid)
     --------------------------------------------------------- */
  const filterPills = document.querySelectorAll('.filter-pill');
  const productCards = document.querySelectorAll('#productsGrid .bento-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;

      productCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  /* ---------------------------------------------------------
     4. INDUSTRIES & APPLICATIONS (4-Col Cards + Prev/Next)
     --------------------------------------------------------- */
  const INDUSTRY_DATA = {
    healthcare: {
      badge: 'Healthcare & Hospitals',
      label: 'Healthcare',
      title: 'High-IAQ, Fiber-Free Air Distribution for Clinical Facilities',
      desc: 'Hospitals and medical campuses demand zero fiber migration, strict air leakage control, and uninterrupted rooftop reliability. Thermaduct’s aluminum interior lining and closed-cell phenolic core eliminate fiberglass erosion into critical care airstreams.',
      bullets: [
        'Fiber-free aluminum interior surface supports strict IAQ protocols',
        'Low-leakage SMACNA phenolic construction reduces fan energy',
        'Lightweight rooftop runs simplify hospital expansion retrofits'
      ],
      img: 'assets/industry-healthcare.jpg',
      alt: 'Thermaduct Healthcare HVAC Installation'
    },
    education: {
      badge: 'K-12 & Higher Education',
      label: 'Education',
      title: 'Energy-Code Compliant Ductwork Built for Campus Budgets',
      desc: 'From university science buildings to high school natatoriums, Thermaduct delivers R-8 to R-24 thermal performance and rapid summer-break installation without heavy crane or structural steel upgrades.',
      bullets: [
        'Exceeds IECC & ASHRAE 90.1 exterior R-value requirements',
        'Faster single-pass install meets tight academic construction schedules',
        'Corrosion-resistant cladding withstands natatorium & coastal air'
      ],
      img: 'assets/industry-education.jpg',
      alt: 'University Campus Thermaduct Rooftop Ductwork'
    },
    commercial: {
      badge: 'Commercial & Office Buildings',
      label: 'Commercial',
      title: 'Paintable Exposed Interiors & Clean Rooftop Profiles',
      desc: 'InspiralR® and Floval® indoor systems offer architects a smooth, paintable exposed-ceiling aesthetic while Thermaduct® outdoor systems keep rooftop footprints organized and energy-efficient.',
      bullets: [
        'Floval® flat-oval profile fits tight floor-to-floor plenums',
        'Over 70% lighter than wrapped metal—no oversized trapeze hangers',
        'Proven in multi-story offices (57,000+ sq. ft. installations)'
      ],
      img: 'assets/industry-commercial.jpg',
      alt: 'Commercial Indoor Exposed Ductwork'
    },
    industrial: {
      badge: 'Industrial, Pharma & Food Processing',
      label: 'Industrial',
      title: 'Low-Embodied-Carbon & Moisture-Resistant Air Systems',
      desc: 'Pharmaceutical, manufacturing, and food processing facilities rely on Thermaround® and Thermaduct® to slash embodied carbon versus rolled steel while resisting moisture, condensation, and demanding rooftop weather.',
      bullets: [
        'Lower embodied carbon compared to galvanized steel + fiberglass',
        'Closed-cell phenolic core resists moisture and mold growth',
        'Airtruss® patented reinforcement handles demanding wind & snow loads'
      ],
      img: 'assets/case-pharma.jpg',
      alt: 'Massachusetts Pharmaceutical Facility Thermaround Installation'
    }
  };

  const indCards = Array.from(document.querySelectorAll('.ind-card'));
  const indBadge = document.getElementById('indBadge');
  const indTitle = document.getElementById('indTitle');
  const indDesc = document.getElementById('indDesc');
  const indBullets = document.getElementById('indBullets');
  const indImage = document.getElementById('indImage');
  const indSubmittalLink = document.getElementById('indSubmittalLink');
  const indPrevBtn = document.getElementById('indPrevBtn');
  const indNextBtn = document.getElementById('indNextBtn');

  function activateIndustry(index) {
    const card = indCards[index];
    if (!card) return;
    indCards.forEach((c) => {
      c.classList.remove('active');
      c.setAttribute('aria-selected', 'false');
    });
    card.classList.add('active');
    card.setAttribute('aria-selected', 'true');

    const data = INDUSTRY_DATA[card.dataset.industry];
    if (!data) return;
    indBadge.textContent = data.badge;
    indTitle.textContent = data.title;
    indDesc.textContent = data.desc;
    indBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
    indImage.src = data.img;
    indImage.alt = data.alt;
    if (indSubmittalLink) {
      indSubmittalLink.textContent = `View ${data.label} Submittals`;
    }
  }

  indCards.forEach((card, idx) => {
    card.addEventListener('click', () => activateIndustry(idx));
  });

  if (indPrevBtn && indNextBtn && indCards.length) {
    indPrevBtn.addEventListener('click', () => {
      const current = indCards.findIndex((c) => c.classList.contains('active'));
      const prev = (current - 1 + indCards.length) % indCards.length;
      activateIndustry(prev);
    });
    indNextBtn.addEventListener('click', () => {
      const current = indCards.findIndex((c) => c.classList.contains('active'));
      const next = (current + 1) % indCards.length;
      activateIndustry(next);
    });
  }

  /* ---------------------------------------------------------
     5. MODALS (Quote Request & Product Spec Preview)
     --------------------------------------------------------- */
  const quoteModal = document.getElementById('quoteModal');
  const specModal = document.getElementById('specModal');
  const quoteForm = document.getElementById('quoteForm');
  const quoteSuccess = document.getElementById('quoteSuccess');

  const SPEC_DATA = {
    thermaduct: {
      eyebrow: 'Outdoor Rectangular System',
      title: 'Thermaduct® Outdoor Rooftop Ductwork',
      desc: 'Engineered rectangular pre-insulated phenolic ductwork with patented Airtruss® reinforcement and UV-resistant cladding.',
      specs: [
        'Thermal Performance: R-8 through R-24 closed-cell phenolic core',
        'Compliance: SMACNA Phenolic Duct Construction Standard & UL 181 Listed',
        'Exterior Cladding: 1000-micron UV-resistant vinyl or metal-clad finish',
        'Warranty: 10-Year Limited Warranty'
      ],
      url: 'https://www.thermaduct.com/products/thermaduct-outdoor-rooftop-ductwork'
    },
    thermaround: {
      eyebrow: 'Outdoor Round System',
      title: 'Thermaround® Outdoor Spiral Ductwork',
      desc: 'Pre-insulated round outdoor ductwork whose natural cylindrical geometry sheds water, snow, and debris.',
      specs: [
        'Thermal Performance: R-12 pre-insulated phenolic construction',
        'Sustainability: Lower embodied carbon vs. traditional steel + wrap',
        'Compliance: UL 181 listed & SMACNA phenolic compliant',
        'Warranty: 10-Year Limited Warranty'
      ],
      url: 'https://www.thermaduct.com/products/thermaround-outdoor-spiral-ductwork-solution'
    },
    inspiralr: {
      eyebrow: 'Indoor Round System',
      title: 'InspiralR® Pre-Insulated Indoor Round',
      desc: 'Lightweight, paintable pre-insulated indoor round ductwork engineered for exposed ceilings and fast installation.',
      specs: [
        'Weight Savings: Over 70% lighter than wrapped sheet metal duct',
        'Aesthetics: Paintable exterior for exposed architectural ceilings',
        'Leakage: Low-leakage SMACNA phenolic construction',
        'IAQ: Fiber-free aluminum interior air-stream surface'
      ],
      url: 'https://www.thermaduct.com/products/preinsulated-spiral-and-flat-oval-double-wall-ductwork-inspiralr-floval'
    },
    floval: {
      eyebrow: 'Indoor Flat Oval System',
      title: 'Floval® Pre-Insulated Flat Oval',
      desc: 'Low-profile pre-insulated flat oval ductwork designed for tight ceiling plenums, crawlspaces, and exposed interiors.',
      specs: [
        'Space Savings: Low-profile geometry maximizes ceiling height',
        'Weight Savings: Eliminates oversized supports and trapeze hangers',
        'Thermal & IAQ: Closed-cell phenolic core with fiber-free aluminum liner',
        'Compliance: SMACNA phenolic standards for supply and return'
      ],
      url: 'https://www.thermaduct.com/products/preinsulated-spiral-and-flat-oval-double-wall-ductwork-inspiralr-floval'
    },
    architectural: {
      eyebrow: 'Architectural Outdoor Systems',
      title: 'Thermaduct® Architectural Products',
      desc: 'Pre-insulated metal-clad round and rectangular ductwork designed for high-visibility facades and rooftops.',
      specs: [
        'Finish: Architectural metal jacketing options',
        'Performance: Full phenolic thermal efficiency without thermal bridging',
        'Applications: Universities, hospitals, civic & commercial landmarks'
      ],
      url: 'https://www.thermaduct.com/products/architectural-hvac-ductwork'
    },
    thermatuff: {
      eyebrow: 'Engineered Phenolic Panel & Liner',
      title: 'Thermatuff® Phenolic Duct & Insulation',
      desc: 'Engineered phenolic panel and mechanically retained duct liner for fiber-free, high-efficiency air distribution.',
      specs: [
        'Fire & Smoke: ASTM E84 25/50 compliant',
        'Installation: Mechanically retained without glues',
        'Surface: Durable, fiber-free aluminum facing'
      ],
      url: 'https://www.thermaduct.com/products/thermatuff-phenolic-duct-and-insulation'
    },
    lineset: {
      eyebrow: 'Rooftop Penetration Accessory',
      title: 'Thermaduct® Lineset & Pipe Portal',
      desc: 'Patent-pending, fully insulated rooftop portal to organize piping, refrigerant linesets, and electrical runs.',
      specs: [
        'Thermal Integrity: Fully insulated penetration prevents energy loss',
        'Weatherproofing: Engineered rooftop seal reduces leak callbacks',
        'Efficiency: Speeds multi-trade rooftop coordination'
      ],
      url: 'https://www.thermaduct.com/products/insulated-pipe-portal-for-linesets'
    }
  };

  function closeAllModals() {
    [quoteModal, specModal].forEach((m) => {
      if (m) {
        m.classList.remove('is-open');
        m.setAttribute('aria-hidden', 'true');
      }
    });
  }

  document.querySelectorAll('.open-quote-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllModals();
      if (quoteForm && quoteSuccess) {
        quoteForm.hidden = false;
        quoteSuccess.hidden = true;
      }
      quoteModal.classList.add('is-open');
      quoteModal.setAttribute('aria-hidden', 'false');
    });
  });

  document.querySelectorAll('.spec-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = SPEC_DATA[btn.dataset.spec];
      if (!data) return;
      document.getElementById('specModalEyebrow').textContent = data.eyebrow;
      document.getElementById('specModalTitle').textContent = data.title;
      document.getElementById('specModalDesc').textContent = data.desc;
      document.getElementById('specModalList').innerHTML = data.specs.map((s) => `<li>${s}</li>`).join('');
      document.getElementById('specModalExternal').href = data.url;
      specModal.classList.add('is-open');
      specModal.setAttribute('aria-hidden', 'false');
    });
  });

  document.getElementById('closeQuoteModal')?.addEventListener('click', closeAllModals);
  document.getElementById('closeSpecModal')?.addEventListener('click', closeAllModals);

  [quoteModal, specModal].forEach((backdrop) => {
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    quoteForm.hidden = true;
    quoteSuccess.hidden = false;
  });

  /* ---------------------------------------------------------
     6. THERMATUFF® INTERACTIVE 3D DUCT LINER INSTALLATION
     --------------------------------------------------------- */
  const TT_STEPS = [
    {
      step: 1,
      text: 'Insert the factory-notched Side A phenolic liner panels into the top and bottom interior walls of the galvanized sheet metal duct—no adhesives or spray glues required.'
    },
    {
      step: 2,
      text: 'Slide the Side B left and right phenolic liner panels into place so they lock tightly into the factory-cut Side A notches for a continuous thermal barrier.'
    },
    {
      step: 3,
      text: 'Snap the blue Tuff-Lock™ mechanical retention clips onto the Side B panels to lock the insulation firmly against the sheet metal without weld pins or glues.'
    },
    {
      step: 4,
      text: 'Apply UL 181 listed aluminum foil tape smoothly over the Tuff-Lock™ clips and all exposed phenolic panel edges to create a continuous vapor-sealed aluminum surface.'
    },
    {
      step: 5,
      text: 'Install the internal blue Airtruss™ retention rods across the duct interior to reinforce the liner against high-velocity airflow and positive/negative static pressure.'
    },
    {
      step: 6,
      text: 'Apply HVAC duct sealant along all four interior corners to complete an airtight, ASTM E84 25/50 compliant, fiber-free aluminum airstream.'
    }
  ];

  const ttViewport = document.getElementById('ttViewport');
  const tt3dScene = document.getElementById('tt3dScene');
  const ttDetailCallout = document.getElementById('ttDetailCallout');
  const ttInfoStep = document.getElementById('ttInfoStep');
  const ttInfoText = document.getElementById('ttInfoText');
  const ttStepBtns = Array.from(document.querySelectorAll('.tt-step-btn'));
  const ttTicks = Array.from(document.querySelectorAll('.tt-tick'));
  const ttScrubberFill = document.getElementById('ttScrubberFill');
  const ttPlayBtn = document.getElementById('ttPlayBtn');
  const ttPlayIcon = document.getElementById('ttPlayIcon');
  const ttPlayLabel = document.getElementById('ttPlayLabel');
  const ttNextBtn = document.getElementById('ttNextBtn');
  const ttResetBtn = document.getElementById('ttResetBtn');

  let ttCurrentStep = 1;
  let ttTimer = null;

  function setTtStep(stepNum) {
    ttCurrentStep = Math.max(1, Math.min(6, Number(stepNum)));
    if (ttViewport) ttViewport.setAttribute('data-step', String(ttCurrentStep));

    // Update step buttons
    ttStepBtns.forEach((btn) => {
      const s = Number(btn.dataset.step);
      btn.classList.toggle('active', s === ttCurrentStep);
      btn.classList.toggle('is-done', s < ttCurrentStep);
    });

    // Update scrubber ticks & progress bar
    ttTicks.forEach((tick) => {
      const s = Number(tick.dataset.step);
      tick.classList.toggle('active', s === ttCurrentStep);
      tick.classList.toggle('is-done', s < ttCurrentStep);
    });
    if (ttScrubberFill) {
      ttScrubberFill.style.width = `${((ttCurrentStep - 1) / 5) * 100}%`;
    }

    // Update info box
    const info = TT_STEPS[ttCurrentStep - 1];
    if (info && ttInfoStep && ttInfoText) {
      ttInfoStep.textContent = `STEP ${info.step}`;
      ttInfoText.textContent = info.text;
    }

    // Show zoomed-in Tuff-Lock Detail Callout on Step 3+
    if (ttDetailCallout) {
      const showDetail = ttCurrentStep >= 3;
      ttDetailCallout.classList.toggle('is-visible', showDetail);
      ttDetailCallout.setAttribute('aria-hidden', String(!showDetail));
    }
  }

  function stopTtAutoplay() {
    if (ttTimer) {
      clearInterval(ttTimer);
      ttTimer = null;
    }
    if (ttPlayBtn && ttPlayIcon && ttPlayLabel) {
      ttPlayBtn.classList.remove('is-playing');
      ttPlayIcon.innerHTML = '&#9654;';
      ttPlayLabel.textContent = 'Play';
    }
  }

  function startTtAutoplay() {
    stopTtAutoplay();
    if (ttPlayBtn && ttPlayIcon && ttPlayLabel) {
      ttPlayBtn.classList.add('is-playing');
      ttPlayIcon.innerHTML = '&#10074;&#10074;';
      ttPlayLabel.textContent = 'Pause';
    }
    ttTimer = setInterval(() => {
      const next = ttCurrentStep >= 6 ? 1 : ttCurrentStep + 1;
      setTtStep(next);
    }, 3000);
  }

  ttStepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTtAutoplay();
      setTtStep(Number(btn.dataset.step));
    });
  });

  ttTicks.forEach((tick) => {
    tick.addEventListener('click', () => {
      stopTtAutoplay();
      setTtStep(Number(tick.dataset.step));
    });
  });

  ttPlayBtn?.addEventListener('click', () => {
    if (ttTimer) stopTtAutoplay();
    else startTtAutoplay();
  });

  ttNextBtn?.addEventListener('click', () => {
    stopTtAutoplay();
    const next = ttCurrentStep >= 6 ? 1 : ttCurrentStep + 1;
    setTtStep(next);
  });

  // Interactive drag-to-tilt 3D viewport
  let isDragging3d = false;
  let startX = 0;
  let startY = 0;
  let rotX = 0;
  let rotY = 0;

  if (ttViewport && tt3dScene) {
    ttViewport.addEventListener('pointerdown', (e) => {
      isDragging3d = true;
      startX = e.clientX;
      startY = e.clientY;
      ttViewport.setPointerCapture(e.pointerId);
    });

    ttViewport.addEventListener('pointermove', (e) => {
      if (!isDragging3d) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      startX = e.clientX;
      startY = e.clientY;
      rotY = Math.max(-20, Math.min(20, rotY + dx * 0.25));
      rotX = Math.max(-14, Math.min(14, rotX - dy * 0.25));
      tt3dScene.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });

    const endDrag = () => { isDragging3d = false; };
    ttViewport.addEventListener('pointerup', endDrag);
    ttViewport.addEventListener('pointercancel', endDrag);
  }

  ttResetBtn?.addEventListener('click', () => {
    stopTtAutoplay();
    rotX = 0;
    rotY = 0;
    if (tt3dScene) tt3dScene.style.transform = 'rotateX(0deg) rotateY(0deg)';
    setTtStep(1);
  });

  setTtStep(1);
});
