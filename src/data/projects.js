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
    subtitle: 'Abshir Academy, Mohamed Ashraf, Mobile UI/UX & Canva',
    category: 'uiux',
    badge: 'FREELANCE // MULTI-PROJECT HUB',
    period: 'Freelance',
    description:
      'A multi-project showcase covering responsive client websites (starting with Abshir Academy), Figma mobile app UI/UX prototypes, and Canva promotional brochures.',
    overview:
      'Every client engagement follows a design-first workflow: wireframing and high-fidelity prototyping in Figma to validate layout hierarchy and mobile responsiveness before writing clean frontend code and deploying live. This hub is structured into independent project modules so each client build, mobile UI concept, and Canva brand pack has its own dedicated desktop and mobile gallery.',
    role: 'Freelance Web Developer & UI/UX Designer',
    featured: false,
    tech: ['Figma', 'Canva', 'React', 'Wireframing', 'Prototyping', 'Responsive Web'],
    bullets: [
      'Designed UI/UX for mobile applications using Figma.',
      'Designed and built portfolio websites for Abshir Academy and individual clients.',
      'Designed each site in Figma first, then built responsive layouts that work cleanly on mobile and desktop before deploying live.',
      'Designed brochures and promotional materials using Canva.'
    ],
    showcases: [
      {
        id: 'abshir-academy',
        title: 'Abshir Academy',
        subtitle: 'Bilingual Quran & Islamic Education Website',
        badge: 'CLIENT 01 // LIVE GALLERY',
        description:
          'Responsive bilingual (EN / AR) website featuring light/dark themes, Noorani Qaida & Tajweed program cards, parent testimonials, interactive FAQs, and WhatsApp trial booking.',
        tech: ['Figma', 'React', 'Bilingual EN/AR', 'Dark / Light Mode', 'WhatsApp CTA'],
        theme: {
          bgBase: '#08100c',
          bgPanel: '#0e1913',
          bgElevated: '#15241c',
          primary: '#649a79',
          primaryRgb: '100, 154, 121',
          signal: '#e2b64e',
          signalRgb: '226, 182, 78',
          bright: '#84c29b',
          brightRgb: '132, 194, 155',
          textPrimary: '#eef2ec',
          textHighlight: '#fbfcfa',
          textMuted: '#98ad9f',
          glassBg: 'rgba(8, 16, 12, 0.92)'
        },
        gallery: [
          {
            src: '/assets/Abshir/1.png',
            title: 'Abshir Academy Light-Mode Splash Screen',
            caption: 'Minimalist branded launch screen in light mode featuring the Arabic calligraphy emblem, geometric rosette motifs, and ornamental border.',
            tag: 'DESKTOP // ABSHIR SPLASH',
            orientation: 'desktop'
          },
          {
            src: '/assets/Abshir/2.png',
            title: 'Abshir Academy Dark-Mode Hero & Bilingual Bar',
            caption: 'Landing view for Quran, Islamic Stories, and Character Building for Kids with English/Arabic toggle, light/dark switch, WhatsApp trial CTA, and key trust metrics.',
            tag: 'DESKTOP // ABSHIR HERO',
            orientation: 'desktop'
          },
          {
            src: '/assets/Abshir/3.png',
            title: 'Our Strengths — Value Proposition Grid',
            caption: 'Three-column feature cards highlighting Safe & Caring Teachers, Small Class Sizes, and Flexible Scheduling for families.',
            tag: 'DESKTOP // ABSHIR STRENGTHS',
            orientation: 'desktop'
          },
          {
            src: '/assets/Abshir/4.png',
            title: 'Parent Reviews & Testimonials',
            caption: 'Structured parent feedback showcase featuring 5-star review cards across Prophets stories, Tajweed recitation, and Akhlaq lessons.',
            tag: 'DESKTOP // ABSHIR REVIEWS',
            orientation: 'desktop'
          },
          {
            src: '/assets/Abshir/5.png',
            title: 'Interactive FAQ Accordion',
            caption: 'Expandable inquiries section answering parent questions on age groups (4–16), Noorani Qaida, Tajweed, online/in-person options, and trial booking.',
            tag: 'DESKTOP // ABSHIR FAQ',
            orientation: 'desktop'
          },
          {
            src: '/assets/Abshir/M1.jpeg',
            title: 'Mobile Branded Splash Screen',
            caption: 'Dark-mode mobile launch screen displaying the Abshir Academy emblem and geometric accents.',
            tag: 'MOBILE // ABSHIR SPLASH',
            orientation: 'mobile'
          },
          {
            src: '/assets/Abshir/M2.jpeg',
            title: 'Mobile Hero & Trial Booking CTA',
            caption: 'Responsive mobile hero with collapsible navigation, bilingual toggle, WhatsApp Free Trial CTA, and floating WhatsApp shortcut.',
            tag: 'MOBILE // ABSHIR HERO',
            orientation: 'mobile'
          },
          {
            src: '/assets/Abshir/M3.jpeg',
            title: 'Mobile Core Programs Card',
            caption: 'Mobile course card for Arabic Reading (Noorani Qaida) detailing target age (4–7), delivery mode, and 30-minute class format.',
            tag: 'MOBILE // ABSHIR PROGRAMS',
            orientation: 'mobile'
          },
          {
            src: '/assets/Abshir/M4.jpeg',
            title: 'Mobile Seat Booking & Online Access',
            caption: 'Conversion-focused mobile CTA section for immediate WhatsApp free trial registration and 100% online global availability.',
            tag: 'MOBILE // ABSHIR BOOKING',
            orientation: 'mobile'
          }
        ],
        photoSlots: []
      },
      {
        id: 'mohamed-ashraf-portfolio',
        title: 'Mohamed Ashraf Portfolio',
        subtitle: 'Data Analyst & ML Portfolio — Sample Build',
        badge: 'CLIENT 02 // SAMPLE PORTFOLIO',
        description:
          'One of the custom portfolio websites made as a sample build — designed and developed for Data Analyst Mohamed Ashraf, pairing dark teal cartographic styling with interactive Power BI case study cards and an Inventory Map skills legend.',
        note: 'SAMPLE PORTFOLIO SHOWCASE — One of the client portfolios created as a sample build to demonstrate tailored visual storytelling and frontend execution.',
        tech: ['React', 'Figma', 'Custom Cartography UI', 'Dark / Light Mode', 'Sample Build'],
        theme: {
          bgBase: '#0b1010',
          bgPanel: '#111919',
          bgElevated: '#172323',
          primary: '#3f8a88',
          primaryRgb: '63, 138, 136',
          signal: '#5ec2c0',
          signalRgb: '94, 194, 192',
          bright: '#e5b95c',
          brightRgb: '229, 185, 92',
          textPrimary: '#e6ecec',
          textHighlight: '#f7fafa',
          textMuted: '#8ea3a2',
          glassBg: 'rgba(11, 16, 16, 0.92)'
        },
        gallery: [
          {
            src: '/assets/MA/1.png',
            title: 'Compass Hero & Profile Overview',
            caption: 'Cartography-inspired hero section for Data Analyst & ML Engineer Mohamed Ashraf featuring a circular coordinate compass portrait, theme switcher, and CV/Discoveries CTAs.',
            tag: 'DESKTOP // HERO & COMPASS',
            orientation: 'desktop'
          },
          {
            src: '/assets/MA/2.png',
            title: 'Discoveries — Customer Churn Case Study',
            caption: 'Split-pane Dig Sites showcase highlighting the Power BI Customer Churn & Analytics Dashboard with custom KPI tiles (7,000+ clients, -15% loss), trend chart, and field-journal breakdown.',
            tag: 'DESKTOP // CASE STUDIES',
            orientation: 'desktop'
          },
          {
            src: '/assets/MA/3.png',
            title: 'Terrain & Gear — Inventory Map Legend',
            caption: 'Categorized skills matrix (Charting Tools, Data Terrain, Modeling Gear, Fieldcraft) with interactive tool selection, proficiency bar, and field operation record.',
            tag: 'DESKTOP // SKILLS LEGEND',
            orientation: 'desktop'
          }
        ],
        photoSlots: []
      },
      {
        id: 'client-websites',
        title: 'More Client Websites',
        subtitle: 'Additional Responsive Web Builds',
        badge: 'CLIENT 03 // SLOTS READY',
        description:
          'Dedicated module for additional individual client websites — designed in Figma and deployed with responsive desktop and mobile layouts.',
        tech: ['Figma', 'Responsive Web', 'HTML5 / CSS3', 'React'],
        theme: {
          bgBase: '#050c12',
          bgPanel: '#091520',
          bgElevated: '#0f2131',
          primary: '#1d7a96',
          primaryRgb: '29, 122, 150',
          signal: '#38bdf8',
          signalRgb: '56, 189, 248',
          bright: '#7dd3fc',
          brightRgb: '125, 211, 252',
          textPrimary: '#e6f3fa',
          textHighlight: '#f8fcff',
          textMuted: '#89aec4',
          glassBg: 'rgba(5, 12, 18, 0.92)'
        },
        gallery: [],
        photoSlots: [
          { type: 'desktop', label: 'Client Website — Desktop View 1', tag: 'DESKTOP // CLIENT WEB', hint: 'Add desktop screenshots to /public/assets/ and link them here' },
          { type: 'desktop', label: 'Client Website — Desktop View 2', tag: 'DESKTOP // CLIENT WEB', hint: 'Add additional desktop sections or pages' },
          { type: 'mobile', label: 'Client Mobile View 1', tag: 'MOBILE // CLIENT WEB', hint: 'Add responsive mobile captures' },
          { type: 'mobile', label: 'Client Mobile View 2', tag: 'MOBILE // CLIENT WEB', hint: 'Add mobile navigation or section captures' }
        ]
      },
      {
        id: 'mobile-app-ui',
        title: 'Mobile App UI/UX Concepts',
        subtitle: 'Figma Wireframes & Interactive Prototypes',
        badge: 'CLIENT 04 // SLOTS READY',
        description:
          'End-to-end mobile application interfaces, design systems, and interactive user flows crafted in Figma.',
        tech: ['Figma', 'Mobile UI/UX', 'Design Systems', 'Prototyping'],
        theme: {
          bgBase: '#090612',
          bgPanel: '#110b22',
          bgElevated: '#1a1233',
          primary: '#6d3fc4',
          primaryRgb: '109, 63, 196',
          signal: '#c084fc',
          signalRgb: '192, 132, 252',
          bright: '#e879f9',
          brightRgb: '232, 121, 249',
          textPrimary: '#f1ecfa',
          textHighlight: '#fbf9ff',
          textMuted: '#a694c4',
          glassBg: 'rgba(9, 6, 18, 0.92)'
        },
        gallery: [],
        photoSlots: [
          { type: 'desktop', label: 'Figma Design System & Flow Overview', tag: 'FIGMA // COMPONENT SHEET', hint: 'Add Figma canvas or flow overview exports' },
          { type: 'mobile', label: 'Mobile App Screen 01', tag: 'MOBILE // FIGMA UI', hint: 'Add onboarding or home screen' },
          { type: 'mobile', label: 'Mobile App Screen 02', tag: 'MOBILE // FIGMA UI', hint: 'Add core workflow screen' },
          { type: 'mobile', label: 'Mobile App Screen 03', tag: 'MOBILE // FIGMA PROTOTYPE', hint: 'Add interactive detail or profile screen' }
        ]
      },
      {
        id: 'canva-branding',
        title: 'Canva Brochures & Brand Assets',
        subtitle: 'Print & Digital Promotional Collateral',
        badge: 'CLIENT 05 // SLOTS READY',
        description:
          'Brochures, flyers, and brand marketing materials designed in Canva for client launches and campaigns.',
        tech: ['Canva', 'Brochures', 'Brand Identity', 'Print & Digital'],
        theme: {
          bgBase: '#120906',
          bgPanel: '#1c0f0a',
          bgElevated: '#28160f',
          primary: '#b84a27',
          primaryRgb: '184, 74, 39',
          signal: '#fb923c',
          signalRgb: '251, 146, 60',
          bright: '#fdba74',
          brightRgb: '253, 186, 116',
          textPrimary: '#f7ede8',
          textHighlight: '#fffaf7',
          textMuted: '#be9f91',
          glassBg: 'rgba(18, 9, 6, 0.92)'
        },
        gallery: [],
        photoSlots: [
          { type: 'desktop', label: 'Brochure Spread & Cover Layout', tag: 'DESIGN // CANVA BROCHURE', hint: 'Add exported brochure pages or mockups' },
          { type: 'desktop', label: 'Promotional Flyers & Social Assets', tag: 'DESIGN // CANVA CAMPAIGN', hint: 'Add promotional graphics or brand collateral' }
        ]
      }
    ]
  }
];
