// Marwan El-Sawy — Interactive Terminal & Orbital Portfolio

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
    domain: 'ai',
    year: '2026',
    title: 'Auto-Care AI Platform',
    titleAr: 'منصة Auto-Care AI',
    category: 'AI & Real-Time',
    categoryAr: 'ذكاء اصطناعي وأنظمة لحظية',
    role: 'Full-Stack Architect & Graduation Team Lead (~95% built)',
    roleAr: 'مهندس Full-Stack وقائد فريق التخرج (95% من الكود)',
    image: ASSETS.autocare,
    gallery: [ASSETS.autocare, ASSETS.autocareDashboards],
    description:
      'Real-time roadside assistance platform connecting stranded drivers with tow trucks and workshops, featuring Google Gemini multimodal vehicle diagnostics and Socket.IO live GPS dispatch.',
    descriptionAr:
      'منصة إنقاذ طرق لحظية تربط السائقين بأقرب ونش ومركز صيانة، مع تشخيص ذكي للأعطال بالصور والصوت عبر Google Gemini وتتبع GPS فوري بـ Socket.IO.',
    highlights: [
      'Architected and built ~95% of the decoupled monorepo across React 19, TypeScript, Vite, Node.js, Express, Prisma, PostgreSQL 16, and Redis.',
      'Delivered 4 role-specific dashboards (Car Owner, Winch Driver, Workshop Manager, Admin) packaged for Android via Capacitor.',
      'Integrated Google Gemini multimodal AI to turn uploaded vehicle photos and audio clips into structured fault reports and severity scores.',
      'Protected concurrent driver job claims with atomic PostgreSQL transactions, Redis mutex locks, JWT RBAC, Docker, and Playwright E2E tests.',
    ],
    highlightsAr: [
      'تصميم وبناء نحو 95% من المنصة باستخدام React 19 وTypeScript وVite مع Node.js وExpress وPrisma وPostgreSQL 16 وRedis.',
      'تطوير 4 لوحات تحكم حسب الدور (مالك السيارة، سائق الونش، مدير مركز الصيانة، الإدارة) مع نسخة Android عبر Capacitor.',
      'دمج Google Gemini لتحليل صور وصوت أعطال السيارة وتحويلها إلى تقارير منظمة وتقييم لدرجة الخطورة.',
      'منع ازدواج حجز الطلبات بين السائقين عبر معاملات PostgreSQL الذرية وأقفال Redis مع توثيق JWT واختبارات Playwright E2E.',
    ],
    repo: 'https://github.com/AAST1M/auto-CARe',
    liveUrl: null,
    tags: ['React 19', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Redis', 'Socket.IO', 'Google Gemini AI', 'Playwright', 'Capacitor'],
  },
  {
    id: 'billys-belly',
    domain: 'ecommerce',
    year: '2026',
    title: "Billy's Belly Egypt",
    titleAr: "متجر Billy's Belly مصر",
    category: 'Live E-Commerce',
    categoryAr: 'تجارة إلكترونية حية',
    role: 'Frontend & Ordering Integration Developer',
    roleAr: 'مطور واجهات وربط أنظمة الطلبات الحية',
    image: ASSETS.billysBelly,
    gallery: [ASSETS.billysBelly],
    description:
      "Live commercial online ordering and loyalty storefront for Billy's Belly in Egypt, built with Next.js (Pages Router) and React connected to the Prepits REST API.",
    descriptionAr:
      "متجر طلبات أونلاين ونظام ولاء تجاري حي لمطعم Billy's Belly في مصر، مبني بـ Next.js وReact ومربوط مباشرة بـ Prepits REST API.",
    highlights: [
      'Shipped multi-branch dynamic menus, live item stock availability, instant search, grid/list views, and branch-aware cart pricing.',
      'Supported 4 fulfillment modes (Delivery, Car Pick-up, Pick-up, and Dine-in) in production.',
      'Built full English and Arabic bilingual UI alongside the BB Coins tiered rewards tracker (2,100 to 14,900 points).',
      'Integrated Prepits REST API, GlitchTip error tracking, and Meta Pixel conversion events.',
    ],
    highlightsAr: [
      'بناء قوائم طعام ديناميكية لعدة فروع مع عرض التوفر اللحظي والبحث الفوري وحساب سلة المشتريات حسب الفرع.',
      'دعم 4 طرق استلام فعلية في الإنتاج: التوصيل، الاستلام من السيارة، الاستلام من الفرع، وتناول الطعام داخل المطعم.',
      'تصميم واجهة ثنائية اللغة (عربي/إنجليزي) كاملة مع نظام نقاط الولاء BB Coins (من 2,100 إلى 14,900 نقطة).',
      'الربط مع Prepits REST API وتتبع الأخطاء عبر GlitchTip وقياس التحويلات بـ Meta Pixel.',
    ],
    repo: null,
    liveUrl: 'https://www.billysbellyeg.com',
    tags: ['Next.js', 'React', 'REST API', 'Bilingual EN/AR', 'E-Commerce', 'GlitchTip', 'Meta Pixel'],
  },
  {
    id: 'deskly-helpdesk',
    domain: 'saas',
    year: '2026',
    title: 'Deskly — HelpDesk Lite',
    titleAr: 'Deskly — نظام تذاكر الدعم',
    category: 'SaaS Monorepo',
    categoryAr: 'نظام SaaS متكامل',
    role: 'Full-Stack Software Engineer',
    roleAr: 'مهندس برمجيات Full-Stack',
    image: ASSETS.deskly,
    gallery: [ASSETS.deskly],
    description:
      'TypeScript support ticketing monorepo with a strict finite state machine, 0-100 SLA health scoring, 5-column live Kanban board, and BullMQ + Redis cron workers.',
    descriptionAr:
      'نظام تذاكر دعم فني (TypeScript Monorepo) بقواعد صارمة لانتقال الحالات (HTTP 409)، ومؤشر SLA من 0 إلى 100، ولوحة Kanban لحظية، ومهام خلفية مجدولة بـ BullMQ وRedis.',
    highlights: [
      'Organized as a strict TypeScript monorepo (apps/web, apps/api, apps/worker, packages/shared) for shared end-to-end types.',
      'Enforced deterministic ticket lifecycle transitions with 409 Conflict guards, heuristic intake triage, and zero-login /status/:publicToken links.',
      'Built React 18, Tailwind CSS, and Recharts analytics synchronized live over Socket.IO.',
      'Secured with Argon2 + JWT auth and containerized with Docker Compose, Prisma, PostgreSQL, and BullMQ SLA workers.',
    ],
    highlightsAr: [
      'هيكلة المشروع كـ TypeScript Monorepo من 4 حزم (الواجهة، الخادم، المهام الخلفية، والأنواع المشتركة) لضمان التوافق التام.',
      'تطبيق قواعد دقيقة لدورة حياة التذاكر بحماية HTTP 409 مع فرز تلقائي وروابط متابعة عامة بدون تسجيل دخول.',
      'تطوير لوحة تحليلات بـ React 18 وTailwind CSS وRecharts مع تحديث فوري عبر Socket.IO.',
      'تأمين النظام بـ Argon2 وJWT وتشغيله عبر Docker Compose مع Prisma وPostgreSQL ومهام BullMQ لحساب SLA.',
    ],
    repo: 'https://github.com/AAST1M/deskly-helpdesk-lite',
    liveUrl: null,
    tags: ['React 18', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'BullMQ', 'Redis', 'Socket.IO', 'Docker'],
  },
  {
    id: 'mario-logic',
    domain: 'tools',
    year: '2025',
    title: 'Mario Logic & Algo Pro',
    titleAr: 'Mario Logic & Algo Pro',
    category: 'Engineering Tool',
    categoryAr: 'أداة هندسية تفاعلية',
    role: 'Frontend & Algorithms Engineer',
    roleAr: 'مهندس واجهات وخوارزميات',
    image: ASSETS.marioLogic,
    gallery: [ASSETS.marioLogic],
    description:
      'Browser-based HTML5 Canvas 2D digital logic circuit simulator with real-time signal propagation, custom DIP ICs, automated Quine-McCluskey K-Map solver, and PDF exports.',
    descriptionAr:
      'محاكي دوائر منطقية رقمية يعمل على المتصفح بـ HTML5 Canvas 2D مع محاكاة لحظية للإشارات، شرائح DIP مخصصة، وتبسيط تلقائي لخرائط كارنو بخوارزمية Quine-McCluskey مع تصدير PDF.',
    highlights: [
      'Engineered live gate-level simulation on HTML5 Canvas 2D with reusable custom DIP IC packaging and timing waveform plots.',
      'Implemented an automated 2-, 3-, and 4-variable Karnaugh Map minimizer using Quine-McCluskey plus a boolean parser and truth table generator.',
      'Added multi-format exports for printable PDF spec sheets, PNG schematics, CSV tables, and JSON circuit saves.',
      'Verified solver and parser accuracy with 21/21 passing automated unit tests via Node.js Test Runner.',
    ],
    highlightsAr: [
      'بناء محاكاة لحظية للبوابات المنطقية على HTML5 Canvas 2D مع إمكانية إنشاء شرائح DIP قابلة لإعادة الاستخدام ورسم موجات التوقيت.',
      'تطوير أداة تبسيط تلقائي لخرائط كارنو (2 و3 و4 متغيرات) بخوارزمية Quine-McCluskey مع محلل تعبيرات بولينية وجدول الحقيقة.',
      'إضافة التصدير بأربع صيغ: تقارير PDF للطباعة، صور PNG، جداول CSV، وحفظ الدوائر بصيغة JSON.',
      'التحقق من دقة الخوارزمية عبر 21 اختبار وحدة آلي (Unit Tests) ناجح بالكامل باستخدام Node.js Test Runner.',
    ],
    repo: 'https://github.com/AAST1M/mario-logic-algo',
    liveUrl: null,
    tags: ['JavaScript', 'HTML5 Canvas 2D', 'Quine-McCluskey', 'Boolean Parser', 'PDF / PNG / CSV', '21/21 Unit Tests'],
  },
];

