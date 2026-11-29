export const projects = [
  {
    id: 'carkit',
    title: 'CarKit',
    subtitle: 'Cross-Platform Automotive Services App',
    category: 'full-stack',
    badge: 'GRADUATION PROJECT',
    period: '2025 – 2026',
    description:
      'A cross-platform React Native mobile application for car-related services, built from scratch starting from the full system analysis plan through UI/UX design, frontend architecture, and backend authentication.',
    overview:
      'CarKit unifies fragmented automotive commerce and car-related services into one consistent mobile workflow. Built from the ground up as a graduation project, the engineering process spanned full system analysis, Figma UI/UX design, reusable React Native component systems, backend database & authentication support, and end-to-end QA testing.',
    role: 'Frontend Developer, UI/UX & System Analyst',
    featured: true,
    tech: ['React Native', 'JavaScript', 'Figma', 'System Analysis', 'Authentication', 'Git'],
    links: {
      demo: 'https://ankle-slept-59917625.figma.site/',
      demoLabel: 'View Landing Page',
      manual: '/assets/Dark Mode User manual.pdf',
      manualLabel: 'User Manual'
    },
    bullets: [
      'Worked on the whole system analysis plan building the project from scratch.',
      'Developed the frontend of a cross-platform mobile app for car-related services using React Native.',
      'Designed the UI and built reusable components, keeping a consistent design system across screens.',
      'Worked on the UX and system analysis of the app.',
      'Contributed to backend development, supporting database work and user authentication.',
      'Turned team requirements into working features, then tested the UI and functionality and fixed bugs.'
    ],
    gallery: [
      {
        src: '/assets/carkit_mockup.png',
        title: 'Home Discovery & Featured Listings',
        caption: 'Dual-screen mobile UI preview showcasing vehicle discovery, quick filters, and service categories.',
        tag: 'MOBILE UI'
      }
    ],
    photoSlots: [
      { type: 'mobile', label: 'Service Booking & Search', tag: 'MOBILE // BOOKING', hint: 'Add mobile screen captures to /public/assets/' },
      { type: 'mobile', label: 'Auth & User Profile', tag: 'MOBILE // ACCOUNT', hint: 'Add login, onboarding, or account screens' },
      { type: 'mobile', label: 'Figma Design System', tag: 'MOBILE // FIGMA UI', hint: 'Add Figma wireframes or component sheet' }
    ]
  },
  {
    id: 'pdpl-game',
    title: 'PDPL Awareness Game',
    subtitle: 'GB Corp Employee Data Protection Platform (Demo & In Progress)',
    category: 'full-stack',
    badge: 'IN PROGRESS // DEMO PREVIEW · GB CORP',
    noticeTag: 'DEMO DATA · UNDER ACTIVE DEVELOPMENT',
    notice: {
      title: 'ACTIVE DEVELOPMENT // SYNTHETIC DEMO DATA ONLY',
      body: 'This project is still in progress and major architectural and feature expansions are actively underway. All employee names, emails, scores, division metrics, and compliance figures shown in the demo screenshots are 100% synthetic placeholder data created solely to demonstrate the interface — no real user or company data is displayed.'
    },
    period: 'GB Corp · In Progress',
    description:
      'A web-based awareness game in active development for GB Corp employees, turning a 12-topic personal data protection (PDPL) campaign into interactive timed challenges and an admin compliance portal. All shown records use synthetic demo data while major updates are underway.',
    overview:
      'Developed for GB Corp in partnership with the HR internal communications team, PDPL Privacy Pulse transforms Egyptian PDPL Law No. 151/2020 compliance training into a 12-level daily investigation game across Automotive and NBFS tracks. Note: This build is currently in active development with larger changes underway, and every name, score, and report shown in the demo screens is fabricated placeholder data strictly for previewing how the platform will look.',
    role: 'Freelance Full-Stack Web Developer',
    featured: false,
    tech: ['React', 'Node.js', 'Authentication', 'Admin Dashboard', 'Demo Mode', 'In Progress'],
    bullets: [
      'Working with the HR internal communications team to turn a data protection (PDPL) campaign into interactive challenges (project currently in progress with major updates underway).',
      'Structured the game around a 12-topic curriculum covering how employees know, handle, use responsibly, protect, and report personal data.',
      'Designed and built the player experience and admin compliance portal using React and Node.js, populated strictly with synthetic demo data for interface preview.',
      'Developing expanded admin analytics, audit CSV exports, and automated completion certification as part of ongoing major feature updates.'
    ],
    gallery: [
      {
        src: '/assets/GB/Screenshot 2026-11-30 001301.png',
        title: 'Branded GB Corp Launch Screen (WIP)',
        caption: 'Minimal branded launch splash screen for the PDPL awareness platform currently undergoing larger visual and functional iterations.',
        tag: 'DESKTOP // SPLASH (WIP)',
        orientation: 'desktop'
      },
      {
        src: '/assets/GB/Screenshot 2026-11-30 000906.png',
        title: 'Privacy Pulse Sign-In & Campaign Pillars (Demo Preview)',
        caption: 'Split-screen entry showcasing the 4 PDPL pillars (Know It, Handle It, Use It Responsibly, Protect & Report) and Demo Mode access. All sample credentials and roles are mock demo data while the build is in progress.',
        tag: 'DESKTOP // SIGN-IN (DEMO)',
        orientation: 'desktop'
      },
      {
        src: '/assets/GB/Screenshot 2026-11-30 001038.png',
        title: 'Player Investigation Hub & 12 Vault Keys (Demo Data)',
        caption: 'Employee dashboard showing Week 1 ("The First Clue"), 90s timed verdict trigger, 12-level roadmap, PAUSE security habits, and a sample leaderboard using non-real placeholder names and XP.',
        tag: 'DESKTOP // PLAYER HUB (DEMO)',
        orientation: 'desktop'
      },
      {
        src: '/assets/GB/Screenshot 2026-11-30 001111.png',
        title: '90-Second Timed Decision Gameplay (WIP Demo)',
        caption: 'Interactive scenario assessment screen with a live 12-week schedule bar and 90-second decision clock. Visuals and scenario flow reflect an active work-in-progress preview.',
        tag: 'DESKTOP // GAMEPLAY (WIP)',
        orientation: 'desktop'
      },
      {
        src: '/assets/GB/Screenshot 2026-11-30 000945.png',
        title: 'Admin Compliance Command Center (Synthetic Demo Data)',
        caption: 'Administrator portal running in DEMO DATA MODE, displaying placeholder division metrics (Automotive & NBFS) and mock user profiles solely to illustrate upcoming reporting features.',
        tag: 'DESKTOP // ADMIN PORTAL (DEMO)',
        orientation: 'desktop'
      },
      {
        src: '/assets/GB/Mobile 1.jpeg',
        title: 'Mobile Launch Splash (WIP)',
        caption: 'Branded GB Corp mobile launch screen for the PDPL awareness platform currently in active development with larger updates underway.',
        tag: 'MOBILE // SPLASH (WIP)',
        orientation: 'mobile'
      },
      {
        src: '/assets/GB/Mobile 2.jpeg',
        title: 'Mobile Sign-In & Demo Mode',
        caption: 'Responsive sign-in screen clearly running in DEMO MODE with mock 1-click demo access roles (Auto, NBFS, Admin) — no real employee accounts.',
        tag: 'MOBILE // DEMO SIGN-IN',
        orientation: 'mobile'
      },
      {
        src: '/assets/GB/Mobile 3.jpeg',
        title: 'Mobile Investigation Hub (Demo Preview)',
        caption: 'Mobile gameplay hub showing Stage 01 Level 01 ("The First Clue"), 90s timed verdict trigger, and bottom navigation bar using sample demo data.',
        tag: 'MOBILE // PLAYER HUB (DEMO)',
        orientation: 'mobile'
      }
    ],
    photoSlots: []
  },
  {
    id: 'mg-trade',
    title: 'M.G Trade Website',
    subtitle: 'Bilingual Company Portfolio & Export Platform',
    category: 'full-stack',
    badge: 'PRODUCTION // IN-COMPANY',
    period: 'Oct 2024 – Nov 2026',
    description:
      'Built a production bilingual (EN / AR RTL) company portfolio website for M.G Trade that attracted thousands of visitors, featuring dark/light themes, an interactive global export network, and a 6-stage Farm-to-Port operations showcase.',
    overview:
      'Created for M.G Trade alongside hands-on IT and operations responsibilities. The web platform serves as the company’s international digital storefront for agricultural export buyers, featuring full English/Arabic (RTL) localization, light/dark mode support, an interactive regional export network selector, a 6-phase Farm-to-Port process timeline, and responsive mobile layouts.',
    role: 'Web Developer & IT Specialist',
    featured: false,
    tech: ['React', 'JavaScript', 'CSS3', 'Bilingual EN/AR (RTL)', 'Dark / Light Mode', 'Responsive UI'],
    bullets: [
      'Built a production company portfolio website that attracted thousands of visitors.',
      'Implemented full English and Arabic (RTL) localization alongside Light and Dark mode switching.',
      'Designed an interactive Global Export Network view mapping regional cold-chain compliance and freight modalities.',
      'Built a 6-phase Farm-to-Port quality operations carousel with play/pause and step navigation across desktop and mobile.'
    ],
    gallery: [
      {
        src: '/assets/MGT/Web 1.png',
        title: 'Desktop Hero & Export Metrics',
        caption: 'Landing screen highlighting 28+ years of export heritage, key metrics (15,000+ tons, 20+ ports), bilingual AR toggle, and dark mode switch.',
        tag: 'DESKTOP // HERO',
        orientation: 'desktop'
      },
      {
        src: '/assets/MGT/Web 2.png',
        title: 'Interactive Global Export Network',
        caption: 'Regional hub selector connecting Egypt to Europe, Americas, Africa, Middle East, Gulf States, and Asia-Pacific with live compliance details.',
        tag: 'DESKTOP // GLOBAL REACH',
        orientation: 'desktop'
      },
      {
        src: '/assets/MGT/Web 3.png',
        title: 'Farm to Port Process Stepper',
        caption: 'Interactive 6-phase quality operations module covering agro-supervision, dawn harvesting, cold-chain loading, and port handover.',
        tag: 'DESKTOP // PROCESS',
        orientation: 'desktop'
      },
      {
        src: '/assets/MGT/Mobile 1.jpeg',
        title: 'Mobile Branded Splash Screen',
        caption: 'Dark-themed animated emblem launch screen tailored for mobile visitors.',
        tag: 'MOBILE // SPLASH',
        orientation: 'mobile'
      },
      {
        src: '/assets/MGT/Mobile 2.jpeg',
        title: 'Arabic RTL Mobile Layout',
        caption: 'Full right-to-left Arabic localization of the heritage and founding vision sections on mobile.',
        tag: 'MOBILE // ARABIC RTL',
        orientation: 'mobile'
      },
      {
        src: '/assets/MGT/Mobile 3.jpeg',
        title: 'Mobile Dark Mode Process View',
        caption: 'Responsive dark-mode mobile experience for the 6-phase Farm-to-Port operations timeline.',
        tag: 'MOBILE // DARK MODE',
        orientation: 'mobile'
      }
    ],
    photoSlots: []
  },
  {
    id: 'ecommerce-php',
    title: 'E-Commerce Website',
    subtitle: 'PHP Full-Stack Storefront & Admin System',
    category: 'full-stack',
    badge: 'UNIVERSITY PROJECT',
    period: 'University Project',
    description:
      'A complete e-commerce web platform featuring a customer-facing storefront and a dedicated admin panel for inventory and store management, engineered with PHP, HTML5, CSS3, and JavaScript.',
    overview:
      'Built as a full-stack university web engineering project with clear separation between customer shopping flows and back-office administration. Focused primarily on the PHP backend architecture, server-side validation, database persistence, and admin CRUD operations.',
    role: 'Backend & Full-Stack Developer (PHP)',
    featured: false,
    tech: ['PHP', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    bullets: [
      'Built a full e-commerce website with a customer-facing storefront and an admin side for managing the store.',
      'Developed with PHP, HTML5, CSS, and JavaScript.',
      'Worked primarily on the PHP backend, handling database queries, authentication, and store management workflows.'
    ],
    gallery: [],
    photoSlots: [
      { type: 'desktop', label: 'Customer Storefront & Catalog', tag: 'DESKTOP // STOREFRONT', hint: 'Storefront home & product browsing layout' },
      { type: 'desktop', label: 'Shopping Cart & Checkout Flow', tag: 'DESKTOP // CHECKOUT', hint: 'Cart summary & order placement screens' },
      { type: 'desktop', label: 'Admin Store Management Panel', tag: 'DESKTOP // PHP ADMIN', hint: 'PHP backend admin panel for inventory & orders' },
      { type: 'mobile', label: 'Mobile Storefront', tag: 'MOBILE // SHOP', hint: 'Responsive mobile product grid' },
      { type: 'mobile', label: 'Product Details', tag: 'MOBILE // DETAILS', hint: 'Mobile product overview screen' },
      { type: 'mobile', label: 'Mobile Cart Flow', tag: 'MOBILE // CART', hint: 'Mobile checkout screen' }
    ]
  },
  {
    id: 'tradelink',
    title: 'TradeLink',
    subtitle: 'Business Material Exchange System',
    category: 'systems',
    badge: 'SYSTEM ANALYSIS & DESIGN',
    period: 'System Analysis & Design',
    description:
      'Co-developed the complete system analysis and architectural design for an online B2B platform giving small businesses access to resources, expert advice, and networking tools.',
    overview:
      'TradeLink was designed to empower small businesses with shared material exchange, mentorship, and supply-chain networking. Delivered rigorous software engineering and systems modeling documentation covering behavioral, structural, and data-flow perspectives.',
    role: 'System Analyst & Architecture Co-Lead',
    featured: false,
    tech: ['System Analysis', 'Use Cases', 'User Stories', 'Class & Sequence Diagrams', 'DFDs'],
    bullets: [
      'Co-developed the system analysis and design for an online platform giving small businesses resources, expert advice, and networking tools.',
      'Delivered analysis documentation covering use cases, user stories, activity diagrams, sequence diagrams, class diagrams, and DFDs.'
    ],
    gallery: [],
    photoSlots: [
      { type: 'desktop', label: 'Data Flow & Use Case Diagrams', tag: 'DIAGRAM // DFD & USE CASE', hint: 'Context DFD, Level-1 DFD, and Use Case exports' },
      { type: 'desktop', label: 'Sequence & Activity Diagrams', tag: 'DIAGRAM // BEHAVIORAL', hint: 'UML sequence and activity workflow diagrams' },
      { type: 'desktop', label: 'Class Diagram & System Architecture', tag: 'DIAGRAM // STRUCTURAL', hint: 'Full class diagram and system architecture documentation' }
    ]
  },
  {
    id: 'uiux-portfolios',
    title: 'UI/UX & Client Websites',
    subtitle: 'Abshir Academy, Mobile UI/UX & Canva Design',
    category: 'uiux',
    badge: 'FREELANCE // DESIGN & WEB',
    period: 'Freelance',
    description:
      'Designed UI/UX for mobile applications in Figma, created and deployed responsive portfolio websites for Abshir Academy and individual clients, and produced print/digital brochures in Canva.',
    overview:
      'Every client engagement follows a design-first workflow: wireframing and high-fidelity prototyping in Figma to validate layout hierarchy and mobile responsiveness before writing clean frontend code and deploying the live site. Also includes marketing brochures and brand assets designed in Canva.',
    role: 'Freelance Web Developer & UI/UX Designer',
    featured: false,
    tech: ['Figma', 'Canva', 'Wireframing', 'Prototyping', 'Design Systems', 'Responsive Web'],
    bullets: [
      'Designed UI/UX for mobile applications using Figma.',
      'Designed and built portfolio websites for Abshir Academy and individual clients.',
      'Designed each site in Figma first, then built responsive layouts that work cleanly on mobile and desktop before deploying live.',
      'Designed brochures and promotional materials using Canva.'
    ],
    gallery: [],
    photoSlots: [
      { type: 'desktop', label: 'Abshir Academy Website', tag: 'DESKTOP // ABSHIR ACADEMY', hint: 'Desktop showcase of the Abshir Academy portfolio site' },
      { type: 'desktop', label: 'Client Portfolio Websites', tag: 'DESKTOP // CLIENT BUILDS', hint: 'Responsive client portfolio web builds' },
      { type: 'desktop', label: 'Canva Brochures & Brand Assets', tag: 'DESIGN // CANVA', hint: 'Exported brochures and marketing layouts' },
      { type: 'mobile', label: 'Abshir Academy Mobile', tag: 'MOBILE // WEB', hint: 'Responsive mobile layout for Abshir Academy' },
      { type: 'mobile', label: 'Mobile App UI Concept 1', tag: 'MOBILE // FIGMA UI', hint: 'Mobile app UI/UX designed in Figma' },
      { type: 'mobile', label: 'Mobile App UI Concept 2', tag: 'MOBILE // FIGMA PROTOTYPE', hint: 'Interactive mobile screens in Figma' }
    ]
  }
];
