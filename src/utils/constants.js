// ─── constants.js ─────────────────────────────────────────────────────────────

export const ROUTES = {
  HOME:         '/home',
  ABOUT:        '/about',
  EXPERIENCE:   '/experience',
  PORTFOLIO:    '/portfolio',
  CONTACT:      '/contact',
  CERTIFICATIONS: '/certifications',
};

export const PERSONAL = {
  name:      'Arvind Yadav',
  email:     'arvindyadav.20062005@gmail.com',
  phone:     '+91 7049693070',
  linkedin:  'https://www.linkedin.com/in/arvindyadav2028',
  github:    'https://github.com/arvindyadav2028',
  twitter:   'https://x.com/Arvind_',
  facebook:  'https://www.facebook.com/arvindyadav',
  instagram: 'https://www.instagram.com/arvindyadav_',
  dribbble:  'https://dribbble.com/arvindyadav',
  resume:    'assets/documents/ArvindYadavResume.pdf',
  location:  'Bhopal, Madhya Pradesh, India',
  college:   'Lakshmi Narain College of Technology (LNCT), Bhopal',
  degree:    'B.Tech in Computer Science & Engineering',
  cgpa:      '7.94 / 10',
  batch:     'Sep 2023 — Present',
  summary:   'Full-stack and Java developer with hands-on internship and project experience building production-level web applications and real-time monitoring systems. Proficient in Java, Node.js, Express.js, React, MySQL, and MongoDB. Skilled in REST API design, JWT authentication, role-based access control, and MVC-architected backends.',
};

export const EMAILJS = {
  serviceId:  'service_9j6jt9o',
  templateId: 'template_kdrp4kl',
  publicKey:  'aNvD0OnCeYSoRGMnl',
};

// ─── Skills (grouped by category for the About page) ──────────────────────────
export const SKILL_GROUPS = {
  Languages:    ['Java', 'JavaScript', 'C/C++', 'SQL', 'HTML', 'CSS'],
  'Frameworks & Libraries': [
    'Node.js', 'Express.js', 'React', 'Mongoose', 'Tailwind CSS',
    'JavaFX', 'Java Swing', 'Passport.js', 'JDBC', 'Axios',
    'React Router', 'ZXing', 'Tesseract OCR',
  ],
  Databases:    ['MySQL', 'MongoDB'],
  'Tools & Concepts': [
    'Git', 'GitHub', 'Postman', 'REST API Design', 'JWT Authentication',
    'MVC Architecture', 'RBAC', 'Geospatial Indexing',
    'Real-Time Data Processing', 'OOP',
  ],
};

// ─── Experience ───────────────────────────────────────────────────────────────
export const EXPERIENCE_DATA = [
  {
    id: 1,
    company:  'Creativespell',
    url:      'https://www.creativespell.com/',
    logo:     'assets/images/creativespell-logo.png',
    logoAlt:  'Creativespell',
    period:   'Oct 2025 — Mar 2026',
    type:     'Hybrid · Bhopal, MP',
    role:     'Full Stack Developer',
    description: 'Worked on production-grade web applications and campaign management systems using the MERN stack and RESTful APIs, handling 500+ campaign records.',
    bullets: [
      'Developed and maintained full-stack modules using Node.js, Express.js, and MongoDB in a production environment handling 500+ campaign records.',
      'Implemented JWT-based authentication, RESTful APIs for campaign management, and MVC-structured backend with server-side validation.',
      'Built SEO-friendly listing platform with modular architecture, improving system reliability and user engagement tracking.',
    ],
    techs: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API', 'MVC', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 2,
    company:  'Parabit Technology Pvt. Ltd.',
    url:      'https://www.parabit.in/',
    logo:     'assets/images/parabit-logo.png',
    logoAlt:  'Parabit Technology',
    period:   'Jan 2025 — Jul 2025',
    type:     'On-site · Bhopal, MP',
    role:     'Software Developer Intern',
    description: 'Contributed to INSS (Intelligent Navigation & Sentinel System) for vehicle tracking, OCR processing, and crowd monitoring — 160 hours of industrial training.',
    bullets: [
      'Developed OCR module (Tesseract) for automated text extraction and integrated ZXing for QR/barcode vehicle validation, reducing manual data entry by 60%.',
      'Built auto-updating Java Swing and JavaFX dashboards visualizing real-time checkpoint traffic for 1000+ daily vehicle entries.',
      'Implemented role-based access control (RBAC) for multi-level authority management and optimized JDBC-based MySQL backend modules.',
    ],
    techs: ['Java', 'JavaFX', 'Java Swing', 'MySQL', 'JDBC', 'Tesseract OCR', 'ZXing', 'RBAC', 'SQL'],
  },
];