const MARQUEE_ROW_1 = [
  {
    name: 'TypeScript',
    category: 'Language · Type Safety',
    url: 'https://www.typescriptlang.org/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    ring: 'rgba(49,120,198,0.55)',
    glow: 'rgba(49,120,198,0.45)',
    howIUse: 'Primary language across my full-stack monorepos, React UIs, Express APIs, and Prisma schemas to catch contract mismatches before runtime.',
    howIUseAr: 'لغتي الأساسية في مشاريع Full-Stack Monorepo وواجهات React وخوادم Express وPrisma لضمان تطابق الأنواع قبل التشغيل.',
    projects: ['auto-care-ai', 'deskly-helpdesk'],
  },
  {
    name: 'React 19',
    category: 'Frontend Library',
    url: 'https://react.dev/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    ring: 'rgba(97,218,251,0.55)',
    glow: 'rgba(97,218,251,0.45)',
    howIUse: 'Built multi-role dashboards, live Kanban boards, real-time GPS views, and production storefront flows at Klenka IT and in flagship apps.',
    howIUseAr: 'بنيت بها لوحات تحكم متعددة الأدوار ولوحات Kanban وتتبع GPS لحظي وواجهات إنتاجية في Klenka IT ومشاريعي الرئيسية.',
    projects: ['auto-care-ai', 'billys-belly', 'deskly-helpdesk'],
    extra: ['Klenka IT Solutions'],
  },
  {
    name: 'Next.js',
    category: 'React Framework',
    url: 'https://nextjs.org/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    invert: true,
    ring: 'rgba(226,232,240,0.45)',
    glow: 'rgba(226,232,240,0.3)',
    howIUse: "Shipped Billy's Belly Egypt's live commercial online ordering & loyalty storefront (Pages Router) with multi-branch menus and bilingual EN/AR routing.",
    howIUseAr: "طورت به متجر Billy's Belly مصر الحي للطلبات أونلاين ونظام الولاء بصفحات ديناميكية ودعم ثنائي اللغة عربي/إنجليزي.",
    projects: ['billys-belly'],
  },
  {
    name: 'JavaScript',
    category: 'Core Web Language',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    ring: 'rgba(247,223,30,0.55)',
    glow: 'rgba(247,223,30,0.4)',
    howIUse: 'Used for zero-framework interactive Canvas 2D simulation engines, boolean algebra parsers, orbital visuals, and fast browser tooling.',
    howIUseAr: 'أستخدمها في محركات المحاكاة التفاعلية على Canvas 2D ومحللات الجبر البوليني وتطبيقات المتصفح السريعة.',
    projects: ['mario-logic'],
    extra: ['This Portfolio'],
  },
  {
    name: 'Node.js',
    category: 'Backend Runtime',
    url: 'https://nodejs.org/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    ring: 'rgba(104,160,99,0.55)',
    glow: 'rgba(104,160,99,0.45)',
    howIUse: 'Powers my REST APIs, real-time WebSocket servers, BullMQ background cron workers, and native Node Test Runner unit test suites.',
    howIUseAr: 'العمود الفقري لخدمات REST APIs وخوادم WebSockets اللحظية والمهام الخلفية بـ BullMQ واختبارات Unit Tests الأصلية.',
    projects: ['auto-care-ai', 'deskly-helpdesk', 'mario-logic'],
    extra: ['Klenka IT Solutions'],
  },
  {
    name: 'Express',
    category: 'Backend Framework',
    url: 'https://expressjs.com/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    invert: true,
    ring: 'rgba(203,213,225,0.4)',
    glow: 'rgba(203,213,225,0.28)',
    howIUse: 'Structured REST services with RBAC JWT/Argon2 middleware, rate limiting, finite state-machine 409 guards, and typed request validation.',
    howIUseAr: 'بناء خدمات REST منظمة مع JWT/Argon2 وتحديد المعدلات وحماية آلات الحالات برموز 409 Conflict.',
    projects: ['auto-care-ai', 'deskly-helpdesk'],
  },
  {
    name: 'PostgreSQL',
    category: 'Relational Database',
    url: 'https://www.postgresql.org/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    ring: 'rgba(51,103,145,0.6)',
    glow: 'rgba(51,103,145,0.5)',
    howIUse: 'Designed normalized schemas, atomic transactions to stop dispatch race conditions, and production SQL queries across apps and Klenka IT.',
    howIUseAr: 'تصميم قواعد بيانات علائقية ومعاملات ذرية لمنع تداخل الطلبات واستعلامات SQL إنتاجية في Klenka IT ومشاريعي.',
    projects: ['auto-care-ai', 'deskly-helpdesk'],
    extra: ['Klenka IT Solutions'],
  },
  {
    name: 'Prisma',
    category: 'Type-Safe ORM',
    url: 'https://www.prisma.io/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg',
    invert: true,
    ring: 'rgba(42,207,244,0.5)',
    glow: 'rgba(42,207,244,0.38)',
    howIUse: 'Manages PostgreSQL migrations, relational modeling, and fully typed database queries shared cleanly across monorepo packages.',
    howIUseAr: 'إدارة ترحيلات PostgreSQL ونمذجة العلاقات واستعلامات قواعد البيانات الآمنة بالأنواع عبر الـ Monorepo.',
    projects: ['auto-care-ai', 'deskly-helpdesk'],
  },
  {
    name: 'Tailwind CSS',
    category: 'Utility CSS Framework',
    url: 'https://tailwindcss.com/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    ring: 'rgba(56,189,248,0.55)',
    glow: 'rgba(56,189,248,0.45)',
    howIUse: 'Builds crisp, responsive dashboard UIs, Kanban layouts, and accessible component systems rapidly without stylesheet bloat.',
    howIUseAr: 'بناء واجهات لوحات تحكم متجاوبة وأنظمة مكونات نظيفة وسريعة التطوير.',
    projects: ['auto-care-ai', 'deskly-helpdesk'],
  },
  {
    name: 'Vite',
    category: 'Frontend Build Tool',
    url: 'https://vite.dev/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg',
    ring: 'rgba(161,114,243,0.6)',
    glow: 'rgba(161,114,243,0.48)',
    howIUse: 'Fast HMR dev server and optimized production bundler powering Auto-Care AI, Deskly, Mario Logic Pro, and this portfolio.',
    howIUseAr: 'أداة التطوير والبناء السريع التي تشغّل Auto-Care AI وDeskly وMario Logic Pro وهذا البورتفوليو.',
    projects: ['auto-care-ai', 'deskly-helpdesk', 'mario-logic'],
    extra: ['This Portfolio'],
  },
];

