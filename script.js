// Portfolio Interactive Script — Marwan El-Sawy

const ASSETS = {
  autocare: new URL('./assets/autocare-showcase.webp', import.meta.url).href,
  autocareDashboards: new URL('./assets/autocare-dashboards.webp', import.meta.url).href,
  billysBelly: new URL('./assets/billys-belly-showcase.webp', import.meta.url).href,
  deskly: new URL('./assets/deskly-showcase.webp', import.meta.url).href,
  marioLogic: new URL('./assets/mario-logic-showcase.webp', import.meta.url).href,
};

const PROJECTS = [
  {
    id: 'auto-care-ai',
    title: 'Auto-Care AI Platform',
    category: 'Full-Stack + Multimodal AI',
    role: 'Full-Stack Architect & Graduation Team Lead',
    image: ASSETS.autocare,
    gallery: [ASSETS.autocare, ASSETS.autocareDashboards],
    description:
      'Real-time roadside assistance platform connecting stranded drivers with tow trucks and workshops, featuring Google Gemini multimodal vehicle diagnostics and live Socket.IO GPS dispatch.',
    highlights: [
      'Architected and built ~95% of the decoupled monorepo across React/TypeScript/Vite frontend, Node.js/Express/Prisma backend, PostgreSQL 16, and Redis.',
      'Built 4 role-specific dashboards (Car Owner, Winch Driver, Workshop Manager, Admin) packaged for Android via Capacitor.',
      'Integrated Google Gemini multimodal AI to analyze uploaded vehicle photos and audio into structured fault reports and severity ratings.',
      'Implemented real-time geolocation dispatch with Socket.IO, JWT auth with mutex locks, Docker deployment, and automated Playwright E2E tests.',
    ],
    repo: 'https://github.com/AAST1M/auto-CARe',
    liveUrl: null,
    tags: ['React 19', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Redis', 'Socket.IO', 'Google Gemini AI', 'Playwright', 'Capacitor'],
  },
  {
    id: 'billys-belly',
    title: "Billy's Belly Egypt",
    category: 'Live Production E-Commerce',
    role: 'Frontend & Ordering Integration Developer',
    image: ASSETS.billysBelly,
    gallery: [ASSETS.billysBelly],
    description:
      "Live online ordering and customer loyalty storefront for Billy's Belly, a Nashville fried chicken brand in Egypt—built with Next.js and React integrated with the Prepits ordering REST API.",
    highlights: [
      'Delivered multi-branch dynamic menus, real-time item stock states, live search, list/grid views, and dynamic item and cart routes.',
      'Supported 4 fulfillment workflows (Delivery, Car Pick-up, Pick-up, and Dine-in) with branch-specific pricing.',
      'Built full English / Arabic bilingual UI alongside the BB Coins tiered loyalty rewards tracker (2,100 to 14,900 points).',
      'Integrated Prepits REST API endpoints, GlitchTip error monitoring, and Meta Pixel conversion tracking.',
    ],
    repo: null,
    liveUrl: 'https://www.billysbellyeg.com',
    tags: ['Next.js', 'React', 'REST API', 'CSS Modules', 'Bilingual EN/AR', 'E-Commerce', 'Meta Pixel'],
  },
  {
    id: 'deskly-helpdesk',
    title: 'Deskly — HelpDesk Lite',
    category: 'Enterprise SaaS Monorepo',
    role: 'Full-Stack Software Engineer',
    image: ASSETS.deskly,
    gallery: [ASSETS.deskly],
    description:
      'Enterprise-grade support ticketing monorepo featuring a strict finite state machine, 0–100 SLA ticket health scoring, a 5-column live Kanban board, and BullMQ + Redis background workers.',
    highlights: [
      'Structured as a clean TypeScript monorepo across apps/web, apps/api, apps/worker, and packages/shared for end-to-end type safety.',
      'Engineered deterministic ticket lifecycle transitions with 409 Conflict guards, heuristic intake classification, and zero-login /status/:publicToken tracking.',
      'Built React 18, TypeScript, Tailwind CSS, and Recharts analytics dashboards synchronized live via Socket.IO.',
      'Secured with Argon2 + JWT authentication and containerized with Docker Compose, Prisma ORM, and BullMQ SLA cron workers.',
    ],
    repo: 'https://github.com/AAST1M/deskly-helpdesk-lite',
    liveUrl: null,
    tags: ['React 18', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'BullMQ', 'Redis', 'Socket.IO', 'Docker'],
  },
  {
    id: 'mario-logic',
    title: 'Mario Logic & Algo Pro',
    category: 'Interactive Engineering Tool',
    role: 'Frontend & Algorithms Engineer',
    image: ASSETS.marioLogic,
    gallery: [ASSETS.marioLogic],
    description:
      'Browser-based HTML5 Canvas 2D digital logic circuit simulator with real-time signal propagation, custom DIP IC packaging, automated Quine-McCluskey K-Map solver, and printable PDF spec exports.',
    highlights: [
      'Implemented live circuit simulation on HTML5 Canvas 2D with reusable custom DIP integrated circuit packaging and timing waveform diagrams.',
      'Built an automated 2-, 3-, and 4-variable Karnaugh Map minimizer using the Quine-McCluskey algorithm plus a boolean algebra parser and truth table matrix generator.',
      'Added multi-format export pipelines for printable PDF spec sheets, PNG schematics, CSV truth tables, and JSON circuit saves.',
      'Verified core boolean and solver correctness with 21/21 passing automated unit tests using the Node.js Test Runner.',
    ],
    repo: 'https://github.com/AAST1M/mario-logic-algo',
    liveUrl: null,
    tags: ['JavaScript', 'HTML5 Canvas 2D', 'Quine-McCluskey', 'Boolean Parser', 'PDF / PNG / CSV', 'Node Test Runner'],
  },
];

const VALID_ROUTES = ['work', 'projects', 'experience', 'about'];

document.addEventListener('DOMContentLoaded', () => {
  // Theme Switcher (persists manual choice, follows OS prefers-color-scheme otherwise)
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const themeColorMeta = document.getElementById('themeColorMeta');

  function applyTheme(theme, persist = false) {
    const safeTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', safeTheme);
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', safeTheme === 'light' ? '#f4f6fa' : '#0b0d12');
    }
    if (themeToggle) {
      const isLight = safeTheme === 'light';
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    }
    if (themeLabel) {
      themeLabel.textContent = safeTheme === 'light' ? 'Dark' : 'Light';
    }
    if (persist) {
      try {
        localStorage.setItem('portfolio-theme', safeTheme);
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(initialTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(current === 'light' ? 'dark' : 'light', true);
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const handleSystemTheme = (e) => {
      try {
        if (!localStorage.getItem('portfolio-theme')) {
          applyTheme(e.matches ? 'light' : 'dark', false);
        }
      } catch {
        applyTheme(e.matches ? 'light' : 'dark', false);
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener('change', handleSystemTheme);
    }
  }

  // Upwork-safe mode: hide direct email/phone/WhatsApp links via ?source=upwork or ?upwork=1
  const params = new URLSearchParams(window.location.search);
  const isUpworkSafe =
    params.get('source') === 'upwork' ||
    params.get('upwork') === '1' ||
    window.location.hash === '#upwork';

  if (isUpworkSafe) {
    document.body.classList.add('upwork-safe');
    const contactCopy = document.getElementById('contactCopy');
    if (contactCopy) {
      contactCopy.textContent = 'Explore my repositories on GitHub or reach out directly via Upwork.';
    }
  }

  // Navigation & Hash Routing
  const menuLinks = document.querySelectorAll('.menu-link');
  const routeTriggers = document.querySelectorAll('[data-route]');
  const pageViews = document.querySelectorAll('.page-view');

  function activateRoute(route, updateHash = true) {
    const safeRoute = VALID_ROUTES.includes(route) ? route : 'work';

    menuLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-route') === safeRoute);
    });

    pageViews.forEach((view) => {
      view.classList.toggle('is-active', view.getAttribute('data-view') === safeRoute);
    });

    if (updateHash && window.location.hash !== `#${safeRoute}`) {
      history.replaceState(null, '', `${window.location.search}#${safeRoute}`);
    }
  }

  routeTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      const targetRoute = trigger.getAttribute('data-route');
      if (!targetRoute || !VALID_ROUTES.includes(targetRoute)) return;
      e.preventDefault();
      activateRoute(targetRoute, true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  window.addEventListener('hashchange', () => {
    const hashRoute = window.location.hash.replace('#', '');
    if (VALID_ROUTES.includes(hashRoute)) {
      activateRoute(hashRoute, false);
    }
  });

  const initialHash = window.location.hash.replace('#', '');
  activateRoute(VALID_ROUTES.includes(initialHash) ? initialHash : 'work', false);

  // Featured Carousel
  const carouselTrack = document.getElementById('carouselTrack');
  const carouselViewport = document.getElementById('carouselViewport');
  const carouselDots = document.getElementById('carouselDots');
  const carouselCurrent = document.getElementById('carouselCurrent');
  const carouselProgressBar = document.getElementById('carouselProgressBar');
  const carouselRepoBtn = document.getElementById('carouselRepo');
  const carouselLiveBtn = document.getElementById('carouselLive');
  const carouselDetailBtn = document.getElementById('carouselDetail');

  let activeIndex = 0;

  function renderCarousel() {
    if (!carouselTrack || !carouselDots) return;
    carouselTrack.innerHTML = '';
    carouselDots.innerHTML = '';

    PROJECTS.forEach((project, idx) => {
      const card = document.createElement('article');
      card.className = `portfolio-card ${idx === activeIndex ? 'is-active' : ''}`;
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${project.title} — ${project.category}`);

      card.innerHTML = `
        <img class="card-image" src="${project.image}" alt="${project.title} preview" loading="${idx === 0 ? 'eager' : 'lazy'}" />
        <div class="card-scrim" aria-hidden="true"></div>
        <div class="card-content">
          <span class="card-pill">${project.category}</span>
          <h2>${project.title}</h2>
          <p>${project.description}</p>
        </div>
      `;

      card.addEventListener('click', () => {
        if (idx === activeIndex) {
          openProjectModal(project);
        } else {
          setActiveProject(idx);
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (idx === activeIndex) {
            openProjectModal(project);
          } else {
            setActiveProject(idx);
          }
        }
      });

      carouselTrack.appendChild(card);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot ${idx === activeIndex ? 'is-active' : ''}`;
      dot.setAttribute('aria-label', `Show ${project.title}`);
      dot.addEventListener('click', () => setActiveProject(idx));
      carouselDots.appendChild(dot);
    });

    updateCarouselMeta();
  }

  function setActiveProject(idx) {
    activeIndex = (idx + PROJECTS.length) % PROJECTS.length;
    renderCarousel();
  }

  function updateCarouselMeta() {
    const current = PROJECTS[activeIndex];
    if (carouselCurrent) {
      carouselCurrent.textContent = `${activeIndex + 1} / ${PROJECTS.length} — ${current.category}`;
    }
    if (carouselProgressBar) {
      carouselProgressBar.style.width = `${((activeIndex + 1) / PROJECTS.length) * 100}%`;
    }
    if (carouselRepoBtn) {
      if (current.repo) {
        carouselRepoBtn.href = current.repo;
        carouselRepoBtn.removeAttribute('hidden');
      } else {
        carouselRepoBtn.setAttribute('hidden', 'true');
      }
    }
    if (carouselLiveBtn) {
      if (current.liveUrl) {
        carouselLiveBtn.href = current.liveUrl;
        carouselLiveBtn.removeAttribute('hidden');
      } else {
        carouselLiveBtn.setAttribute('hidden', 'true');
      }
    }
  }

  const prevBtn = document.querySelector('.nav-prev');
  const nextBtn = document.querySelector('.nav-next');

  if (prevBtn) prevBtn.addEventListener('click', () => setActiveProject(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => setActiveProject(activeIndex + 1));

  // Touch swipe on carousel
  if (carouselViewport) {
    let touchStartX = 0;
    carouselViewport.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    carouselViewport.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          setActiveProject(dx < 0 ? activeIndex + 1 : activeIndex - 1);
        }
      },
      { passive: true }
    );
  }

  // Render Projects Grid Tab
  const projectsGrid = document.getElementById('projectsGrid');
  if (projectsGrid) {
    PROJECTS.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'project-item-card';

      const primaryLinkHtml = project.liveUrl
        ? `<a class="story-cta" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Visit Live Site</a>`
        : `<a class="story-cta" href="${project.repo}" target="_blank" rel="noopener noreferrer">GitHub Repo</a>`;

      card.innerHTML = `
        <div class="project-thumb-wrap" role="button" tabindex="0" aria-label="Open ${project.title} case study">
          <img src="${project.image}" alt="${project.title} showcase" loading="lazy" />
        </div>
        <div class="project-card-body">
          <span class="project-badge">${project.category}</span>
          <h2>${project.title}</h2>
          <p>${project.description}</p>
          <div class="project-tags-row">
            ${project.tags.slice(0, 6).map((t) => `<span>${t}</span>`).join('')}
          </div>
          <div class="project-card-actions">
            <button type="button" class="story-cta primary js-open-case">Case Study &rarr;</button>
            ${primaryLinkHtml}
          </div>
        </div>
      `;

      const thumb = card.querySelector('.project-thumb-wrap');
      const caseBtn = card.querySelector('.js-open-case');
      thumb.addEventListener('click', () => openProjectModal(project));
      thumb.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(project);
        }
      });
      caseBtn.addEventListener('click', () => openProjectModal(project));

      projectsGrid.appendChild(card);
    });
  }

  // Case Study Modal
  const projectModal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalMedia = document.getElementById('modalMedia');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalRole = document.getElementById('modalRole');
  const modalDescription = document.getElementById('modalDescription');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalLinks = document.getElementById('modalLinks');

  function openProjectModal(project) {
    if (!projectModal) return;

    if (modalMedia) {
      modalMedia.innerHTML = project.gallery
        .map((src, i) => `<img src="${src}" alt="${project.title} view ${i + 1}" />`)
        .join('');
    }
    if (modalKicker) modalKicker.textContent = project.category;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalRole) modalRole.textContent = project.role;
    if (modalDescription) modalDescription.textContent = project.description;
    if (modalHighlights) {
      modalHighlights.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join('');
    }
    if (modalTags) {
      modalTags.innerHTML = project.tags.map((t) => `<span>${t}</span>`).join('');
    }
    if (modalLinks) {
      const links = [];
      if (project.liveUrl) {
        links.push(
          `<a class="story-cta primary" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Visit Live Website &rarr;</a>`
        );
      }
      if (project.repo) {
        links.push(
          `<a class="story-cta ${project.liveUrl ? '' : 'primary'}" href="${project.repo}" target="_blank" rel="noopener noreferrer">View GitHub Repository &rarr;</a>`
        );
      }
      modalLinks.innerHTML = links.join('');
    }

    projectModal.removeAttribute('hidden');
    document.body.classList.add('modal-open');
    const scrollBox = projectModal.querySelector('.modal-scroll');
    if (scrollBox) scrollBox.scrollTop = 0;
  }

  function closeModal() {
    if (!projectModal) return;
    projectModal.setAttribute('hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  if (carouselDetailBtn) {
    carouselDetailBtn.addEventListener('click', () => openProjectModal(PROJECTS[activeIndex]));
  }
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && !projectModal.hasAttribute('hidden')) {
      closeModal();
    }
  });

  renderCarousel();
});
