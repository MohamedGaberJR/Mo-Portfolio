export const projects = [
  {
    id: 'carkit',
    title: 'CarKit',
    subtitle: 'Cross-Platform Automotive Services App & Applied Admin Web',
    category: 'full-stack',
    badge: 'GRADUATION PROJECT // 4-PERSON TEAM',
    period: '2025 – 2026',
    description:
      'A cross-platform React Native mobile application and web platform with an applied admin panel for car-related services — made with a dedicated group of 4 people through months of hard work, late nights, and shared commitment.',
    overview:
      'CarKit unifies fragmented automotive commerce and car-related services into one consistent platform. Built from scratch by a group of 4 people pouring genuine hard work into every step, the journey spans: (1) Mobile App UI/UX designed in Figma, (2) a Website featuring a real, applied Admin Panel (not static UI/UX), (3) the implemented React Native Mobile App across Customer, Provider, and Vendor roles, and (4) complete System Analysis, UML, and User Manual documentation.',
    role: 'Frontend Developer, UI/UX & System Analyst (4-Person Team)',
    featured: true,
    tech: ['React Native', 'JavaScript', 'Figma', 'Applied Admin Panel', 'Authentication', 'System Analysis'],
    links: {
      demo: 'https://ankle-slept-59917625.figma.site/',
      demoLabel: 'View Landing Page',
      manual: '/assets/CK/User manual.pdf',
      manualLabel: 'User Manual (PDF)'
    },
    galleryTitle: 'UI/UX, Applied Admin Web & Real App',
    galleryDescription:
      'Made with a group consisting of 4 people with hard work, persistence, and shared passion — structured from the Mobile App UI/UX, to the Website & Applied Admin Panel (implemented, not UI/UX), to the Real Mobile App screens.',
    bullets: [
      'Built from scratch alongside a dedicated 4-person team through countless hours of hard work across system analysis, UI/UX, web admin panel, mobile app, and documentation.',
      'Designed the mobile app UI/UX and reusable component system in Figma before frontend implementation.',
      'Delivered the CarKit website with a real, applied Admin Panel (not static UI/UX) for managing platform operations.',
      'Developed the cross-platform React Native mobile app frontend and supported backend database and user authentication.',
      'Turned shared team ideas into working features, tested UI and functionality end-to-end, and refined every detail together.'
    ],
    showcases: [
      {
        id: 'carkit-mobile-uiux',
        title: 'Mobile App UI/UX',
        subtitle: 'Figma Wireframes, Design System & Mobile Prototypes',
        badge: '01 // MOBILE UI/UX · 4-PERSON TEAM',
        description:
          'First stage of the CarKit project: mobile application UI/UX flows, component systems, and multi-role prototypes crafted in Figma by our 4-person team with care and hard work.',
        note: 'MADE WITH A GROUP OF 4 PEOPLE WITH HARD WORK — Every screen and component here reflects long nights of designing, iterating, and building together.',
        tech: ['Figma', 'Mobile UI/UX', 'Design System', 'Prototyping', '4-Person Team Effort'],
        gallery: [
          {
            src: '/assets/CK/UI/UIUX.png',
            title: 'Prototype Flow & Multi-Role System Sheet',
            caption: 'Full Figma prototype overview covering Customer, Vendor, Service Provider, and Admin flows prepared by the CarKit group.',
            tag: 'DESKTOP // FIGMA PROTOTYPE SHEET',
            orientation: 'desktop'
          },
          {
            src: '/assets/CK/UI/UI1.png',
            title: 'Orders Management UI/UX',
            caption: 'Figma mobile screen for order tracking with status filters (All, New, Shipped, Delivered) and order summary cards.',
            tag: 'UI/UX // ORDERS SCREEN',
            orientation: 'mobile'
          },
          {
            src: '/assets/CK/UI/UI2.png',
            title: 'Spare Part Details UI/UX',
            caption: 'Product detail prototype for automotive parts (Performance Ceramic Brake Pad Kit) with seller rating and Add to Cart CTA.',
            tag: 'UI/UX // PRODUCT DETAILS',
            orientation: 'mobile'
          },
          {
            src: '/assets/CK/UI/UI3.png',
            title: 'Analytics Dashboard UI/UX',
            caption: 'Seller & provider analytics interface featuring revenue cards, order KPIs, and 30-day sales trend visualization.',
            tag: 'UI/UX // ANALYTICS',
            orientation: 'mobile'
          },
          {
            src: '/assets/CK/UI/UI4.png',
            title: 'Payment Gateway UI/UX',
            caption: 'Checkout prototype supporting Credit/Debit Cards, Fawry, and Vodafone Cash tailored for the Egyptian market.',
            tag: 'UI/UX // CHECKOUT',
            orientation: 'mobile'
          }
        ],
        photoSlots: []
      },
      {
        id: 'carkit-website-admin',
        title: 'Website & Applied Admin Panel',
        subtitle: 'Implemented Web Portal & Applied Admin Panel (Not UI/UX)',
        badge: '02 // APPLIED ADMIN WEB · 4-PERSON TEAM',
        statusLabel: 'APPLIED · 4-PERSON TEAM',
        description:
          'The CarKit website includes a real, applied Admin Panel — not a UI/UX mockup, but an implemented, working administrative system built by our 4-person team through real hard work to manage users, listings, services, and operations.',
        note: 'APPLIED ADMIN PANEL (NOT UI/UX) · MADE WITH A GROUP OF 4 PEOPLE WITH HARD WORK — Built from the ground up with real persistence and dedication.',
        links: {
          demo: 'https://ankle-slept-59917625.figma.site/',
          demoLabel: 'View Landing Page'
        },
        tech: ['Applied Admin Panel', 'Live Web Portal', 'Backend Connected', 'User & Listing CRUD', '4-Person Team Effort'],
        gallery: [],
        photoSlots: []
      },
      {
        id: 'carkit-real-app',
        title: 'Real Mobile App Screenshots',
        subtitle: 'Implemented Cross-Platform React Native Build',
        badge: '03 // REAL APP PICS · 4-PERSON TEAM',
        description:
          'Real screenshots captured from the implemented React Native mobile application — engineered, wired to live authentication and databases, and tested through months of hard work by our 4-person group.',
        note: 'MADE WITH A GROUP OF 4 PEOPLE WITH HARD WORK — Real implemented app screens across Customer, Provider, and Vendor roles.',
        tech: ['React Native', 'JavaScript', 'Authentication', 'Database Sync', '4-Person Team Effort'],
        gallery: [],
        photoSlots: [],
        roleViews: [
          {
            id: 'customer',
            label: 'Customer Pages',
            subtitle: 'Magenta & Purple Customer Experience',
            badge: 'CUSTOMER // REAL APP',
            boxTheme: {
              boxBg:
                'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(168, 40, 148, 0.22), transparent 65%), linear-gradient(180deg, #1b0729 0%, #100419 100%)',
              headerBg:
                'linear-gradient(90deg, rgba(168, 40, 148, 0.28), rgba(123, 44, 191, 0.22), rgba(27, 7, 41, 0.95))',
              accent: '#d946b8',
              accentRgb: '217, 70, 184',
              borderColor: 'rgba(217, 70, 184, 0.5)',
              bezelBg: 'linear-gradient(155deg, #2a0c3d, #11041c)',
              tagColor: '#f3b8ea'
            },
            gallery: [
              {
                src: '/assets/CK/Pro/Customer/IMG_3755.PNG',
                title: 'Customer Home & 24/7 Emergency Rescue',
                caption: 'Real React Native home screen with 24/7 Roadside Rescue alert banner, flash-sale carousel, and Featured Services.',
                tag: 'CUSTOMER // HOME',
                orientation: 'mobile'
              },
              {
                src: '/assets/CK/Pro/Customer/IMG_3756.PNG',
                title: 'Shop Parts & Vehicle Quick-Add',
                caption: 'Automotive parts storefront with Add Vehicle shortcut, vendor listings, and automatic free-shipping banner.',
                tag: 'CUSTOMER // SHOP PARTS',
                orientation: 'mobile'
              },
              {
                src: '/assets/CK/Pro/Customer/IMG_3757.PNG',
                title: 'Search & Category Filter',
                caption: 'Personalize Search flow filtering across All, Products, and Services with live product cards.',
                tag: 'CUSTOMER // SEARCH',
                orientation: 'mobile'
              },
              {
                src: '/assets/CK/Pro/Customer/IMG_3758.PNG',
                title: 'My Cart & Checkout Summary',
                caption: 'Live shopping cart with quantity steppers, item removal, total calculation (3,100 EGP), and Checkout action.',
                tag: 'CUSTOMER // CART',
                orientation: 'mobile'
              }
            ]
          },
          {
            id: 'provider',
            label: 'Provider Pages',
            subtitle: 'Emerald & Mint Service Provider Suite',
            badge: 'PROVIDER // REAL APP',
            boxTheme: {
              boxBg:
                'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(16, 185, 129, 0.2), transparent 65%), linear-gradient(180deg, #062119 0%, #03120e 100%)',
              headerBg:
                'linear-gradient(90deg, rgba(11, 110, 82, 0.36), rgba(16, 185, 129, 0.18), rgba(6, 33, 25, 0.95))',
              accent: '#10b981',
              accentRgb: '16, 185, 129',
              borderColor: 'rgba(16, 185, 129, 0.5)',
              bezelBg: 'linear-gradient(155deg, #0b3327, #04140f)',
              tagColor: '#6ee7b7'
            },
            gallery: [
              {
                src: '/assets/CK/Pro/Provider/WhatsApp Image 2026-06-01 at 12.06.49 AM.jpeg',
                title: 'Provider Dashboard & Growth KPIs',
                caption: 'Real provider hub tracking daily bookings, total customers, revenue, Promote Your Services, Analytics, and Manage Team.',
                tag: 'PROVIDER // DASHBOARD',
                orientation: 'mobile'
              },
              {
                src: '/assets/CK/Pro/Provider/WhatsApp Image 2026-06-01 at 12.06.50 AM (1).jpeg',
                title: 'Services Catalog Management',
                caption: 'Service catalog controls with total/enabled/disabled counts, search, sort filters, and instant enable/disable toggles.',
                tag: 'PROVIDER // SERVICES',
                orientation: 'mobile'
              },
              {
                src: '/assets/CK/Pro/Provider/WhatsApp Image 2026-06-01 at 12.06.50 AM (2).jpeg',
                title: 'Service Bookings & Status Tracker',
                caption: 'Bookings list filtering Pending, Confirmed, and In Progress jobs with scheduled time slots and customer totals.',
                tag: 'PROVIDER // BOOKINGS',
                orientation: 'mobile'
              },
              {
                src: '/assets/CK/Pro/Provider/WhatsApp Image 2026-06-01 at 12.06.50 AM (3).jpeg',
                title: 'Emergency Team Assignment',
                caption: 'Live emergency technician roster with Add Employee action, online status badge, and assigned service counts.',
                tag: 'PROVIDER // EMERGENCY TEAM',
                orientation: 'mobile'
              }
            ]
          },
          {
            id: 'vendor',
            label: 'Vendor Pages',
            subtitle: 'Royal Navy & Sky Blue Vendor Storefront',
            badge: 'VENDOR // REAL APP',
            boxTheme: {
              boxBg:
                'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(14, 165, 233, 0.22), transparent 65%), linear-gradient(180deg, #071936 0%, #040d1f 100%)',
              headerBg:
                'linear-gradient(90deg, rgba(29, 60, 138, 0.4), rgba(14, 165, 233, 0.2), rgba(7, 25, 54, 0.95))',
              accent: '#38bdf8',
              accentRgb: '56, 189, 248',
              borderColor: 'rgba(56, 189, 248, 0.52)',
              bezelBg: 'linear-gradient(155deg, #0e2859, #051026)',
              tagColor: '#bae6fd'
            },
            gallery: [
              {
                src: '/assets/CK/Pro/Vendor/WhatsApp Image 2026-05-31 at 11.46.40 PM.jpeg',
                title: 'Vendor Dashboard & Revenue Hub',
                caption: 'Real vendor overview displaying product count, active orders, 11,230 EGP revenue, low-stock alerts, and quick actions.',
                tag: 'VENDOR // DASHBOARD',
                orientation: 'mobile'
              },
              {
                src: '/assets/CK/Pro/Vendor/WhatsApp Image 2026-05-31 at 11.46.40 PM (1).jpeg',
                title: 'Inventory & Stock Stepper',
                caption: 'Product inventory management with stock health counters, status chips, and inline stock quantity steppers.',
                tag: 'VENDOR // INVENTORY',
                orientation: 'mobile'
              },
              {
                src: '/assets/CK/Pro/Vendor/WhatsApp Image 2026-05-31 at 11.46.41 PM (1).jpeg',
                title: 'Vendor Orders & Fulfillment',
                caption: 'Order management feed filtering Pending, Processing, and Shipped orders with customer details and EGP totals.',
                tag: 'VENDOR // ORDERS',
                orientation: 'mobile'
              },
              {
                src: '/assets/CK/Pro/Vendor/WhatsApp Image 2026-05-31 at 11.46.41 PM (2).jpeg',
                title: 'Vendor Sales Analytics',
                caption: 'Detailed vendor analytics with Weekly/Monthly/Yearly toggles, revenue growth, avg order value, and sales trend curve.',
                tag: 'VENDOR // ANALYTICS',
                orientation: 'mobile'
              }
            ]
          }
        ]
      }
    ],
    documentation: {
      eyebrow: '03 // DOCUMENTATION & TEAM DELIVERABLES',
      title: 'Project Documentation & Team Artifacts',
      description:
        'System analysis, architecture diagrams, user manual, and engineering documentation showing everything our 4-person group built together with hard work.',
      groupNote:
        'MADE WITH A GROUP CONSISTING OF 4 PEOPLE WITH HARD WORK — Every diagram, system plan, user manual, and line of code here carries the late nights, patience, and shared determination our 4-person team poured into bringing CarKit to life.',
      files: [
        {
          title: 'CarKit User Manual (PDF)',
          tag: 'DOCUMENTATION // PDF',
          credit: '4-Person Team · Hard Work',
          description:
            'Comprehensive user manual documenting app screens, user flows, and features built by our 4-person group.',
          href: '/assets/CK/User manual.pdf',
          actionLabel: 'Open User Manual'
        },
        {
          title: 'CarKit Web Landing Page',
          tag: 'WEB PORTAL // LIVE',
          credit: '4-Person Team · Hard Work',
          description:
            'Public product landing page showcasing the CarKit automotive services platform.',
          href: 'https://ankle-slept-59917625.figma.site/',
          actionLabel: 'Visit Landing Page'
        }
      ],
      slots: [
        {
          tag: 'DOC // SYSTEM ANALYSIS',
          credit: '4-Person Team · Hard Work',
          title: 'System Analysis & SRS Plan',
          hint: 'Problem definition, functional/non-functional requirements, and feasibility study crafted through teamwork and hard work by our 4-person group.'
        },
        {
          tag: 'DOC // UML & ERD',
          credit: '4-Person Team · Hard Work',
          title: 'UML Diagrams & Database ERD',
          hint: 'Use Case, Sequence, Activity, Class Diagrams, and Database ERD designed together by our 4-person group.'
        },
        {
          tag: 'DOC // ENGINEERING & QA',
          credit: '4-Person Team · Hard Work',
          title: 'Backend Auth, API & Testing Docs',
          hint: 'API workflows, authentication setup, and QA testing reports completed through shared effort by our 4-person team.'
        }
      ]
    }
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
    id: 'uiux-portfolios',
    title: 'Client Websites',
    subtitle: 'Abshir Academy, Mohamed Ashraf & 10+ Client Builds',
    category: 'uiux',
    badge: 'FREELANCE // CLIENT WEBSITES',
    period: 'Freelance',
    description:
      'A curated showcase of custom responsive client websites — featuring Abshir Academy and selected highlights from 10+ bespoke client portfolios designed in Figma and built from scratch.',
    overview:
      'Every client engagement follows a design-first workflow: wireframing and high-fidelity prototyping in Figma to validate layout hierarchy and responsiveness before writing clean frontend code and deploying live. This hub brings together independent client website builds, each with its own tailored visual identity and gallery.',
    role: 'Freelance Web Developer & UI/UX Designer',
    featured: false,
    tech: ['Figma', 'React', 'Responsive Web', 'Bilingual EN/AR', 'Custom UI', 'Deployment'],
    bullets: [
      'Designed and built custom websites and portfolios for Abshir Academy and 10+ individual clients.',
      'Designed each site in Figma first, then built responsive layouts that work cleanly across desktop and mobile before deploying live.',
      'Tailored each website’s layout, visual identity, and color palette to match the client’s field and audience.'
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
        subtitle: 'Data Analyst & Machine Learning Cartography Portfolio',
        badge: 'CLIENT 02 // 10+ PORTFOLIOS BUILT',
        description:
          'Featured build from 10+ custom portfolio websites designed and developed for clients across different industries — crafted for Data Analyst Mohamed Ashraf with dark teal cartographic styling, interactive Power BI case study cards, and an Inventory Map skills legend.',
        note: '10+ CLIENT PORTFOLIOS DELIVERED — One of more than 10 custom portfolio websites designed and built for individual clients.',
        tech: ['React', 'Figma', 'Custom Cartography UI', 'Dark / Light Mode', 'Interactive Cards'],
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
        id: 'sales-ambassador-portfolio',
        title: 'Senior Sales & Brand Ambassador Portfolio',
        subtitle: 'Luxury Retail & Brand Identity Personal Portfolio',
        badge: 'CLIENT 03 // 10+ PORTFOLIOS BUILT',
        description:
          'Bespoke dark-mode portfolio built for a Senior Sales Specialist & Brand Ambassador — featuring a starlit animated splash intro, personal note & contact cards, KPI metrics (28%+ sales growth, 500+ VIP clients), featured projects, certifications, and PDF export.',
        note: 'PRIVACY NOTICE — Personal data in this portfolio is hidden for personal reasons (one of 10+ client portfolios delivered).',
        tech: ['React', 'Custom Splash Intro', 'PDF Export', 'Luxury Retail UI', 'Bespoke Theme'],
        theme: {
          bgBase: '#090412',
          bgPanel: '#110820',
          bgElevated: '#190d2e',
          primary: '#7e22ce',
          primaryRgb: '126, 34, 206',
          signal: '#d946ef',
          signalRgb: '217, 70, 239',
          bright: '#f472b6',
          brightRgb: '244, 114, 182',
          textPrimary: '#f3eaf9',
          textHighlight: '#fcf8ff',
          textMuted: '#a991be',
          glassBg: 'rgba(9, 4, 18, 0.92)'
        },
        gallery: [
          {
            src: '/assets/SO/1.png',
            title: 'Starlit Animated Splash Intro',
            caption: 'Custom branded launch screen for Senior Sales Specialist & Brand Ambassador with glowing magenta progress bar, starfield accents, and Skip Intro control.',
            tag: 'DESKTOP // SPLASH INTRO',
            orientation: 'desktop'
          },
          {
            src: '/assets/SO/2.png',
            title: 'Hero Profile, Personal Note & KPI Strip',
            caption: 'Split profile layout combining About Me & Personal Note, glowing portrait ring, Contact & social links, Replay Intro / Print-to-PDF actions, and performance metrics.',
            tag: 'DESKTOP // HERO & KPIS',
            orientation: 'desktop'
          },
          {
            src: '/assets/SO/3.png',
            title: 'Featured Projects, Certifications & Honors',
            caption: 'Structured showcase of retail & event initiatives (Visual Merchandising, Clienteling, Retail Strategy), Certifications, Honors & Awards, and References.',
            tag: 'DESKTOP // PROJECTS & AWARDS',
            orientation: 'desktop'
          }
        ],
        photoSlots: []
      }
    ]
  },
  {
    id: 'ecommerce-php',
    title: 'E-Commerce Website',
    subtitle: 'PHP Full-Stack Storefront & Admin System',
    category: 'full-stack',
    badge: 'MADE AT UNI // FULL-STACK',
    period: 'University Project',
    hasPage: false,
    description:
      'A full-stack e-commerce website made at university, featuring a customer-facing storefront and a dedicated admin panel for inventory and store management using PHP, HTML5, CSS3, and JavaScript.',
    role: 'Backend & Full-Stack Developer (PHP)',
    featured: false,
    tech: ['PHP', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    bullets: [
      'Built at university as a complete e-commerce website with a customer-facing storefront and an admin side for managing the store.',
      'Developed with PHP, HTML5, CSS, and JavaScript.',
      'Worked primarily on the PHP backend, handling database queries, authentication, and store management workflows.'
    ],
    gallery: [],
    photoSlots: []
  },
  {
    id: 'tradelink',
    title: 'TradeLink',
    subtitle: 'Business Material Exchange System (University Project)',
    category: 'systems',
    badge: 'MADE AT UNI // SYSTEM ANALYSIS',
    period: 'University Project',
    hasPage: false,
    description:
      'Co-developed at university the complete system analysis and architectural design for an online B2B platform giving small businesses access to resources, expert advice, and networking tools.',
    role: 'System Analyst & Architecture Co-Lead',
    featured: false,
    tech: ['System Analysis', 'Use Cases', 'User Stories', 'Class & Sequence Diagrams', 'DFDs'],
    bullets: [
      'Co-developed at university the system analysis and design for an online platform giving small businesses resources, expert advice, and networking tools.',
      'Delivered analysis documentation covering use cases, user stories, activity diagrams, sequence diagrams, class diagrams, and DFDs.'
    ],
    gallery: [],
    photoSlots: []
  },
  {
    id: 'cib-certificate',
    title: 'CIB Summer Internship Certificate',
    subtitle: 'Commercial International Bank (CIB) — “The Green Leap” Program',
    category: 'training',
    badge: 'CERTIFIED // BANKING & CYBERSECURITY',
    period: 'August 2025',
    hideFromWork: true,
    breadcrumbGroup: 'CERTIFICATES',
    roleLabel: 'PROGRAM',
    role: 'CIB Summer Program — “The Green Leap”',
    featured: false,
    description:
      'Official Certificate of Attendance awarded by Commercial International Bank (CIB Egypt) for completing the August 2025 Summer Internship Program (“The Green Leap”), covering sustainability, ESG, cybersecurity, and workplace inclusion.',
    overview:
      'Presented to Mohamed Mohamed Gaber Abd El-Latif in August 2025 in recognition of completing CIB’s “The Green Leap” Summer Internship Program (ISO 29993:2017 BSI-certified). The curriculum brought together global training partners including IFC (World Bank Group), Euromoney Learning, SAS, Frankfurt School of Finance & Management, LinkedIn Learning, Udemy Business, Proparco, X University, ESG & Data for Good, EMC, JBS Training, Holberton School, and JETS.',
    tech: [
      'CIB Egypt',
      'The Green Leap',
      'Sustainability & ESG',
      'Cybersecurity',
      'IFC · SAS · Frankfurt School',
      'ISO 29993:2017'
    ],
    galleryTitle: 'Official Certificate of Attendance',
    galleryDescription:
      'High-resolution Certificate of Attendance issued by Commercial International Bank (CIB) in August 2025 — click to inspect fullscreen.',
    breakdownTitle: 'Program Highlights & Training Partners',
    bullets: [
      'Awarded Certificate of Attendance for participating in and completing CIB Summer Program — “The Green Leap” (August 2025).',
      'Covered core tracks across sustainability, ESG & Data for Good, cybersecurity awareness, and gender equality in the workplace.',
      'Completed modules delivered alongside international partners: IFC (World Bank Group), Euromoney Learning, SAS, Frankfurt School of Finance & Management, LinkedIn Learning, Udemy Business, Proparco, and Holberton School.',
      'Program accredited under ISO 29993:2017 (BSI) and endorsed by CIB’s Chief Human Resources Officer.'
    ],
    gallery: [
      {
        src: '/assets/CIB/CIB.png',
        title: 'CIB Summer Internship — Certificate of Attendance (Aug 2025)',
        caption:
          'Official Certificate of Attendance presented to Mohamed Mohamed Gaber Abd El-Latif for completing CIB Summer Program “The Green Leap”, featuring global partner endorsements and ISO 29993:2017 certification.',
        tag: 'CERTIFICATE // CIB EGYPT · AUG 2025',
        orientation: 'desktop'
      }
    ],
    photoSlots: []
  }
];