const MARQUEE_ROW_2 = [
  {
    name: 'Google Gemini AI',
    category: 'Multimodal Generative AI',
    url: 'https://ai.google.dev/',
    svg: '<svg viewBox="0 0 24 24" fill="url(#gemOrb)"><defs><linearGradient id="gemOrb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2ACFF4"/><stop offset="100%" stop-color="#A172F3"/></linearGradient></defs><path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z"/></svg>',
    ring: 'rgba(161,114,243,0.65)',
    glow: 'rgba(42,207,244,0.5)',
    howIUse: 'Integrated Gemini multimodal APIs in Auto-Care AI to analyze uploaded vehicle photos and audio into structured JSON fault reports and severity ratings.',
    howIUseAr: 'دمجت واجهات Google Gemini متعددة الوسائط في Auto-Care AI لتحليل صور وصوت الأعطال إلى تقارير JSON منظمة وتقييم خطورة.',
    projects: ['auto-care-ai'],
  },
  {
    name: 'Redis',
    category: 'In-Memory Store & Locks',
    url: 'https://redis.io/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
    ring: 'rgba(220,56,45,0.55)',
    glow: 'rgba(220,56,45,0.42)',
    howIUse: 'Used for distributed mutex locks preventing double-claimed dispatch jobs, caching, and backing BullMQ SLA background queues.',
    howIUseAr: 'تُستخدم لمنع ازدواج حجز الطلبات (Mutex Locks)، وللتخزين المؤقت، وتشغيل طوابير BullMQ للمهام الخلفية.',
    projects: ['auto-care-ai', 'deskly-helpdesk'],
  },
  {
    name: 'Socket.IO',
    category: 'Real-Time WebSockets',
    url: 'https://socket.io/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg',
    invert: true,
    ring: 'rgba(37,228,139,0.55)',
    glow: 'rgba(37,228,139,0.42)',
    howIUse: 'Powers live tow-truck GPS telemetry, instant booking state updates, and multi-agent Kanban board synchronization.',
    howIUseAr: 'تشغّل تتبع GPS اللحظي للونش وتحديثات حالة الطلبات ومزامنة لوحة Kanban الفورية.',
    projects: ['auto-care-ai', 'deskly-helpdesk'],
  },
  {
    name: 'Docker',
    category: 'Containerization & DevOps',
    url: 'https://www.docker.com/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    ring: 'rgba(36,150,237,0.55)',
    glow: 'rgba(36,150,237,0.42)',
    howIUse: 'Multi-service Docker Compose stacks orchestrating web frontends, APIs, PostgreSQL, Redis, and background worker containers cleanly.',
    howIUseAr: 'إعداد بيئات Docker Compose متعددة الخدمات لتشغيل الواجهة والخادم وPostgreSQL وRedis والمهام الخلفية بسهولة.',
    projects: ['auto-care-ai', 'deskly-helpdesk'],
  },
  {
    name: 'Playwright',
    category: 'E2E Test Automation',
    url: 'https://playwright.dev/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg',
    ring: 'rgba(46,173,51,0.55)',
    glow: 'rgba(46,173,51,0.45)',
    howIUse: 'Automated end-to-end browser tests covering authentication, role dashboards, concurrent dispatch edge cases, and regression checks.',
    howIUseAr: 'كتابة اختبارات E2E شاملة تغطي التوثيق ولوحات الأدوار وتزامن الطلبات ومنع الأخطاء عند التحديث.',
    projects: ['auto-care-ai'],
  },
  {
    name: 'Python',
    category: 'Scripting & Automation',
    url: 'https://www.python.org/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    ring: 'rgba(55,118,171,0.55)',
    glow: 'rgba(255,212,59,0.35)',
    howIUse: 'Used for backend services, REST API automation tools, data processing pipelines, and software engineering coursework.',
    howIUseAr: 'أستخدمها لخدمات الخلفية وأدوات أتمتة REST APIs ومعالجة البيانات والمشاريع الهندسية.',
    projects: ['auto-care-ai'],
    extra: ['AASTMT Software Eng'],
  },
  {
    name: 'Java',
    category: 'Object-Oriented Systems',
    url: 'https://www.java.com/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    ring: 'rgba(237,139,0,0.55)',
    glow: 'rgba(237,139,0,0.4)',
    howIUse: 'Core OOP, design patterns, software architecture, and algorithms foundation from B.Sc. Software Engineering at AASTMT.',
    howIUseAr: 'أساس البرمجة كائنية التوجه وأنماط التصميم وهندسة البرمجيات والخوارزميات في بكالوريوس AASTMT.',
    projects: [],
    extra: ['B.Sc. Software Eng (AASTMT)'],
  },
  {
    name: 'C++',
    category: 'Algorithms & Systems',
    url: 'https://isocpp.org/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
    ring: 'rgba(0,89,156,0.55)',
    glow: 'rgba(0,89,156,0.45)',
    howIUse: 'Data structures, algorithmic problem solving, memory fundamentals, and systems programming coursework.',
    howIUseAr: 'هياكل البيانات وحل المسائل الخوارزمية وأساسيات الذاكرة وبرمجة الأنظمة.',
    projects: [],
    extra: ['B.Sc. Software Eng (AASTMT)'],
  },
  {
    name: 'Azure',
    category: 'Cloud Infrastructure',
    url: 'https://azure.microsoft.com/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
    ring: 'rgba(0,137,214,0.55)',
    glow: 'rgba(0,137,214,0.42)',
    howIUse: 'Cloud deployment fundamentals, containerized hosting, and IBM Cloud Computing certified architecture workflows.',
    howIUseAr: 'أساسيات النشر السحابي واستضافة الحاويات مدعومة بشهادة IBM Cloud Computing.',
    projects: [],
    extra: ['IBM Cloud Computing Cert'],
  },
  {
    name: 'Git',
    category: 'Version Control & CI',
    url: 'https://git-scm.com/',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    ring: 'rgba(240,80,50,0.55)',
    glow: 'rgba(240,80,50,0.4)',
    howIUse: 'Clean branch workflows, small reviewable PRs, GitHub collaboration, and automated Cloudflare Pages deployments.',
    howIUseAr: 'إدارة الفروع وطلبات الدمج المنظمة والتعاون على GitHub والنشر التلقائي عبر Cloudflare Pages.',
    projects: ['auto-care-ai', 'deskly-helpdesk', 'mario-logic'],
    extra: ['IBM Git & GitHub Cert'],
  },
];