// ─── Portfolio / Projects ──────────────────────────────────────────────────────
export const PORTFOLIO_DATA = [
  {
    id: 1,
    className:  'redpulse',
    title:      'RedPulse — Blood Management Platform',
    subtitle:   'MERN · JWT · Mongoose · Tailwind CSS',
    githubUrl:  'https://github.com/arvindyadav2028/RedPulse',
    period:     'May 2026 — Present',
    description: 'Architected a full-stack multi-tenant blood management platform with 4 user roles (donor, staff, admin, user), separate onboarding flows, and role-specific dashboards.',
    bullets: [
      'Dual-token JWT auth (15-min access + 7-day httpOnly refresh) with token rotation, rate limiting, Helmet security, and bcrypt OTP.',
      'Designed 17 Mongoose models with 2dsphere geo-indexes for location-based donor matching and TTL-indexed OTP collection.',
      'Schemas for inventory, blood requests, and emergency alert workflows across multi-tenant architecture.',
    ],
    defaultImg: 'assets/images/portfolio/redpulse.jpg',
    hoverImg:   'assets/images/portfolio/redpulse-dashboard.jpg',
    techs: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS', 'Mongoose', 'REST API'],
  },
  {
    id: 2,
    className:  'inss',
    title:      'INSS — Intelligent Navigation & Sentinel System',
    subtitle:   'Java · JavaFX · MySQL · JDBC · OCR',
    githubUrl:  'https://github.com/arvindyadav2028/INSS',
    period:     'Jan 2025 — Jul 2025',
    description: 'Built centralized Java desktop app for real-time vehicle and crowd monitoring across Zone–Circle–Checkpoint hierarchies.',
    bullets: [
      'Auto-updating JavaFX dashboards for 1000+ daily entries with JFreeChart live charts.',
      'Integrated Tesseract OCR and ZXing barcode processing for vehicle validation.',
      'Designed MySQL schema for real-time data collection, audit logging, and reporting.',
    ],
    defaultImg: 'assets/images/portfolio/inss.jpg',
    hoverImg:   'assets/images/portfolio/inss-dashboard.jpg',
    techs: ['Java', 'JavaFX', 'MySQL', 'JDBC', 'Tesseract OCR', 'ZXing', 'JFreeChart'],
  },
  {
    id: 3,
    className:  'roomlist',
    title:      'Room & Hotel Listing Platform',
    subtitle:   'Node.js · Express.js · MongoDB · MVC',
    githubUrl:  'https://github.com/arvindyadav2028',
    period:     '2024',
    description: 'Full-stack property listing platform enabling users to create, manage, and explore room and hotel listings with authentication, reviews, and cloud-based storage.',
    bullets: [
      'MVC-structured backend with Passport.js-based authentication and session management.',
      'CRUD operations for listings with image uploads, reviews, and map-based location display.',
      'RESTful routes with server-side validation and modular architecture.',
    ],
    defaultImg: 'assets/images/portfolio/roomlisting.jpg',
    hoverImg:   'assets/images/portfolio/roomlisting-dashboard.jpg',
    techs: ['Node.js', 'Express.js', 'MongoDB', 'Passport.js', 'JavaScript', 'HTML', 'CSS', 'MVC'],
  },
  {
    id: 4,
    className:  'mobility',
    title:      'Smart Mobility & Access Management',
    subtitle:   'Java · JavaFX · MySQL · JFreeChart',
    githubUrl:  'https://github.com/arvindyadav2028',
    period:     '2025',
    description: 'Real-time monitoring dashboard for crowd and vehicle analytics with live charts, checkpoint tracking, and event management for large-scale gatherings.',
    bullets: [
      'Live JFreeChart dashboards with auto-refresh for real-time crowd density analytics.',
      'Checkpoint-based entry/exit tracking with zone and circle hierarchy management.',
      'MySQL-backed reporting system for event management and audit trails.',
    ],
    defaultImg: 'assets/images/portfolio/mobility.jpg',
    hoverImg:   'assets/images/portfolio/mobility-dashboard.jpg',
    techs: ['Java', 'JavaFX', 'MySQL', 'JDBC', 'JFreeChart', 'SQL'],
  },
];

