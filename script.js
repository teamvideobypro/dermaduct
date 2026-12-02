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
     3. INDUSTRIES ACCORDION + IMAGE BLOCK (Squarespace Split)
     --------------------------------------------------------- */
  const INDUSTRY_IMAGES = {
    healthcare: {
      src: 'assets/industry-healthcare.jpg',
      alt: 'Thermaduct Healthcare HVAC Installation'
    },
    education: {
      src: 'assets/industry-education.jpg',
      alt: 'University Campus Thermaduct Rooftop Ductwork'
    },
    commercial: {
      src: 'assets/industry-commercial.jpg',
      alt: 'Commercial Indoor Exposed Ductwork'
    },
    industrial: {
      src: 'assets/case-pharma.jpg',
      alt: 'Massachusetts Pharmaceutical Facility Thermaround Installation'
    }
  };

  const accItems = Array.from(document.querySelectorAll('#indAccordion .sq-acc-item'));
  const indImage = document.getElementById('indImage');

  accItems.forEach((item) => {
    const trigger = item.querySelector('.sq-acc-trigger');
    trigger?.addEventListener('click', () => {
      accItems.forEach((other) => {
        const isTarget = other === item;
        other.classList.toggle('is-open', isTarget);
        other.querySelector('.sq-acc-trigger')?.setAttribute('aria-expanded', String(isTarget));
      });

      const imgInfo = INDUSTRY_IMAGES[item.dataset.industry];
      if (imgInfo && indImage) {
        indImage.src = imgInfo.src;
        indImage.alt = imgInfo.alt;
      }
    });
  });

  /* ---------------------------------------------------------
     4. MODALS (Quote Request & Product Spec Preview)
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
});