const I18N = {
  en: {
    'brand.name': 'Marwan El-Sawy',
    'brand.role': 'Full-Stack & AI Engineer',
    'brand.badge': 'RISING TALENT',
    'nav.home': 'home',
    'nav.about': 'about',
    'nav.projects': 'projects',
    'nav.experience': 'experience',
    'nav.contact': 'contact',
    'nav.runCommand': 'run a command',
    'hero.firstName': 'Marwan',
    'hero.lastName': 'El-Sawy',
    'hero.subtitle': 'Full-Stack & Generative AI Engineer. I turn complex product specs into fast, tested, production software.',
    'hero.chip1': 'Full-Stack Engineering',
    'hero.chip2': 'Generative AI',
    'hero.chip3': 'Systems & Security',
    'hero.ctaWork': 'view selected work',
    'hero.ctaContact': 'work with me',
    'hero.ctaResume': 'resume / cv',
    'hero.ctaCreds': 'credentials',
    'cv.viewBtn': 'preview CV',
    'cv.downloadBtn': 'download CV (PDF)',
    'cv.openTabBtn': 'open in new tab',
    'metrics.m1': 'flagship apps shipped',
    'metrics.m2': 'Auto-Care AI built as lead',
    'metrics.m3': 'IBM, ITI & OHSC certs',
    'metrics.m4': 'automated unit tests passing',
    'caps.title': 'What I build and how it holds up.',
    'caps.lead': 'I design relational schemas, ship typed React and Next.js frontends, wire up real-time Node.js backends, and integrate Google Gemini AI into production workflows.',
    'caps.item1Title': 'Full-stack web & SaaS platforms:',
    'caps.item1Desc': 'React 19, Next.js, TypeScript, Tailwind CSS, Node.js, Express, Prisma ORM, and PostgreSQL built for maintainability.',
    'caps.item2Title': 'Multimodal AI & real-time infrastructure:',
    'caps.item2Desc': 'Google Gemini photo/audio diagnostics, Socket.IO live GPS and Kanban sync, Redis mutex locks, and BullMQ background workers.',
    'caps.item3Title': 'Security, testing & bilingual UX:',
    'caps.item3Desc': 'Argon2/JWT RBAC, Playwright E2E test suites, Docker Compose, ITI security fundamentals, and native English/Arabic RTL-LTR interfaces.',
    'principles.p1Title': 'Own the whole stack',
    'principles.p1Desc': 'From PostgreSQL schema constraints to mobile PWA ergonomics, I close features end to end so nothing gets lost between frontend and backend handoffs.',
    'principles.p2Title': 'Guard state before shipping',
    'principles.p2Desc': 'Finite state machines, 409 Conflict guards, atomic transactions, and Redis locks stop race conditions and corrupt writes before users ever hit them.',
    'principles.p3Title': 'Test what breaks in production',
    'principles.p3Desc': 'Playwright end-to-end flows, unit test suites, and requirements-driven debugging mean every pull request ships with proof, not guesswork.',
    'term.titlePre': 'Choose what to',
    'term.titleAccent': 'inspect.',
    'term.sub': 'Run projects, whoami, stack, certs, contact, or help for a direct route to the details.',
    'work.title': 'Selected work',
    'work.sub': 'AI workflows, live commercial storefronts, real-time infrastructure, and interactive engineering tools shipped end to end.',
    'work.allBtn': 'all projects',
    'whoami.titlePre': 'Engineering discipline and product speed,',
    'whoami.titleAccent': 'in one seat.',
    'whoami.p1': 'I am Marwan El-Sawy, a Software Engineering graduate from AASTMT (Smart Village, Giza) and former Full-Stack Development Trainee at Klenka IT Solutions, where HR leadership recognized my delivery on React, Node.js, and PostgreSQL production features.',
    'whoami.p2': 'Whether leading a 6-person graduation team to ship a multimodal Gemini AI dispatch platform or wiring bilingual live ordering flows for a commercial restaurant brand, I focus on clean architecture, tested edge cases, and code teams can scale after handoff.',
    'whoami.cta': 'how I work',
    'whoami.ctaExp': 'experience & 8 certs',
    'cta.titlePre': 'Building a web app or AI product?',
    'cta.titleAccent': "Let's ship it cleanly.",
    'cta.copy': 'Available for full-stack TypeScript builds, Next.js storefronts, SaaS backends, and Google Gemini AI integrations.',
    'cta.btnStart': 'start a conversation',
    'cta.upworkBtn': 'Message me on Upwork',
    'about.h1Pre': 'Full-stack depth,',
    'about.h1Accent': 'shipped with proof.',
    'about.story1': "I'm Marwan El-Sawy, a Software Engineering graduate from the Arab Academy for Science, Technology & Maritime Transport (AASTMT, Smart Village, Giza, Egypt). I build full-stack web applications, real-time systems, and Generative AI features using React, Next.js, TypeScript, Node.js, and PostgreSQL.",
    'about.story2': 'At Klenka IT Solutions, I worked inside a live React.js, Node.js, and PostgreSQL codebase, designing schemas, integrating REST APIs, and closing cross-stack bugs against formal specs. For my graduation project, Auto-Care AI, I led a 6-person team and built roughly 95% of the full-stack, mobile, real-time GPS dispatch, and Google Gemini diagnostic platform.',
    'about.d1Title': 'Multimodal AI & WebSockets',
    'about.d1Desc': 'Google Gemini vision/audio analysis piped into structured JSON reports, paired with Socket.IO live dispatch and Redis concurrency locks.',
    'about.d2Title': 'Live Commercial Storefronts',
    'about.d2Desc': 'Bilingual EN/AR Next.js ordering experiences integrated with live restaurant REST APIs, multi-branch menus, loyalty tiers, and conversion tracking.',
    'about.d3Title': 'Type-Safe Backend Architecture',
    'about.d3Desc': 'Shared-package TypeScript monorepos, Prisma/PostgreSQL models, strict finite state machines, BullMQ cron workers, and Docker Compose setups.',
    'about.d4Title': 'Automated Testing & Hardening',
    'about.d4Desc': 'Playwright E2E tests, Node.js test suites, Argon2/JWT authentication, rate limiting, and verified ITI Network Security & Ethical Hacking training.',
    'projects.h1Pre': "Products I've",
    'projects.h1Accent': 'shipped.',
    'projects.sub': 'Every project below has real architecture, live commercial traffic, or verified automated tests. Click any card to inspect the full case study.',
    'projects.fAll': 'All (4)',
    'projects.fAi': 'AI & Real-Time',
    'projects.fEcom': 'Live E-Commerce',
    'projects.fSaas': 'SaaS Monorepo',
    'projects.fTools': 'Engineering Tool',
    'exp.h1Pre': 'Experience, education &',
    'exp.h1Accent': '8 verified certs.',
    'contact.h1Pre': "Let's build something that",
    'contact.h1Accent': 'ships.',
    'contact.sub': "Startups, founders, and engineering teams: if you need a full-stack web app, SaaS feature, or Gemini AI workflow built cleanly, let's talk.",
    'contact.sendGmail': 'send via email',
    'contact.copyEmail': 'copy email',
    'footer.status': 'available — freelance · full-time · MVP builds',
  },
  ar: {
    'brand.name': 'مروان الصاوي',
    'brand.role': 'مهندس Full-Stack وذكاء اصطناعي',
    'brand.badge': 'موهبة صاعدة',
    'nav.home': 'الرئيسية',
    'nav.about': 'عني',
    'nav.projects': 'المشاريع',
    'nav.experience': 'الخبرات',
    'nav.contact': 'تواصل',
    'nav.runCommand': 'تشغيل أمر',
    'hero.firstName': 'مروان',
    'hero.lastName': 'الصاوي',
    'hero.subtitle': 'مهندس برمجيات Full-Stack وذكاء اصطناعي. أحوّل متطلبات المنتجات المعقدة إلى أنظمة سريعة، مختبرة، وجاهزة للإنتاج.',
    'hero.chip1': 'تطوير Full-Stack',
    'hero.chip2': 'ذكاء اصطناعي توليدي',
    'hero.chip3': 'أنظمة وأمن سيبراني',
    'hero.ctaWork': 'استعرض أعمالي',
    'hero.ctaContact': 'تواصل للعمل',
    'hero.ctaResume': 'السيرة الذاتية CV',
    'hero.ctaCreds': 'الخبرات والشهادات',
    'cv.viewBtn': 'معاينة السيرة الذاتية',
    'cv.downloadBtn': 'تحميل السيرة الذاتية (PDF)',
    'cv.openTabBtn': 'فتح في تبويب جديد',
    'metrics.m1': 'مشاريع متكاملة منفّذة',
    'metrics.m2': 'نسبة بنائي لـ Auto-Care AI',
    'metrics.m3': 'شهادات من IBM وITI وOHSC',
    'metrics.m4': 'اختبارات Unit Tests ناجحة',
    'caps.title': 'ماذا أبني وكيف يصمد في الإنتاج.',
    'caps.lead': 'أصمّم قواعد بيانات علائقية منظمة، وأبني واجهات React وNext.js بـ TypeScript، وأربطها بخوادم Node.js لحظية مع دمج Google Gemini AI.',
    'caps.item1Title': 'منصات ويب وSaaS متكاملة:',
    'caps.item1Desc': 'React 19 وNext.js وTypeScript وTailwind CSS مع Node.js وExpress وPrisma وPostgreSQL بهيكلة قابلة للصيانة والتوسع.',
    'caps.item2Title': 'ذكاء اصطناعي متعدد الوسائط وأنظمة لحظية:',
    'caps.item2Desc': 'تحليل الصور والصوت عبر Google Gemini، وتتبع GPS ولوحات Kanban عبر Socket.IO، وحماية التزامن بـ Redis ومهام BullMQ.',
    'caps.item3Title': 'الأمان والاختبارات وتجربة ثنائية اللغة:',
    'caps.item3Desc': 'توثيق Argon2 وJWT، واختبارات Playwright E2E، وDocker Compose، وشهادات ITI الأمنية، وواجهات عربي/إنجليزي (RTL/LTR).',
    'principles.p1Title': 'ملكية كاملة للنظام من البداية للنهاية',
    'principles.p1Desc': 'من قيود قواعد بيانات PostgreSQL حتى تجربة الموبايل، أسلّم كل ميزة مكتملة دون فجوات بين الواجهة والخادم.',
    'principles.p2Title': 'حماية البيانات والحالات قبل الإطلاق',
    'principles.p2Desc': 'قواعد انتقال حالات دقيقة (HTTP 409)، ومعاملات ذرية، وأقفال Redis تمنع تداخل الطلبات وتلف البيانات في الإنتاج.',
    'principles.p3Title': 'اختبار ما قد يتعطل فعلياً في الإنتاج',
    'principles.p3Desc': 'اختبارات Playwright الشاملة واختبارات الوحدة تضمن أن كل تحديث يُسلَّم بدليل عملي لا بالتخمين.',
    'term.titlePre': 'اختر ما تريد',
    'term.titleAccent': 'استعراضه.',
    'term.sub': 'جرّب أوامر projects أو whoami أو stack أو certs أو help للوصول السريع لأي تفصيلة.',
    'work.title': 'أعمال مختارة',
    'work.sub': 'أنظمة ذكاء اصطناعي، متجر إلكتروني تجاري حي، أنظمة SaaS لحظية، وأدوات هندسية تفاعلية.',
    'work.allBtn': 'كل المشاريع',
    'whoami.titlePre': 'انضباط هندسي وسرعة تنفيذ،',
    'whoami.titleAccent': 'في مهندس واحد.',
    'whoami.p1': 'أنا مروان الصاوي، خريج هندسة البرمجيات من الأكاديمية العربية للعلوم والتكنولوجيا (AASTMT — القرية الذكية، الجيزة) ومتدرب Full-Stack سابق في Klenka IT Solutions، حيث نلت تكريماً من إدارة الموارد البشرية لأدائي في ميزات React وNode.js وPostgreSQL.',
    'whoami.p2': 'سواء في قيادة فريق من 6 مهندسين لبناء منصة Auto-Care AI بتشخيص Gemini الذكي، أو تطوير تجربة طلبات ثنائية اللغة لمطعم تجاري حي، أركّز دائماً على كود نظيف واختبار الحالات الحرجة وسهولة التوسع بعد التسليم.',
    'whoami.cta': 'منهجية عملي',
    'whoami.ctaExp': 'الخبرات و8 شهادات',
    'cta.titlePre': 'تبني تطبيق ويب أو منتج ذكاء اصطناعي؟',
    'cta.titleAccent': 'لنطلقه بأعلى جودة.',
    'cta.copy': 'متاح لمشاريع Full-Stack TypeScript، ومتاجر Next.js، وأنظمة SaaS، ودمج Google Gemini AI.',
    'cta.btnStart': 'ابدأ محادثة',
    'cta.upworkBtn': 'راسلني على Upwork',
    'about.h1Pre': 'عمق هندسي،',
    'about.h1Accent': 'ونتائج مثبتة.',
    'about.story1': 'أنا مروان الصاوي، مهندس برمجيات خريج الأكاديمية العربية للعلوم والتكنولوجيا (AASTMT، القرية الذكية، الجيزة). أبني تطبيقات ويب متكاملة، وأنظمة لحظية، وميزات ذكاء اصطناعي باستخدام React وNext.js وTypeScript وNode.js وPostgreSQL.',
    'about.story2': 'في Klenka IT Solutions عملت داخل كود إنتاجي بـ React.js وNode.js وPostgreSQL لتصميم الجداول وربط REST APIs ومعالجة الأخطاء وفق المتطلبات الرسمية. وفي مشروع تخرجي Auto-Care AI قدت فريقاً من 6 مهندسين وبنيت نحو 95% من المنصة بالكامل.',
    'about.d1Title': 'ذكاء اصطناعي وWebSockets',
    'about.d1Desc': 'تحليل الصور والصوت عبر Google Gemini في تقارير JSON منظمة مع تتبع لحظي عبر Socket.IO وأقفال Redis.',
    'about.d2Title': 'متاجر إلكترونية حية',
    'about.d2Desc': 'تجارب طلب أونلاين ثنائية اللغة (عربي/إنجليزي) بـ Next.js مربوطة بـ REST APIs للفروع ونقاط الولاء.',
    'about.d3Title': 'هندسة SaaS وMonorepo',
    'about.d3Desc': 'مشاريع TypeScript Monorepo مع Prisma وPostgreSQL وقواعد حالات صارمة ومهام BullMQ وDocker Compose.',
    'about.d4Title': 'الاختبار الآلي والأمن السيبراني',
    'about.d4Desc': 'اختبارات Playwright E2E، وتوثيق Argon2 وJWT، وشهادات موثقة من ITI في أمن الشبكات والاختراق الأخلاقي.',
    'projects.h1Pre': 'منتجات',
    'projects.h1Accent': 'بنيتها وأطلقتها.',
    'projects.sub': 'كل مشروع هنا مبني بهيكلة حقيقية أو يعمل في الإنتاج أو مختبر آلياً. اضغط على أي بطاقة لعرض دراسة الحالة كاملة.',
    'projects.fAll': 'الكل (4)',
    'projects.fAi': 'ذكاء اصطناعي وأنظمة لحظية',
    'projects.fEcom': 'تجارة إلكترونية حية',
    'projects.fSaas': 'نظام SaaS متكامل',
    'projects.fTools': 'أداة هندسية',
    'exp.h1Pre': 'الخبرات، التعليم و',
    'exp.h1Accent': '8 شهادات موثقة.',
    'contact.h1Pre': 'لنبني معاً منتجاً',
    'contact.h1Accent': 'يعمل بكفاءة.',
    'contact.sub': 'للشركات الناشئة والمؤسسين وفرق الهندسة: إذا كنت تحتاج تطبيق ويب أو نظام SaaS أو دمج Gemini AI بكود نظيف، يسعدني التواصل معك.',
    'contact.sendGmail': 'إرسال عبر الإيميل',
    'contact.copyEmail': 'نسخ الإيميل',
    'footer.status': 'متاح للعمل — فريلانس · دوام كامل · بناء MVP',
  },
};