// ─── Certifications ───────────────────────────────────────────────────────────
export const CERTIFICATIONS_DATA = [
  {
    id: 1,
    title:    'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer:   'Oracle University',
    date:     'October 14, 2025',
    credId:   '102905812OCI25GAIOCP',
    pdf:      'assets/documents/Oracle_Generative_AI.pdf',
    badge:    'assets/images/oracle-badge.png',
    color:    '#C74634',
  },
  {
    id: 2,
    title:    'OCI AI Foundations Associate',
    issuer:   'Oracle University',
    date:     '2025',
    credId:   'OCI AI Foundations',
    pdf:      'assets/documents/OCI_AI_Foundations.pdf',
    badge:    'assets/images/oracle-badge.png',
    color:    '#C74634',
  },
  {
    id: 3,
    title:    'Industrial Training Certificate — Java, JavaFX & MySQL',
    issuer:   'Parabit Technology Pvt. Ltd.',
    date:     'Jan 2025 — Jul 2025 (160 hours)',
    credId:   'MJRTRA-511 · Enroll: 0103CS231087',
    pdf:      'assets/documents/PBT-ArvindYadav-ITC.pdf',
    badge:    'assets/images/parabit-badge.png',
    color:    '#1a6faf',
  },
  {
    id: 4,
    title:    'Programming in Core Java & MySQL',
    issuer:   'Parabit Technology Pvt. Ltd.',
    date:     'Aug 2024 — Dec 2024',
    credId:   '30K24087',
    pdf:      'assets/documents/ArvindYadavJava.pdf',
    badge:    'assets/images/parabit-badge.png',
    color:    '#1a6faf',
  },
  {
    id: 5,
    title:    'Professional Programming in C & C++',
    issuer:   'Parabit Technology Pvt. Ltd.',
    date:     'Mar 2024 — Jul 2024',
    credId:   '30K24041',
    pdf:      'assets/documents/ArvindYadavCCPP.pdf',
    badge:    'assets/images/parabit-badge.png',
    color:    '#1a6faf',
  },
];

// ─── Education ────────────────────────────────────────────────────────────────
export const EDUCATION_DATA = [
  {
    id: 1,
    institution: 'Lakshmi Narain College of Technology (LNCT)',
    affiliation: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)',
    location:    'Bhopal, MP',
    degree:      'B.Tech in Computer Science & Engineering',
    score:       'CGPA: 7.94 / 10',
    period:      'Sep 2023 — Present',
  },
  {
    id: 2,
    institution: 'Kendriya Vidyalaya, Harda',
    affiliation: 'CBSE',
    location:    'Harda, MP',
    degree:      'Class XII (Science)',
    score:       '84.8%',
    period:      '2022 — 2023',
  },
  {
    id: 3,
    institution: 'Kendriya Vidyalaya, Harda',
    affiliation: 'CBSE',
    location:    'Harda, MP',
    degree:      'Class X',
    score:       '88%',
    period:      '2020 — 2021',
  },
];

export const WAVE_PATHS = [
  { d: 'M100,50 C50,150 150,250 100,350 C50,450 150,550 100,700',     color: 'lime'      },
  { d: 'M180,100 C120,200 200,300 150,400 C100,500 200,600 150,750',   color: 'limegreen' },
  { d: 'M400,50 C380,200 420,300 390,450 C360,600 420,650 400,750',    color: 'cyan'      },
  { d: 'M600,200 C650,300 550,400 600,500 C650,600 550,700 600,780',   color: 'red'       },
  { d: 'M700,80 C750,150 680,250 740,350 C780,450 700,550 760,650',    color: 'yellow'    },
  { d: 'M650,400 C700,480 600,550 700,640 C750,720 620,780 700,820',   color: 'gold'      },
];