const TYPEWRITER_LINES = {
  en: [
    'Full-Stack & Generative AI Engineer shipping React, Next.js, Node.js & PostgreSQL.',
    'B.Sc. Software Engineering · AASTMT (2026) · Giza, Egypt (UTC+2).',
    'Shipped Auto-Care AI, Billy\'s Belly Egypt, Deskly & Mario Logic Pro.',
  ],
  ar: [
    'مهندس Full-Stack وذكاء اصطناعي — React و Next.js و Node.js و PostgreSQL.',
    'بكالوريوس هندسة البرمجيات · الأكاديمية العربية AASTMT · الجيزة، مصر.',
    'بنيت Auto-Care AI و Billy\'s Belly مصر و Deskly و Mario Logic Pro.',
  ],
};

const VALID_ROUTES = ['home', 'about', 'projects', 'experience', 'contact'];

document.addEventListener('DOMContentLoaded', () => {
  // ── Upwork-Safe Detection (?source=upwork or ?upwork=1) ─────────────────
  const params = new URLSearchParams(window.location.search);
  const isUpworkSafe =
    params.get('source') === 'upwork' ||
    params.get('upwork') === '1' ||
    window.location.hash === '#upwork';

  if (isUpworkSafe) {
    document.body.classList.add('upwork-safe');
    // Expose Upwork-only CTAs to accessibility tree & DOM properly
    document.querySelectorAll('.upwork-only-group').forEach((el) => {
      el.removeAttribute('hidden');
    });
    // Scrub personal off-platform contact elements from DOM completely
    document.querySelectorAll('.direct-contact, .direct-contact-group, #cvModal').forEach((el) => {
      el.remove();
    });
    const homeCtaCopy = document.getElementById('homeCtaCopy');
    if (homeCtaCopy) {
      homeCtaCopy.textContent =
        'Inspect my repositories on GitHub or message me directly on Upwork (Rising Talent).';
    }
    const contactPageSub = document.getElementById('contactPageSub');
    if (contactPageSub) {
      contactPageSub.textContent =
        'Viewing from Upwork: all communication stays on Upwork in full compliance with platform terms.';
    }
  }

  // ── State ───────────────────────────────────────────────────────────────
  let currentLang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  let currentFilter = 'all';

  // ── Theme Switcher ──────────────────────────────────────────────────────
  const themeToggle = document.getElementById('themeToggle');
  const themeColorMeta = document.getElementById('themeColorMeta');

  function applyTheme(theme, persist = false) {
    const isDark = theme !== 'light';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isDark ? '#07080e' : '#fcfaf8');
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(!isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    if (persist) {
      try {
        localStorage.setItem('marwan-theme', isDark ? 'dark' : 'light');
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  applyTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light', false);
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  // ── Language Switcher (EN / AR RTL) ─────────────────────────────────────
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');

  function applyLanguage(lang, persist = false) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    if (langLabel) {
      langLabel.textContent = currentLang === 'ar' ? 'EN' : 'ع';
    }
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    if (isUpworkSafe) {
      const homeCtaCopy = document.getElementById('homeCtaCopy');
      if (homeCtaCopy) {
        homeCtaCopy.textContent =
          currentLang === 'ar'
            ? 'استعرض مستودعاتي على GitHub أو راسلني مباشرة عبر حسابي على Upwork.'
            : 'Inspect my repositories on GitHub or message me directly on Upwork (Rising Talent).';
      }
      const contactPageSub = document.getElementById('contactPageSub');
      if (contactPageSub) {
        contactPageSub.textContent =
          currentLang === 'ar'
            ? 'زائر من Upwork: جميع المراسلات والعقود تتم داخل Upwork التزامًا بسياسة المنصة.'
            : 'Viewing from Upwork: all communication stays on Upwork in full compliance with platform terms.';
      }
    }
    renderProjects();
    if (typeof resetTypewriter === 'function') {
      resetTypewriter();
    }
    if (persist) {
      try {
        localStorage.setItem('marwan-lang', currentLang);
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'ar' : 'en', true);
    });
  }

  // ── SPA Hash Routing + Mobile Drawer ────────────────────────────────────
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const pageViews = document.querySelectorAll('.page-view');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function closeMobileMenu() {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const willOpen = mobileDrawer.hidden;
      mobileDrawer.hidden = !willOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
    });
  }

  function activateRoute(route, updateHash = true) {
    const safe = VALID_ROUTES.includes(route) ? route : 'home';
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('data-route') === safe));
    mobileLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('data-route') === safe));
    pageViews.forEach((v) => v.classList.toggle('is-active', v.getAttribute('data-view') === safe));
    closeMobileMenu();

    // Ensure reveal elements inside active view appear immediately
    const activeView = document.querySelector(`.page-view[data-view="${safe}"]`);
    if (activeView) {
      activeView.querySelectorAll('.reveal').forEach((el) => el.classList.add('reveal-visible'));
    }

    if (updateHash && window.location.hash !== `#${safe}`) {
      history.replaceState(null, '', `${window.location.search}#${safe}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-route]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const target = el.getAttribute('data-route');
      if (!target || !VALID_ROUTES.includes(target)) return;
      e.preventDefault();
      activateRoute(target, true);
    });
  });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (VALID_ROUTES.includes(h)) activateRoute(h, false);
  });

  const initialRoute = window.location.hash.replace('#', '');
  activateRoute(VALID_ROUTES.includes(initialRoute) ? initialRoute : 'home', false);

  // ── Dual-Row Tech Stack Marquee + Terminal Pop-Out Inspector ────────────
  const techModal = document.getElementById('techModal');
  const tmBarTitle = document.getElementById('tmBarTitle');
  const tmOrb = document.getElementById('tmOrb');
  const tmCategory = document.getElementById('tmCategory');
  const tmTitle = document.getElementById('tmTitle');
  const tmDesc = document.getElementById('tmDesc');
  const tmProjects = document.getElementById('tmProjects');
  const tmOfficialLink = document.getElementById('tmOfficialLink');
  const tmOfficialLabel = document.getElementById('tmOfficialLabel');

  function openTechModal(item) {
    if (!techModal) return;
    const isAr = currentLang === 'ar';
    const slug = item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    tmBarTitle.textContent = `marwan@stack: ~$ inspect ${slug}`;
    tmOrb.style.setProperty('--orb-ring', item.ring);
    tmOrb.style.setProperty('--orb-glow', item.glow);
    tmOrb.innerHTML = item.svg
      ? item.svg
      : `<img src="${item.icon}" alt="${item.name}" class="${item.invert ? 'invert-dark' : ''}" />`;
    tmCategory.textContent = item.category || 'Technology';
    tmTitle.textContent = item.name;
    tmDesc.textContent = isAr && item.howIUseAr ? item.howIUseAr : item.howIUse;

    tmProjects.innerHTML = '';
    (item.projects || []).forEach((pid) => {
      const proj = PROJECTS.find((p) => p.id === pid);
      if (!proj) return;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'tm-proj-chip';
      chip.textContent = `${isAr ? proj.titleAr : proj.title} →`;
      chip.addEventListener('click', () => {
        closeTechModal();
        openProjectModal(proj);
      });
      tmProjects.appendChild(chip);
    });
    (item.extra || []).forEach((label) => {
      const badge = document.createElement('span');
      badge.className = 'tm-proj-badge';
      badge.textContent = label;
      tmProjects.appendChild(badge);
    });

    tmOfficialLink.href = item.url;
    tmOfficialLabel.textContent = isAr ? `زيارة موقع ${item.name} الرسمي` : `Visit ${item.name} official site`;
    const tmCloseBtn = document.getElementById('tmCloseBtn');
    if (tmCloseBtn) tmCloseBtn.textContent = isAr ? 'إغلاق' : 'close';
    techModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeTechModal() {
    if (!techModal) return;
    techModal.hidden = true;
    if (cmdModal.hidden && projectModal.hidden && !maximizedInlineWin) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('[data-close="tech"]').forEach((el) => el.addEventListener('click', closeTechModal));

  // ── CV Viewer Modal (removed automatically in ?source=upwork) ───────────
  const cvModal = document.getElementById('cvModal');
  const cvFrameWrap = document.getElementById('cvFrameWrap');
  const heroCvBtn = document.getElementById('heroCvBtn');
  const expViewCvBtn = document.getElementById('expViewCvBtn');

  function openCvModal() {
    if (!cvModal || isUpworkSafe) return;
    if (cvFrameWrap && !cvFrameWrap.firstElementChild) {
      const isCompactViewport = window.innerWidth < 1024;
      if (isCompactViewport) {
        const img = document.createElement('img');
        img.src = './Marwan-El-Sawy-CV-preview.png';
        img.alt = 'Marwan El-Sawy Resume CV Preview';
        img.className = 'cv-preview-img';
        cvFrameWrap.appendChild(img);
      } else {
        const iframe = document.createElement('iframe');
        iframe.id = 'cvIframe';
        iframe.title = 'Marwan El-Sawy Resume PDF';
        iframe.className = 'cv-iframe';
        iframe.src = './Marwan-El-Sawy-CV.pdf#view=FitH';
        cvFrameWrap.appendChild(iframe);
      }
    }
    cvModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCvModal() {
    if (!cvModal) return;
    cvModal.hidden = true;
    if (cvFrameWrap) {
      cvFrameWrap.innerHTML = '';
    }
    if (cmdModal.hidden && projectModal.hidden && techModal.hidden && !maximizedInlineWin) {
      document.body.style.overflow = '';
    }
  }

  if (heroCvBtn) heroCvBtn.addEventListener('click', openCvModal);
  if (expViewCvBtn) expViewCvBtn.addEventListener('click', openCvModal);
  document.querySelectorAll('[data-close="cv"]').forEach((el) => el.addEventListener('click', closeCvModal));

  function buildMarqueeRow(containerId, items) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    const doubled = [...items, ...items];
    doubled.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tech-orb';
      btn.setAttribute('data-label', item.name);
      btn.setAttribute('aria-label', `Inspect ${item.name}`);
      btn.style.setProperty('--orb-ring', item.ring);
      btn.style.setProperty('--orb-glow', item.glow);
      btn.innerHTML = item.svg
        ? item.svg
        : `<img src="${item.icon}" alt="${item.name}" class="${item.invert ? 'invert-dark' : ''}" loading="lazy" />`;
      btn.addEventListener('click', () => openTechModal(item));
      el.appendChild(btn);
    });
  }
  buildMarqueeRow('marqueeRow1', MARQUEE_ROW_1);
  buildMarqueeRow('marqueeRow2', MARQUEE_ROW_2);

  // ── Projects Renderer + Filter + Case Study Modal ───────────────────────
  const homeProjectsGrid = document.getElementById('homeProjectsGrid');
  const allProjectsGrid = document.getElementById('allProjectsGrid');
  const projectFilters = document.getElementById('projectFilters');

  function makeProjectCard(p) {
    const isAr = currentLang === 'ar';
    const title = isAr ? p.titleAr : p.title;
    const cat = isAr ? p.categoryAr : p.category;
    const desc = isAr ? p.descriptionAr : p.description;
    const caseTxt = isAr ? 'عرض دراسة الحالة' : 'View case study';
    const arrow = isAr ? '&larr;' : '&rarr;';

    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${title} — ${cat}`);

    const extLink = p.liveUrl
      ? `<a class="ext-mini-link" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">live &nearr;</a>`
      : p.repo
      ? `<a class="ext-mini-link" href="${p.repo}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">github &nearr;</a>`
      : '';

    card.innerHTML = `
      <div class="project-thumb">
        <img src="${p.image}" alt="${title} preview" loading="lazy" />
      </div>
      <div class="project-card-content">
        <span class="project-badge">${cat}</span>
        <h3>${title}</h3>
        <p>${desc}</p>
        <div class="project-mini-tags">
          ${p.tags.slice(0, 5).map((t) => `<span>${t}</span>`).join('')}
        </div>
        <div class="project-card-footer">
          <span class="case-link">${caseTxt} ${arrow}</span>
          ${extLink}
        </div>
      </div>
    `;

    card.addEventListener('click', () => openProjectModal(p));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(p);
      }
    });
    return card;
  }

  function renderProjects() {
    if (homeProjectsGrid) {
      homeProjectsGrid.innerHTML = '';
      PROJECTS.forEach((p) => homeProjectsGrid.appendChild(makeProjectCard(p)));
    }
    if (allProjectsGrid) {
      allProjectsGrid.innerHTML = '';
      const filtered = currentFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.domain === currentFilter);
      filtered.forEach((p) => allProjectsGrid.appendChild(makeProjectCard(p)));
    }
  }

  if (projectFilters) {
    projectFilters.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.getAttribute('data-filter') || 'all';
        projectFilters.querySelectorAll('.filter-pill').forEach((b) =>
          b.classList.toggle('is-active', b === btn)
        );
        renderProjects();
      });
    });
  }

  // Case Study Modal
  const projectModal = document.getElementById('projectModal');
  const pmBarTitle = document.getElementById('pmBarTitle');
  const pmGallery = document.getElementById('pmGallery');
  const pmCategory = document.getElementById('pmCategory');
  const pmYear = document.getElementById('pmYear');
  const pmTitle = document.getElementById('pmTitle');
  const pmRole = document.getElementById('pmRole');
  const pmDesc = document.getElementById('pmDesc');
  const pmHighlights = document.getElementById('pmHighlights');
  const pmTags = document.getElementById('pmTags');
  const pmLinks = document.getElementById('pmLinks');

  function openProjectModal(p) {
    if (!projectModal) return;
    const isAr = currentLang === 'ar';
    pmBarTitle.textContent = `marwan@portfolio: ~/work/${p.id}`;
    pmGallery.innerHTML = p.gallery.map((src, i) => `<img src="${src}" alt="${p.title} view ${i + 1}" loading="eager" decoding="async" />`).join('');
    pmCategory.textContent = isAr ? p.categoryAr : p.category;
    pmYear.textContent = p.year;
    pmTitle.textContent = isAr ? p.titleAr : p.title;
    pmRole.textContent = isAr ? p.roleAr : p.role;
    pmDesc.textContent = isAr ? p.descriptionAr : p.description;
    pmHighlights.innerHTML = (isAr && p.highlightsAr ? p.highlightsAr : p.highlights).map((h) => `<li>${h}</li>`).join('');
    pmTags.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join('');

    const links = [];
    if (p.liveUrl) {
      links.push(`<a class="btn btn-primary" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">${isAr ? 'معاينة حية' : 'live demo'} &nearr;</a>`);
    }
    if (p.repo) {
      links.push(`<a class="btn ${p.liveUrl ? 'btn-outline' : 'btn-primary'}" href="${p.repo}" target="_blank" rel="noopener noreferrer">${isAr ? 'كود GitHub' : 'GitHub repo'} &nearr;</a>`);
    }
    pmLinks.innerHTML = links.join('');
    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    const dlg = projectModal.querySelector('.terminal-window');
    if (dlg) dlg.classList.remove('is-minimized', 'is-maximized');
    projectModal.hidden = true;
    document.body.style.overflow = '';
  }

  // ── Interactive Terminal & Global Command Palette (/ or Ctrl+K) ─────────
  const inlineTermOutput = document.getElementById('inlineTermOutput');
  const inlineTermForm = document.getElementById('inlineTermForm');
  const inlineTermInput = document.getElementById('inlineTermInput');

  const cmdModal = document.getElementById('cmdModal');
  const cmdTrigger = document.getElementById('cmdTrigger');
  const mobileCmdBtn = document.getElementById('mobileCmdBtn');
  const cmdOutput = document.getElementById('cmdOutput');
  const cmdForm = document.getElementById('cmdForm');
  const cmdInput = document.getElementById('cmdInput');

  function openCmdModal() {
    if (!cmdModal) return;
    closeMobileMenu();
    const dlg = cmdModal.querySelector('.terminal-window');
    if (dlg) dlg.classList.remove('is-minimized', 'is-maximized');
    cmdModal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => cmdInput && cmdInput.focus(), 40);
  }

  function closeCmdModal() {
    if (!cmdModal) return;
    const dlg = cmdModal.querySelector('.terminal-window');
    if (dlg) dlg.classList.remove('is-minimized', 'is-maximized');
    cmdModal.hidden = true;
    document.body.style.overflow = '';
  }

  // ── Functional macOS Traffic Lights (ONLY on the two real terminals) ────
  let maxBackdrop = null;
  let maximizedInlineWin = null;
  let maximizedPlaceholder = null;

  function unmaximizeInline() {
    if (maximizedInlineWin) {
      maximizedInlineWin.classList.remove('is-maximized');
      if (maximizedPlaceholder && maximizedPlaceholder.parentNode) {
        maximizedPlaceholder.parentNode.insertBefore(maximizedInlineWin, maximizedPlaceholder);
        maximizedPlaceholder.remove();
      }
      maximizedInlineWin = null;
      maximizedPlaceholder = null;
    }
    if (maxBackdrop) {
      maxBackdrop.remove();
      maxBackdrop = null;
    }
    if (cmdModal.hidden && projectModal.hidden) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('#cmdModal .cmd-dialog, .interactive-terminal').forEach((win) => {
    const lights = win.querySelector('.traffic-lights');
    if (!lights) return;
    lights.removeAttribute('aria-hidden');

    const isCmdModal = Boolean(win.closest('#cmdModal'));
    let closedBar = null;

    const specs = [
      { cls: 'tl-red', label: 'Close terminal' },
      { cls: 'tl-yellow', label: 'Minimize terminal' },
      { cls: 'tl-green', label: 'Toggle fullscreen terminal' },
    ];

    lights.innerHTML = '';
    specs.forEach(({cls, label}) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tl-btn ${cls}`;
      btn.setAttribute('aria-label', label);
      btn.title = label;

      btn.addEventListener('click', (e) => {
        e.stopPropagation();

        if (cls === 'tl-red') {
          if (isCmdModal) {
            closeCmdModal();
          } else {
            if (win.classList.contains('is-maximized')) {
              unmaximizeInline();
            }
            win.classList.remove('is-minimized');
            win.hidden = true;
            if (!closedBar) {
              closedBar = document.createElement('div');
              closedBar.className = 'terminal-closed-bar';
              closedBar.setAttribute('dir', 'ltr');
              closedBar.innerHTML = `
                <span><span class="prompt-dollar">$</span> terminal session closed</span>
                <button type="button" class="btn btn-outline" style="padding:0.42rem 0.9rem;font-size:0.78rem;">reopen terminal</button>
              `;
              closedBar.querySelector('button').addEventListener('click', () => {
                win.hidden = false;
                closedBar.hidden = true;
                if (inlineTermInput) inlineTermInput.focus();
              });
              win.parentNode.insertBefore(closedBar, win.nextSibling);
            } else {
              closedBar.hidden = false;
            }
          }
          return;
        }

        if (cls === 'tl-yellow') {
          if (win.classList.contains('is-maximized')) {
            if (isCmdModal) {
              win.classList.remove('is-maximized');
            } else {
              unmaximizeInline();
            }
          }
          win.classList.toggle('is-minimized');
          return;
        }

        if (cls === 'tl-green') {
          win.classList.remove('is-minimized');
          if (isCmdModal) {
            win.classList.toggle('is-maximized');
          } else if (win.classList.contains('is-maximized')) {
            unmaximizeInline();
          } else {
            unmaximizeInline();
            maxBackdrop = document.createElement('div');
            maxBackdrop.className = 'window-max-backdrop';
            maxBackdrop.addEventListener('click', unmaximizeInline);
            document.body.appendChild(maxBackdrop);
            maximizedPlaceholder = document.createComment('terminal-portal-placeholder');
            win.parentNode.insertBefore(maximizedPlaceholder, win);
            document.body.appendChild(win);
            win.classList.add('is-maximized');
            maximizedInlineWin = win;
            document.body.style.overflow = 'hidden';
            if (inlineTermInput) inlineTermInput.focus();
          }
        }
      });

      lights.appendChild(btn);
    });
  });

  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmdModal);
  if (mobileCmdBtn) mobileCmdBtn.addEventListener('click', openCmdModal);

  document.querySelectorAll('[data-close="cmd"]').forEach((el) => el.addEventListener('click', closeCmdModal));
  document.querySelectorAll('[data-close="project"]').forEach((el) => el.addEventListener('click', closeProjectModal));

  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    const typing = tag === 'INPUT' || tag === 'TEXTAREA';

    if (e.key === 'Escape') {
      unmaximizeInline();
      closeCmdModal();
      closeProjectModal();
      closeTechModal();
      closeCvModal();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal.hidden) openCmdModal();
      else closeCmdModal();
      return;
    }
    if (e.key === '/' && !typing && cmdModal.hidden && projectModal.hidden) {
      e.preventDefault();
      openCmdModal();
    }
  });

  function appendLine(container, text, cls = '') {
    const div = document.createElement('div');
    div.className = `term-line ${cls}`.trim();
    div.textContent = text;
    container.appendChild(div);
    requestAnimationFrame(() => {
      container.scrollTop = container.scrollHeight;
    });
  }

  function appendHelpCommand(container, cmdName, desc, isModal) {
    const div = document.createElement('div');
    div.className = 'term-line';
    const pad = ' '.repeat(Math.max(1, 13 - cmdName.length));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'term-cmd-link';
    btn.textContent = cmdName;
    btn.addEventListener('click', () => runTerminalCommand(cmdName, container, isModal));
    div.append('  ', btn, `${pad}— ${desc}`);
    container.appendChild(div);
    requestAnimationFrame(() => {
      container.scrollTop = container.scrollHeight;
    });
  }

  function runTerminalCommand(raw, outputEl, isModal) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendLine(outputEl, `marwan@work:~$ ${raw.trim()}`, 'term-accent');

    switch (cmd) {
      case 'help':
        appendLine(outputEl, 'Available commands (click any command or type it):', 'term-cyan');
        appendHelpCommand(outputEl, 'whoami', 'background, education & location', isModal);
        appendHelpCommand(outputEl, 'projects', 'list flagship apps & open /projects', isModal);
        appendHelpCommand(outputEl, 'stack', 'core frontend, backend, AI & DevOps stack', isModal);
        appendHelpCommand(outputEl, 'experience', 'Klenka IT Solutions & AASTMT degree', isModal);
        appendHelpCommand(outputEl, 'certs', 'all 8 verified IBM, ITI & OHSC credentials', isModal);
        if (!isUpworkSafe) {
          appendHelpCommand(outputEl, 'cv', 'preview & download CV (PDF)', isModal);
        }
        appendHelpCommand(outputEl, 'contact', 'jump to contact / links', isModal);
        appendHelpCommand(outputEl, 'socials', 'GitHub, Upwork & direct links', isModal);
        appendHelpCommand(outputEl, 'home', 'navigate to home', isModal);
        appendHelpCommand(outputEl, 'about', 'navigate to about', isModal);
        appendHelpCommand(outputEl, 'theme', 'toggle dark / light mode', isModal);
        appendHelpCommand(outputEl, 'lang', 'toggle English / Arabic (RTL)', isModal);
        appendHelpCommand(outputEl, 'version', 'portfolio release info', isModal);
        appendHelpCommand(outputEl, 'clear', 'clear terminal output', isModal);
        break;
      case 'whoami':
        appendLine(outputEl, 'Marwan El-Sawy — Full-Stack & Generative AI Engineer');
        appendLine(outputEl, 'Base: Giza, Egypt (UTC+2) · Remote worldwide');
        appendLine(outputEl, 'Degree: B.Sc. Software Engineering, AASTMT (2023-2026)');
        appendLine(outputEl, 'Languages: Arabic (Native) · English (C1) · Russian (A2)');
        break;
      case 'stack':
        appendLine(outputEl, 'Frontend: React 19, Next.js, TypeScript, Vite, Tailwind, Canvas 2D', 'term-cyan');
        appendLine(outputEl, 'Backend:  Node.js, Express, Prisma ORM, PostgreSQL, Redis, BullMQ');
        appendLine(outputEl, 'AI / RT:  Google Gemini multimodal AI, Socket.IO WebSockets');
        appendLine(outputEl, 'QA / Ops: Playwright E2E, Capacitor Android, Docker, Azure, Python');
        break;
      case 'projects':
        PROJECTS.forEach((p, idx) => {
          appendLine(outputEl, `  ${idx + 1}. ${p.title} [${p.category}] -> ${p.liveUrl || p.repo}`);
        });
        if (isModal) {
          closeCmdModal();
          activateRoute('projects', true);
        }
        break;
      case 'experience':
        appendLine(outputEl, '• Full-Stack Development Trainee @ Klenka IT Solutions (May–Jul 2026)', 'term-cyan');
        appendLine(outputEl, '• B.Sc. Software Engineering @ AASTMT Smart Village (2023–2026)');
        if (isModal) {
          closeCmdModal();
          activateRoute('experience', true);
        }
        break;
      case 'certs':
        appendLine(outputEl, 'Security & Networking (Mahara-Tech/ITI & OHSC):', 'term-cyan');
        appendLine(outputEl, '  - Network Security (QSBICOXTbH) | Ethical Hacking (qrB1GmZcEi)');
        appendLine(outputEl, '  - Computer Network Fundamentals (MSkR7cxfJ0) | Cyber Security (822365)');
        appendLine(outputEl, 'IBM / Coursera: Cloud Computing · Agility · Git/GitHub · Web Dev');
        break;
      case 'cv':
      case 'resume':
        if (isUpworkSafe) {
          appendLine(outputEl, 'Viewing from Upwork: inspect credentials under /experience or request CV via Upwork.', 'term-cyan');
        } else {
          appendLine(outputEl, 'Opening Marwan-El-Sawy-CV.pdf...', 'term-cyan');
          if (isModal) closeCmdModal();
          openCvModal();
        }
        break;
      case 'socials':
        appendLine(outputEl, 'GitHub:   https://github.com/AAST1M');
        appendLine(outputEl, 'Upwork:   https://www.upwork.com/freelancers/~0160098596f04b3d03');
        if (!isUpworkSafe) {
          appendLine(outputEl, 'LinkedIn: https://www.linkedin.com/in/marwan--el-sawy/');
          appendLine(outputEl, 'Email:    marwan.sedky.elsawy@gmail.com');
          appendLine(outputEl, 'WA:       https://wa.me/201202468444');
        }
        break;
      case 'home':
      case 'about':
      case 'contact':
        appendLine(outputEl, `Navigating to /${cmd}...`, 'term-cyan');
        if (isModal) closeCmdModal();
        activateRoute(cmd, true);
        break;
      case 'ls':
        appendLine(outputEl, 'home/   about/   projects/   experience/   contact/', 'term-cyan');
        break;
      case 'theme':
        applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark', true);
        appendLine(outputEl, `Theme switched to ${document.documentElement.getAttribute('data-theme')}.`, 'term-cyan');
        break;
      case 'lang':
        applyLanguage(currentLang === 'en' ? 'ar' : 'en', true);
        appendLine(outputEl, `Language switched to ${currentLang.toUpperCase()}.`, 'term-cyan');
        break;
      case 'version':
        appendLine(outputEl, 'marwan-elsawy-portfolio v.2026.12 (Vite + Canvas Cosmos + EN/AR)');
        break;
      case 'clear':
        outputEl.innerHTML = '';
        break;
      default:
        appendLine(outputEl, `command not found: '${cmd}'. Type 'help' to see available commands.`, 'term-error');
    }
  }

  if (inlineTermForm && inlineTermInput && inlineTermOutput) {
    inlineTermForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runTerminalCommand(inlineTermInput.value, inlineTermOutput, false);
      inlineTermInput.value = '';
    });
    document.querySelectorAll('[data-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        runTerminalCommand(btn.getAttribute('data-cmd') || '', inlineTermOutput, false);
      });
    });
  }

  if (cmdForm && cmdInput && cmdOutput) {
    cmdForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runTerminalCommand(cmdInput.value, cmdOutput, true);
      cmdInput.value = '';
    });
    document.querySelectorAll('[data-modal-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        runTerminalCommand(btn.getAttribute('data-modal-cmd') || '', cmdOutput, true);
      });
    });
  }

  // ── Contact Form & Copy Email ───────────────────────────────────────────
  const composeForm = document.getElementById('composeForm');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailText = document.getElementById('copyEmailText');

  if (composeForm) {
    composeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const msg = document.getElementById('senderMessage').value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
      window.location.href = `mailto:marwan.sedky.elsawy@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  if (copyEmailBtn && copyEmailText) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('marwan.sedky.elsawy@gmail.com');
        const original = copyEmailText.textContent;
        copyEmailText.textContent = currentLang === 'ar' ? 'تم النسخ ✓' : 'copied ✓';
        setTimeout(() => {
          copyEmailText.textContent = original;
        }, 1800);
      } catch {
        window.location.href = 'mailto:marwan.sedky.elsawy@gmail.com';
      }
    });
  }

  // ── Typewriter Effect ───────────────────────────────────────────────────
  const twEl = document.getElementById('typewriterText');
  let twLineIdx = 0;
  let twCharIdx = 0;
  let twDeleting = false;
  let twTimer = null;

  function resetTypewriter() {
    if (twTimer) {
      clearTimeout(twTimer);
      twTimer = null;
    }
    twLineIdx = 0;
    twCharIdx = 0;
    twDeleting = false;
    if (twEl) twEl.textContent = '';
    tickTypewriter();
  }

  function tickTypewriter() {
    if (!twEl) return;
    const lines = TYPEWRITER_LINES[currentLang] || TYPEWRITER_LINES.en;
    const full = lines[twLineIdx % lines.length];

    if (!twDeleting) {
      twCharIdx = Math.min(twCharIdx + 1, full.length);
      twEl.textContent = full.slice(0, twCharIdx);
      if (twCharIdx === full.length) {
        twDeleting = true;
        twTimer = setTimeout(tickTypewriter, 2600);
        return;
      }
      twTimer = setTimeout(tickTypewriter, 32);
    } else {
      twCharIdx = Math.max(twCharIdx - 1, 0);
      twEl.textContent = full.slice(0, twCharIdx);
      if (twCharIdx === 0) {
        twDeleting = false;
        twLineIdx = (twLineIdx + 1) % lines.length;
        twTimer = setTimeout(tickTypewriter, 350);
        return;
      }
      twTimer = setTimeout(tickTypewriter, 16);
    }
  }
  tickTypewriter();

  // ── Scroll Reveal Observer ──────────────────────────────────────────────
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('reveal-visible'));
  }

  // ── Orbital Starfield Canvas (Dark Mode) ────────────────────────────────
  const canvas = document.getElementById('cosmosCanvas');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    let stars = [];

    const orbits = [
      { rx: 220, ry: 82, rot: -0.52, speed: 0.0028, angle: 0.7, color: '#2ACFF4', size: 3.1 },
      { rx: 310, ry: 120, rot: -0.68, speed: -0.0021, angle: 2.4, color: '#25E48B', size: 2.8 },
      { rx: 410, ry: 155, rot: -0.35, speed: 0.0015, angle: 4.1, color: '#F59E0B', size: 3.0 },
      { rx: 165, ry: 60, rot: 0.42, speed: 0.0038, angle: 5.2, color: '#F43F5E', size: 2.4 },
    ];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(130, Math.floor((W * H) / 13000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.25 + 0.3,
        a: Math.random() * 0.55 + 0.15,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    function draw() {
      requestAnimationFrame(draw);
      if (!document.documentElement.classList.contains('dark')) return;
      t += 0.015;
      ctx.clearRect(0, 0, W, H);

      // Subtle ambient emerald & cyan nebulae
      const g1 = ctx.createRadialGradient(W * 0.12, H * 0.22, 0, W * 0.12, H * 0.22, W * 0.38);
      g1.addColorStop(0, 'rgba(37, 228, 139, 0.08)');
      g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);

      // Twinkling stars
      for (const s of stars) {
        const alpha = s.a * (0.65 + 0.35 * Math.sin(t * 1.4 + s.phase));
        ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orbital core shifted to right-upper-mid like reference cosmos
      const cx = W * 0.68;
      const cy = H * 0.42;

      // Glowing core star
      const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 38);
      coreGlow.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
      coreGlow.addColorStop(0.22, 'rgba(186, 240, 255, 0.35)');
      coreGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 38, 0, Math.PI * 2);
      ctx.fill();

      for (const o of orbits) {
        o.angle += o.speed;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(o.rot);

        // Orbit ellipse ring
        ctx.strokeStyle = `${o.color}33`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, o.rx, o.ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Orbiting glowing node
        const px = Math.cos(o.angle) * o.rx;
        const py = Math.sin(o.angle) * o.ry;
        const ng = ctx.createRadialGradient(px, py, 0, px, py, o.size * 5);
        ng.addColorStop(0, '#ffffff');
        ng.addColorStop(0.35, o.color);
        ng.addColorStop(1, 'transparent');
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(px, py, o.size * 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }
    draw();
  }

  // Initial language & project render
  applyLanguage(currentLang, false);
});
