import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Menu,
  X,
  Palette,
  Download,
  ExternalLink,
  Code2,
  FileText,
  Mail,
  Copy,
  Check,
  Sparkles,
  Layers,
  Cpu,
  Smartphone,
  Layout,
  Gamepad2,
  Terminal,
  Award,
  GraduationCap,
  Briefcase,
  Send,
  Search,
  ChevronRight,
  Github,
  Linkedin,
  MapPin,
  Calendar,
  Eye,
  ShieldCheck,
  Zap,
  Compass,
  PenTool,
  Wrench,
  FlaskConical,
  QrCode
} from 'lucide-react';

// =============================================================================
// THEME PALETTES & DESIGN TOKENS
// =============================================================================
const THEMES = {
  violet: {
    id: 'violet',
    name: 'Violet / Purple',
    primary: '#8b5cf6',
    secondary: '#c084fc',
    accent: '#38bdf8',
    glow: 'rgba(139, 92, 246, 0.35)',
    wave1: '#4c1d95',
    wave2: '#7c3aed',
    wave3: '#0ea5e9',
    swatch: 'linear-gradient(135deg, #8b5cf6, #c084fc, #38bdf8)',
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean / Mint',
    primary: '#14b8a6',
    secondary: '#2dd4bf',
    accent: '#3b82f6',
    glow: 'rgba(20, 184, 166, 0.35)',
    wave1: '#0f766e',
    wave2: '#0284c7',
    wave3: '#2dd4bf',
    swatch: 'linear-gradient(135deg, #14b8a6, #2dd4bf, #3b82f6)',
  },
  cherry: {
    id: 'cherry',
    name: 'Cherry / Red',
    primary: '#f43f5e',
    secondary: '#fb7185',
    accent: '#f97316',
    glow: 'rgba(244, 63, 94, 0.35)',
    wave1: '#881337',
    wave2: '#e11d48',
    wave3: '#f97316',
    swatch: 'linear-gradient(135deg, #f43f5e, #fb7185, #f97316)',
  },
  golden: {
    id: 'golden',
    name: 'Golden / Warm',
    primary: '#f59e0b',
    secondary: '#fbbf24',
    accent: '#fb7185',
    glow: 'rgba(245, 158, 11, 0.35)',
    wave1: '#78350f',
    wave2: '#d97706',
    wave3: '#f43f5e',
    swatch: 'linear-gradient(135deg, #f59e0b, #fbbf24, #fb7185)',
  },
};

// =============================================================================
// PORTFOLIO DATA (Authentic details for Tehrim Maqbool)
// =============================================================================
const PROJECTS = [
  {
    id: 'hidden-pantry',
    title: 'Hidden Pantry',
    category: 'Mobile & AI',
    year: '2025–2026',
    featured: true,
    badge: 'Final Year Project',
    tagline: 'Real-time on-device ingredient detection & smart pantry tracking.',
    heroGradient: 'from-violet-600/40 via-fuchsia-600/30 to-sky-500/40',
    icon: Smartphone,
    intro:
      'A cross-platform Flutter application powered by TensorFlow Lite, Firebase, Python, and SQLite that detects grocery items via live camera streams, tracks expiry dates, and suggests recipes to reduce household food waste.',
    overview:
      'Hidden Pantry bridges the gap between computer vision and everyday kitchen management. By executing a lightweight TFLite model directly on-device, users experience instant ingredient recognition with zero cloud latency and full offline pantry access backed by SQLite.',
    problem:
      'Millions of tons of edible food are wasted annually because households lose track of what is in their pantry, forget expiration dates, and struggle to plan meals around available ingredients.',
    objectives: [
      'Deliver sub-150ms on-device ingredient detection using a quantized TensorFlow Lite model.',
      'Provide offline-first pantry inventory tracking synchronized with Firebase Cloud Firestore.',
      'Generate smart recipe recommendations based on soon-to-expire ingredients.',
      'Design a fluid, dark-mode-friendly mobile UI optimized for one-handed kitchen use.',
    ],
    role: 'Lead Developer & UI/UX Designer — Architected the Flutter state layer, trained and quantized the Python/TFLite detection pipeline, designed the Figma prototype, and engineered the offline SQLite sync engine.',
    stack: ['Flutter', 'Dart', 'TensorFlow Lite', 'Python', 'Firebase', 'SQLite', 'Figma'],
    features: [
      { title: 'Live Camera Stream Detection', desc: 'Real-time bounding-box overlays identify fruits, vegetables, and pantry staples directly on device.' },
      { title: 'Smart Expiry Alerts', desc: 'Color-coded freshness indicators and local push notifications before items expire.' },
      { title: 'Offline-First Sync', desc: 'Local SQLite caching ensures instant reads/writes with background Firebase synchronization.' },
      { title: 'Recipe Matching Engine', desc: 'Matches current inventory against curated recipes sorted by ingredient coverage.' },
    ],
    gallery: [
      { label: 'Live Scanner HUD', desc: 'Camera stream with real-time TFLite confidence badges', accent: 'from-violet-500/30 to-cyan-500/30' },
      { label: 'Pantry Inventory', desc: 'Categorized grid with expiry countdown rings', accent: 'from-fuchsia-500/30 to-purple-500/30' },
      { label: 'Recipe Discovery', desc: 'Smart ingredient-overlap matching cards', accent: 'from-sky-500/30 to-emerald-500/30' },
    ],
    process: [
      { stage: 'Research', title: 'User Interviews & Dataset Curation', duration: '4 Weeks', details: 'Surveyed 35+ students and households about food waste habits. Curated and augmented 12,000+ labeled kitchen ingredient images for balanced lighting conditions.' },
      { stage: 'Design', title: 'Wireframes & High-Contrast Mobile UI', duration: '3 Weeks', details: 'Crafted interactive Figma prototypes focusing on minimal taps during grocery unpacking, accessible typography, and crisp dark-mode contrast.' },
      { stage: 'Development', title: 'Flutter + TFLite + Firebase Integration', duration: '10 Weeks', details: 'Built the camera frame isolate pipeline in Dart to keep 60fps UI performance while running TFLite inference. Integrated SQLite caching with Firestore sync.' },
      { stage: 'Testing', title: 'On-Device Benchmarking & UAT', duration: '3 Weeks', details: 'Validated inference speed across mid-range Android devices (avg 112ms), refined false-positive thresholds, and conducted usability tests with 12 participants.' },
    ],
    challenges: [
      { challenge: 'UI jank during continuous camera frame inference.', solution: 'Offloaded image preprocessing and TFLite interpreter calls into a dedicated Dart Isolate.' },
      { challenge: 'Inconsistent detection under dim pantry lighting.', solution: 'Applied histogram equalization and synthetic low-light augmentation during Python model training.' },
    ],
    lessons: [
      'Quantizing models to INT8 drastically reduced APK size while preserving 92%+ detection accuracy.',
      'Designing offline-first from day one saves immense refactoring effort compared to bolting it on later.',
    ],
    resources: {
      live: 'https://github.com/tehrimm',
      source: 'https://github.com/tehrimm',
      viewSrs: '#srs-view',
      downloadSrs: '#srs-download',
    },
  },
  {
    id: 'hotel-management',
    title: 'Hotel Management System',
    category: 'Full-Stack',
    year: '2024',
    featured: true,
    badge: 'Desktop Architecture',
    tagline: 'MVC-architected Java Swing & MySQL reservation platform.',
    heroGradient: 'from-teal-500/40 via-cyan-600/30 to-blue-600/40',
    icon: Layers,
    intro:
      'A robust, database-driven desktop application built with Java, Java Swing, MySQL, and JDBC following the strict Model-View-Controller (MVC) pattern to streamline hotel reservations, room allocation, billing, and guest records.',
    overview:
      'Designed for front-desk efficiency, this system eliminates spreadsheet bottlenecks by centralizing booking lifecycles, automated invoice generation, and real-time room occupancy states inside a clean, responsive desktop interface.',
    problem:
      'Small and mid-sized boutique hotels frequently struggle with double-bookings, manual billing errors, and slow guest check-in/check-out procedures.',
    objectives: [
      'Enforce strict MVC separation for maintainability and testability.',
      'Guarantee ACID-compliant room booking transactions using MySQL and JDBC.',
      'Automate itemized billing with taxes, add-on services, and receipt export.',
      'Deliver an intuitive Swing dashboard with fast keyboard-driven workflows.',
    ],
    role: 'Full-Stack Java Developer — Designed the normalized relational database schema, implemented JDBC DAOs, built MVC controllers, and styled the Java Swing UI components.',
    stack: ['Java', 'MySQL', 'Java Swing', 'JDBC', 'MVC Pattern', 'SQL'],
    features: [
      { title: 'Real-Time Room Matrix', desc: 'Visual floor-by-floor status indicators for Available, Occupied, Reserved, and Maintenance.' },
      { title: 'Automated Billing Engine', desc: 'Computes nightly rates, seasonal discounts, room service charges, and printable invoices.' },
      { title: 'Role-Based Access Control', desc: 'Separate workflows and permissions for Administrators and Front-Desk Receptionists.' },
      { title: 'Search & Audit Logs', desc: 'Instant filtering by guest name, CNIC/passport, booking date, or room category.' },
    ],
    gallery: [
      { label: 'Admin Dashboard', desc: 'Occupancy KPIs and live reservation feed', accent: 'from-teal-500/30 to-blue-500/30' },
      { label: 'Booking Wizard', desc: 'Conflict-checked room assignment flow', accent: 'from-cyan-500/30 to-indigo-500/30' },
      { label: 'Invoice Generator', desc: 'Automated tax and service breakdown sheet', accent: 'from-emerald-500/30 to-teal-500/30' },
    ],
    process: [
      { stage: 'Research', title: 'Domain Modeling & ERD Design', duration: '2 Weeks', details: 'Mapped front-desk workflows and designed a 3NF MySQL schema preventing redundant guest or billing records.' },
      { stage: 'Design', title: 'MVC Architecture & Swing Wireframes', duration: '2 Weeks', details: 'Structured packages cleanly into Model, View, Controller, and DAO layers with consistent dark/slate Swing styling.' },
      { stage: 'Development', title: 'JDBC Persistence & Core Modules', duration: '5 Weeks', details: 'Implemented prepared statements to prevent SQL injection, transactional booking commits, and live JTable filtering.' },
      { stage: 'Testing', title: 'Edge-Case & Concurrency Testing', duration: '1 Week', details: 'Tested overlapping date ranges, invalid inputs, and database rollback scenarios to ensure data integrity.' },
    ],
    challenges: [
      { challenge: 'Preventing double-booking for overlapping date ranges.', solution: 'Implemented parameterized SQL interval-overlap checks wrapped inside MySQL transactions.' },
      { challenge: 'Default Java Swing visuals feeling dated.', solution: 'Created custom rounded borders, hover states, and clean typography hierarchy.' },
    ],
    lessons: [
      'Clean MVC boundaries make debugging UI glitches completely independent of database logic.',
      'Prepared statements and transaction rollbacks are non-negotiable for financial records.',
    ],
    resources: {
      source: 'https://github.com/tehrimm',
      viewSrs: '#srs-view',
    },
  },
  {
    id: 'brick-breaker-engine',
    title: '2D Brick Breaker Engine',
    category: 'Game Dev',
    year: '2024',
    featured: true,
    badge: 'C++ OOP Engine',
    tagline: 'Custom 2D game engine with polymorphism & collision physics.',
    heroGradient: 'from-rose-600/40 via-orange-500/30 to-amber-500/40',
    icon: Gamepad2,
    intro:
      'A modular 2D arcade game engine crafted from scratch in C++, demonstrating deep mastery of Object-Oriented Programming, runtime polymorphism, custom AABB/circle collision physics, and dynamic level parsing.',
    overview:
      'Rather than relying on a heavyweight third-party engine, this project builds the game loop, entity lifecycle, particle bursts, and collision resolver directly in C++ for predictable frame timing and clean architectural extensibility.',
    problem:
      'Game entities often become tightly coupled in beginner projects, making it difficult to introduce new brick behaviors, power-ups, or custom levels without rewriting the core loop.',
    objectives: [
      'Implement a polymorphic entity hierarchy for bricks, paddles, projectiles, and power-ups.',
      'Achieve deterministic delta-time physics with accurate bounce angles.',
      'Support external level definition files for rapid stage creation.',
      'Include audio/visual feedback with particle effects and screen shake.',
    ],
    role: 'Systems & Gameplay Programmer — Engineered the fixed-timestep game loop, collision math, polymorphic class hierarchy, and level loader.',
    stack: ['C++', 'OOP', 'Polymorphism', 'Collision Physics', 'Data Structures'],
    features: [
      { title: 'Polymorphic Brick System', desc: 'Standard, Reinforced, Explosive, and Unbreakable bricks share a unified virtual interface.' },
      { title: 'Angle-Based Paddle Physics', desc: 'Ball rebound angle dynamically responds to the exact impact offset along the paddle.' },
      { title: 'Modular Level Designer', desc: 'Grid-based level matrices allow instant loading of progressively challenging stages.' },
      { title: 'Power-Up Drops', desc: 'Multi-ball, paddle widen, and slow-motion pickups with timed expiration states.' },
    ],
    gallery: [
      { label: 'Core Arena', desc: 'High-contrast neon bricks with dynamic ball trails', accent: 'from-rose-500/30 to-amber-500/30' },
      { label: 'Collision Visualizer', desc: 'AABB vs circle vector reflection debug overlay', accent: 'from-orange-500/30 to-red-500/30' },
      { label: 'Level Matrix', desc: 'Modular stage blueprint system in C++', accent: 'from-amber-500/30 to-yellow-500/30' },
    ],
    process: [
      { stage: 'Research', title: 'Engine Loop & Physics Math', duration: '1 Week', details: 'Studied fixed-timestep accumulators and circle-to-rectangle closest-point collision math.' },
      { stage: 'Design', title: 'UML Class Hierarchy', duration: '1 Week', details: 'Mapped abstract base classes (GameObject, Brick, PowerUp) to maximize reuse and eliminate duplicate collision code.' },
      { stage: 'Development', title: 'Core Engine & Level Progression', duration: '4 Weeks', details: 'Implemented memory-safe entity management, score multipliers, combo streaks, and particle bursts.' },
      { stage: 'Testing', title: 'Corner-Tunneling & Edge Cases', duration: '1 Week', details: 'Eliminated high-speed ball tunneling through thin bricks by clamping delta-time and sub-stepping collisions.' },
    ],
    challenges: [
      { challenge: 'Ball occasionally getting trapped in horizontal bounce loops.', solution: 'Added a minimum vertical velocity threshold and subtle angular jitter on near-flat reflections.' },
      { challenge: 'Managing dynamic power-up lifetimes safely.', solution: 'Used smart pointers and deferred removal queues after each physics tick.' },
    ],
    lessons: [
      'Polymorphism turns adding a new game mechanic from a rewrite into a 30-line subclass.',
      'Good game feel comes from subtle details: hit-stop, crisp angles, and responsive audio cues.',
    ],
    resources: {
      source: 'https://github.com/tehrimm',
    },
  },
  {
    id: 'mlsa-ahdus-ux',
    title: 'MLSA x Ahdus UI/UX Case Study',
    category: 'UI/UX',
    year: '2025',
    featured: true,
    badge: 'Design Sprint',
    tagline: 'High-contrast dark interface & rapid design system in Figma.',
    heroGradient: 'from-indigo-600/40 via-purple-600/30 to-pink-500/40',
    icon: Layout,
    intro:
      'A high-velocity UI/UX competition design sprint crafted in Figma for the MLSA x Ahdus Technology Competition, centered on dark-mode ergonomics, modular design tokens, and interactive micro-prototyping.',
    overview:
      'Under tight competition deadlines, I translated complex product requirements into a cohesive design system complete with auto-layout components, color accessibility checks, and a clickable high-fidelity prototype.',
    problem:
      'Enterprise developer platforms often overwhelm users with cluttered tables, inconsistent visual hierarchy, and poor contrast in dark environments.',
    objectives: [
      'Establish a scalable Figma design token library (typography, spacing, elevation, colors).',
      'Design a clean, distraction-free dark interface passing WCAG AA contrast ratios.',
      'Build an interactive end-to-end prototype ready for judge walkthroughs.',
    ],
    role: 'UI/UX Software Designer — Conducted rapid heuristic analysis, built the Figma component library, and delivered the interactive pitch prototype.',
    stack: ['Figma', 'Design Systems', 'Prototyping', 'Wireframing', 'WCAG Contrast'],
    features: [
      { title: 'Tokenized Component Kit', desc: 'Reusable buttons, inputs, cards, and navigation states with interactive variants.' },
      { title: 'Dark-First Hierarchy', desc: 'Layered obsidian surfaces with subtle glass borders instead of harsh drop shadows.' },
      { title: 'Smart Animate Flows', desc: 'Smooth spring transitions demonstrating real-world user journeys during presentation.' },
    ],
    gallery: [
      { label: 'Design System Tokens', desc: 'Modular typography, color ramps, and component states', accent: 'from-indigo-500/30 to-violet-500/30' },
      { label: 'Primary Workspace', desc: 'Decluttered command-driven dark interface', accent: 'from-purple-500/30 to-pink-500/30' },
    ],
    process: [
      { stage: 'Research', title: 'Rapid Heuristic Audit', duration: '1 Day', details: 'Identified primary friction points in existing developer dashboards and defined 3 core user flows.' },
      { stage: 'Design', title: 'Design System & Hi-Fi Screens', duration: '2 Days', details: 'Created 40+ responsive Figma variants with strict 8pt spacing rhythm.' },
      { stage: 'Development', title: 'Interactive Prototyping', duration: '1 Day', details: 'Connected micro-interactions, modals, and state transitions using Smart Animate.' },
      { stage: 'Testing', title: 'Accessibility & Judge Walkthrough', duration: '1 Day', details: 'Audited contrast ratios and polished visual storytelling for the final pitch.' },
    ],
    challenges: [
      { challenge: 'Balancing experimental aesthetics with immediate usability.', solution: 'Reserved vibrant gradients strictly for primary actions and active states while keeping content neutral.' },
    ],
    lessons: [
      'A disciplined 8pt grid and tokenized colors speed up iteration dramatically under sprint deadlines.',
    ],
    resources: {
      live: 'https://www.linkedin.com/in/tehrim-maqbool-8800392b1',
    },
  },
  {
    id: 'pulseflow-dashboard',
    title: 'PulseFlow Dashboard',
    category: 'UI/UX',
    year: '2025',
    featured: false,
    badge: 'SaaS Prototype',
    tagline: 'Interactive glassmorphic SaaS analytics workspace.',
    heroGradient: 'from-cyan-500/40 via-blue-600/30 to-indigo-600/40',
    icon: Zap,
    intro:
      'A modern, responsive SaaS analytics dashboard combining subtle glassmorphism, live filterable metrics, and clean typographic data storytelling for engineering teams.',
    overview:
      'PulseFlow explores how motion, visual restraint, and modular bento grids can turn dense operational metrics into an inviting daily workspace.',
    problem:
      'Analytics dashboards frequently bury actionable insights beneath redundant charts and visual noise.',
    objectives: [
      'Prioritize scannable KPI cards with clear directional trend indicators.',
      'Ensure fluid responsiveness from ultrawide monitors down to mobile viewports.',
      'Integrate purposeful micro-interactions that clarify state changes.',
    ],
    role: 'Product Designer & Frontend Developer — Conceptualized layout architecture, motion language, and responsive UI.',
    stack: ['React', 'Tailwind CSS', 'Figma', 'JavaScript', 'UI/UX'],
    features: [
      { title: 'Bento Metric Grid', desc: 'Adaptive cards balancing high-level KPIs with compact trend sparklines.' },
      { title: 'Theme-Aware Glass Surfaces', desc: 'Translucent panels that automatically harmonize with the active accent palette.' },
      { title: 'Keyboard-Friendly Controls', desc: 'Instant view switching and clean focus states across all interactive elements.' },
    ],
    gallery: [
      { label: 'Executive Overview', desc: 'High-contrast KPI bento layout', accent: 'from-cyan-500/30 to-blue-500/30' },
      { label: 'Mobile Adaptation', desc: 'Stacked touch-friendly metric cards', accent: 'from-blue-500/30 to-indigo-500/30' },
    ],
    process: [
      { stage: 'Research', title: 'Information Architecture', duration: '1 Week', details: 'Ranked dashboard signals by decision frequency to eliminate clutter.' },
      { stage: 'Design', title: 'Visual Direction & Grid', duration: '1 Week', details: 'Crafted obsidian glass surfaces and crisp tabular numeral typography.' },
      { stage: 'Development', title: 'Responsive React Build', duration: '2 Weeks', details: 'Engineered fluid grid breakpoints and smooth CSS transition tokens.' },
      { stage: 'Testing', title: 'Cross-Device Polish', duration: '3 Days', details: 'Verified touch target sizing and contrast across mobile and desktop.' },
    ],
    challenges: [
      { challenge: 'Keeping glassmorphism crisp without hurting text readability.', solution: 'Paired subtle backdrop blur with high-opacity dark tint layers and razor-thin hairline borders.' },
    ],
    lessons: [
      'Whitespace and typographic contrast communicate hierarchy better than extra borders.',
    ],
    resources: {
      live: 'https://github.com/tehrimm',
      source: 'https://github.com/tehrimm',
    },
  },
  {
    id: 'ecolens-air-monitor',
    title: 'EcoLens Air Monitor',
    category: 'Mobile & AI',
    year: '2025',
    featured: false,
    badge: 'Concept Explorer',
    tagline: 'Visual urban air-quality awareness & environmental monitor.',
    heroGradient: 'from-emerald-500/40 via-teal-500/30 to-sky-500/40',
    icon: Compass,
    intro:
      'A mobile-first concept explorer visualizing hyper-local air quality indices (AQI), particulate matter trends, and actionable health recommendations for urban residents.',
    overview:
      'EcoLens transforms raw environmental sensor readings into calm, glanceable visuals that help commuters and families plan outdoor activities safely.',
    problem:
      'Most air-quality apps present raw numbers without clear contextual guidance or intuitive visual urgency.',
    objectives: [
      'Translate AQI levels into immediate color-coded visual feedback.',
      'Offer simple, contextual health tips based on current particulate density.',
      'Design a lightweight interface tailored for quick morning checks.',
    ],
    role: 'UI/UX Designer & Prototyper — Created concept strategy, data visualization language, and interactive mobile screens.',
    stack: ['Flutter', 'Figma', 'UI/UX', 'Python', 'Data Viz'],
    features: [
      { title: 'Glanceable AQI Ring', desc: 'Animated radial gauge adapting its glow dynamically to air-quality severity.' },
      { title: 'Commute Safety Forecast', desc: 'Hourly breakdown highlighting the cleanest windows for outdoor exercise.' },
      { title: 'Clean Sensor Cards', desc: 'Minimalist PM2.5, PM10, and humidity readouts with trend indicators.' },
    ],
    gallery: [
      { label: 'AQI Radial Gauge', desc: 'Dynamic color-coded environmental status', accent: 'from-emerald-500/30 to-teal-500/30' },
      { label: 'Hourly Outlook', desc: 'Clean forecast bars for outdoor planning', accent: 'from-teal-500/30 to-sky-500/30' },
    ],
    process: [
      { stage: 'Research', title: 'Urban AQI Usability Study', duration: '1 Week', details: 'Analyzed how residents interpret PM2.5 readings and what prompts protective action.' },
      { stage: 'Design', title: 'Calm Data Visualization', duration: '2 Weeks', details: 'Built colorblind-safe status ramps and airy mobile card layouts.' },
      { stage: 'Development', title: 'Interactive Mockups', duration: '1 Week', details: 'Simulated live AQI fluctuations to validate visual hierarchy across states.' },
      { stage: 'Testing', title: 'Glanceability Review', duration: '3 Days', details: 'Confirmed users could understand safety status within 2 seconds of opening the screen.' },
    ],
    challenges: [
      { challenge: 'Communicating hazardous air quality without causing alarmist clutter.', solution: 'Focused on clear, calm action steps paired with subtle accent shifts.' },
    ],
    lessons: [
      'Great environmental apps prioritize human clarity over scientific jargon.',
    ],
    resources: {
      source: 'https://github.com/tehrimm',
    },
  },
];

const EXPERIENCE = [
  {
    type: 'experience',
    role: 'UI/UX Software Engineer Intern',
    org: 'Tangent Technologies',
    location: 'Islamabad, Pakistan',
    date: 'Jul 2025 – Sep 2025',
    desc: 'Collaborated with cross-functional engineering teams to design modern interfaces, translate Figma prototypes into responsive components, and refine user journeys for production software.',
    tags: ['UI/UX', 'Figma', 'Frontend', 'Design Systems'],
  },
  {
    type: 'experience',
    role: 'UI/UX Software Designer',
    org: 'MLSA x Ahdus Technology Competition',
    location: 'Pakistan',
    date: 'Feb 2025',
    desc: 'Participated in an intensive software design sprint crafting high-contrast dark interfaces, modular design systems, and interactive Figma prototypes under tight deadlines.',
    tags: ['Design Sprint', 'Figma', 'Prototyping'],
  },
  {
    type: 'experience',
    role: 'Software Engineering Intern',
    org: 'CognoRise Info Tech',
    location: 'Remote',
    date: 'Jul 2024 – Aug 2024',
    desc: 'Developed software modules focusing on clean code architecture, object-oriented principles, and algorithmic problem solving across structured engineering sprints.',
    tags: ['Software Dev', 'OOP', 'Problem Solving'],
  },
];

const EDUCATION = [
  {
    role: 'BS Software Engineering',
    org: 'Air University',
    location: 'Islamabad, Pakistan',
    date: '2022 – 2026',
    desc: 'Specializing in Software Engineering, Human-Computer Interaction, Database Systems, and Mobile AI. Currently building Hidden Pantry (Flutter + TensorFlow Lite) as the Final Year Project.',
    tags: ['Software Engineering', 'HCI', 'AI/ML', 'FYP'],
  },
  {
    role: 'ICS (Computer Science)',
    org: 'F.G Post Graduate College',
    location: 'Pakistan',
    date: '2020 – 2022',
    desc: 'Completed Higher Secondary School Certificate in Computer Science with distinction, securing Highest Achiever honors in Computer Science.',
    tags: ['Computer Science', 'Mathematics', 'Distinction'],
  },
];

const ACHIEVEMENTS = [
  {
    title: '2nd Position Nationwide',
    org: 'All Pakistan National Software Engineering Competition',
    year: '2022',
    desc: 'Secured runner-up nationwide among top university and college software engineering teams.',
  },
  {
    title: 'Highest Achiever in Computer Science',
    org: 'Federal Board (FBISE)',
    year: '2022',
    desc: 'Awarded top distinction across the Federal Board for exceptional academic performance in Computer Science.',
  },
];

const CERTIFICATIONS = [
  { name: 'Google UX Design Professional Certificate', issuer: 'Google / Coursera', year: '2024' },
  { name: 'Google Project Management Certificate', issuer: 'Google / Coursera', year: '2024' },
];

const SKILLS = {
  Languages: ['Dart', 'Python', 'Java', 'C++', 'JavaScript', 'SQL'],
  'Frameworks & Tools': ['Flutter', 'React', 'Firebase', 'TensorFlow Lite', 'SQLite', 'MySQL', 'JDBC', 'Java Swing', 'Git'],
  'Design & Methodologies': ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping', 'Design Systems', 'MVC Pattern', 'OOP', 'Agile / Scrum'],
};

const TECH_MARQUEE = [
  'Flutter', 'Firebase', 'React', 'Python', 'Java', 'C++',
  'TensorFlow Lite', 'SQLite', 'Figma', 'JavaScript', 'Dart', 'Git',
];

// =============================================================================
// 1. GRADIENT WAVE BACKGROUND (Animated Mesh/Wave Canvas)
// =============================================================================
const GradientWaveBackground = ({ theme }) => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#07070b]">
      {/* Animated gradient orbs / wave layers */}
      <div
        className="absolute -top-[25%] -left-[15%] w-[65vw] h-[65vw] rounded-full blur-[120px] opacity-30 transition-all duration-1000 animate-wave-slow"
        style={{ background: `radial-gradient(circle, ${theme.wave1} 0%, transparent 70%)` }}
      />
      <div
        className="absolute top-[15%] -right-[20%] w-[60vw] h-[60vw] rounded-full blur-[130px] opacity-25 transition-all duration-1000 animate-wave-reverse"
        style={{ background: `radial-gradient(circle, ${theme.wave2} 0%, transparent 70%)` }}
      />
      <div
        className="absolute -bottom-[30%] left-[20%] w-[70vw] h-[55vw] rounded-full blur-[140px] opacity-20 transition-all duration-1000 animate-wave-slow"
        style={{ background: `radial-gradient(circle, ${theme.wave3} 0%, transparent 70%)` }}
      />
      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* Soft vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07070b]/40 via-transparent to-[#07070b]/90" />
    </div>
  );
};

// =============================================================================
// 2. INVERTED CURSOR EFFECT (mix-blend-mode: difference)
// =============================================================================
const InvertedCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    const touchDevice =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    setIsTouch(touchDevice);
    if (touchDevice) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target;
      const isInteractive =
        target.closest('a, button, input, textarea, [data-cursor="expand"]');
      setHovering(Boolean(isInteractive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (isTouch) return null;

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-white mix-blend-difference transition-transform duration-150 ease-out will-change-transform hidden md:block"
      style={{
        width: hovering ? 64 : 26,
        height: hovering ? 64 : 26,
        opacity: visible ? 1 : 0,
        transform: `translate(${pos.x - (hovering ? 32 : 13)}px, ${pos.y - (hovering ? 32 : 13)}px)`,
      }}
    />
  );
};

// =============================================================================
// 3. LANYARD PHOTO BADGE (Hanging ID Card with Pendulum & Tilt Parallax)
// =============================================================================
const LanyardBadge = ({ theme }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 16, ry: x * 18 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div className="relative flex flex-col items-center select-none pt-0">
      {/* Anchor ring */}
      <div className="w-3 h-3 rounded-full bg-zinc-400 shadow-inner z-20 -mb-1" />

      {/* Swinging Lanyard Assembly */}
      <div className="origin-top animate-lanyard-swing flex flex-col items-center">
        {/* Woven Lanyard Strap */}
        <div
          className="w-7 h-24 sm:h-28 relative overflow-hidden shadow-lg"
          style={{
            background: `linear-gradient(180deg, ${theme.primary} 0%, ${theme.secondary} 60%, #18181b 100%)`,
          }}
        >
          <div className="absolute inset-0 opacity-25 flex flex-col items-center justify-around py-2 text-[7px] font-mono tracking-[0.25em] text-white uppercase [writing-mode:vertical-rl]">
            <span>TEHRIM</span>
            <span>DEV·UX</span>
          </div>
          <div className="absolute inset-y-0 left-1 w-[1px] bg-white/30" />
          <div className="absolute inset-y-0 right-1 w-[1px] bg-white/30" />
        </div>

        {/* Metallic Clip */}
        <div className="w-9 h-7 -mt-1 rounded-md bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-600 shadow-md flex items-center justify-center z-10 border border-zinc-300/40">
          <div className="w-4 h-1.5 rounded-full bg-zinc-900/80" />
        </div>

        {/* Interactive 3D ID Card */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-cursor="expand"
          className="w-[260px] sm:w-[285px] -mt-1 rounded-2xl p-[1px] transition-transform duration-200 ease-out cursor-pointer"
          style={{
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            background: `linear-gradient(145deg, rgba(255,255,255,0.28), rgba(255,255,255,0.04) 55%, ${theme.primary}90)`,
            boxShadow: `0 30px 60px -15px rgba(0,0,0,0.85), 0 0 40px -10px ${theme.glow}`,
          }}
        >
          <div className="rounded-2xl bg-[#0e0e14]/95 backdrop-blur-xl p-5 flex flex-col relative overflow-hidden">
            {/* Slot hole */}
            <div className="w-12 h-2 rounded-full bg-[#07070b] border border-white/10 mx-auto mb-4" />

            {/* Top Brand Row */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: theme.secondary }}
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  Access Pass
                </span>
              </div>
              <span className="font-mono text-[10px] text-zinc-500">ID · 2201-AU</span>
            </div>

            {/* Stylized Avatar / Monogram */}
            <div
              className="relative h-40 rounded-xl mb-4 flex items-center justify-center overflow-hidden border border-white/10"
              style={{
                background: `radial-gradient(circle at 30% 25%, ${theme.primary}55, transparent 60%), radial-gradient(circle at 80% 80%, ${theme.accent}40, transparent 55%), #14141d`,
              }}
            >
              <div className="w-24 h-24 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center shadow-2xl">
                <span className="font-display text-4xl font-bold tracking-tight text-white">
                  TM<span style={{ color: theme.secondary }}>.</span>
                </span>
              </div>
              {/* Holographic sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />
            </div>

            {/* Name & Role */}
            <div className="space-y-1 mb-4">
              <h3 className="font-display text-xl font-bold text-white leading-tight">
                Tehrim Maqbool
              </h3>
              <p
                className="text-xs font-medium tracking-wide"
                style={{ color: theme.secondary }}
              >
                Software Engineer & UI/UX
              </p>
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 pt-1">
                <MapPin className="w-3 h-3" />
                <span>Air University · Islamabad, PK</span>
              </div>
            </div>

            {/* Divider + QR footer */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                  Batch 2022–2026
                </p>
                <p className="font-mono text-[10px] text-zinc-300">BS Software Eng.</p>
              </div>
              <div className="p-1.5 rounded-lg bg-white text-black shadow-sm">
                <QrCode className="w-7 h-7" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// 4. FLEX CAROUSEL (Infinite Marquee with Liquid-Glass Fading Edges)
// =============================================================================
const FlexCarousel = ({ projects, onSelectProject, theme }) => {
  const duplicated = [...projects, ...projects];

  return (
    <div className="relative w-full overflow-hidden py-6 group">
      {/* Liquid-glass fading edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 z-10 bg-gradient-to-r from-[#07070b] via-[#07070b]/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 z-10 bg-gradient-to-l from-[#07070b] via-[#07070b]/80 to-transparent" />

      <div className="flex gap-6 w-max animate-marquee-slow group-hover:[animation-play-state:paused]">
        {duplicated.map((project, idx) => {
          const Icon = project.icon;
          return (
            <button
              key={`${project.id}-${idx}`}
              onClick={() => onSelectProject(project.id)}
              data-cursor="expand"
              className="w-[300px] sm:w-[360px] text-left rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-4 transition-all duration-300 hover:-translate-y-2 hover:border-white/25 hover:bg-white/[0.06] flex-shrink-0"
            >
              <div
                className={`h-44 rounded-xl mb-4 bg-gradient-to-br ${project.heroGradient} border border-white/10 p-5 flex flex-col justify-between relative overflow-hidden`}
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-black/40 backdrop-blur-md text-white/90 border border-white/10">
                    {project.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <div className="w-12 h-12 rounded-xl bg-black/30 backdrop-blur-md border border-white/15 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-mono text-xs text-white/70">{project.year}</span>
                </div>
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-1 flex items-center justify-between">
                {project.title}
                {project.badge && (
                  <span
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-white/10"
                    style={{ color: theme.secondary, backgroundColor: `${theme.primary}1a` }}
                  >
                    {project.badge}
                  </span>
                )}
              </h3>
              <p className="text-sm text-zinc-400 line-clamp-2">{project.tagline}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// =============================================================================
// 5. LINE SIDEBAR (Cursor-Proximity Highlighting for Project Detail Page)
// =============================================================================
const LineSidebar = ({ sections, activeId, onNavigate, theme }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <nav className="sticky top-28 hidden lg:flex flex-col gap-1 pr-6 w-56 flex-shrink-0">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-3 pl-4">
        Case Study Map
      </p>
      {sections.map((section, idx) => {
        const isActive = activeId === section.id;
        const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
        const lineWidth = isActive ? 32 : dist === 0 ? 28 : dist === 1 ? 18 : 10;

        return (
          <button
            key={section.id}
            onClick={() => onNavigate(section.id)}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="flex items-center gap-3 py-1.5 text-left group transition-all duration-200"
          >
            <span
              className="h-[2px] rounded-full transition-all duration-200"
              style={{
                width: `${lineWidth}px`,
                backgroundColor: isActive
                  ? theme.secondary
                  : dist === 0
                  ? '#ffffff'
                  : 'rgba(255,255,255,0.2)',
              }}
            />
            <span
              className={`text-xs transition-colors duration-200 ${
                isActive
                  ? 'text-white font-semibold'
                  : dist === 0
                  ? 'text-zinc-200'
                  : 'text-zinc-500'
              }`}
            >
              {section.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

// =============================================================================
// 6. STEPPER (Interactive Process Stepper for Project Detail Page)
// =============================================================================
const ProcessStepper = ({ steps, theme }) => {
  const [activeStep, setActiveStep] = useState(0);
  const icons = [Compass, PenTool, Wrench, FlaskConical];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-7 backdrop-blur-md">
      {/* Step Headers */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {steps.map((step, idx) => {
          const isCurrent = activeStep === idx;
          const isDone = idx < activeStep;
          const StepIcon = icons[idx % icons.length];
          return (
            <button
              key={step.stage}
              onClick={() => setActiveStep(idx)}
              data-cursor="expand"
              className={`relative p-3 rounded-xl border text-left transition-all duration-300 ${
                isCurrent
                  ? 'bg-white/[0.08] border-white/30'
                  : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono transition-colors"
                  style={{
                    backgroundColor: isCurrent || isDone ? theme.primary : 'rgba(255,255,255,0.08)',
                    color: '#fff',
                  }}
                >
                  {isDone ? <Check className="w-3.5 h-3.5" /> : <StepIcon className="w-3.5 h-3.5" />}
                </div>
                <span className="font-mono text-[10px] text-zinc-500">0{idx + 1}</span>
              </div>
              <p className={`text-sm font-semibold ${isCurrent ? 'text-white' : 'text-zinc-400'}`}>
                {step.stage}
              </p>
              {isCurrent && (
                <div
                  className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full"
                  style={{ backgroundColor: theme.secondary }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Step Content */}
      <div
        key={activeStep}
        className="rounded-xl border border-white/10 bg-black/30 p-5 sm:p-6 animate-fade-in"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h4 className="font-display text-lg font-bold text-white">
            {steps[activeStep].title}
          </h4>
          <span
            className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10"
            style={{ color: theme.secondary, backgroundColor: `${theme.primary}20` }}
          >
            {steps[activeStep].duration}
          </span>
        </div>
        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
          {steps[activeStep].details}
        </p>

        {/* Next/Prev controls */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
          <button
            disabled={activeStep === 0}
            onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
            className="text-xs font-mono text-zinc-400 hover:text-white disabled:opacity-30 flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Previous Stage
          </button>
          <button
            disabled={activeStep === steps.length - 1}
            onClick={() => setActiveStep((s) => Math.min(steps.length - 1, s + 1))}
            className="text-xs font-mono flex items-center gap-1 disabled:opacity-30"
            style={{ color: theme.secondary }}
          >
            Next Stage <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// 7. RED STRING OF FATE (Signature Permanent Crimson Thread #ff2a4b)
// =============================================================================
const RedStringOfFate = () => {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-85"
      viewBox="0 0 1200 420"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <filter id="redGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Background subtle echo thread */}
      <path
        d="M -20 310 C 200 120, 420 390, 620 200 S 980 60, 1220 260"
        stroke="#ff2a4b"
        strokeOpacity="0.18"
        strokeWidth="6"
      />
      {/* Primary animated flowing crimson string */}
      <path
        d="M -20 310 C 200 120, 420 390, 620 200 S 980 60, 1220 260"
        stroke="#ff2a4b"
        strokeWidth="2.2"
        strokeLinecap="round"
        filter="url(#redGlow)"
        className="animate-thread-flow"
        strokeDasharray="16 10"
      />
      {/* Knot nodes */}
      <circle cx="290" cy="242" r="4" fill="#ff2a4b" filter="url(#redGlow)" />
      <circle cx="620" cy="200" r="5" fill="#ff2a4b" filter="url(#redGlow)" />
      <circle cx="945" cy="138" r="4" fill="#ff2a4b" filter="url(#redGlow)" />
    </svg>
  );
};

// =============================================================================
// 8. FOLD SEND (Interactive React Bits-Style Fold / Send Button CTA)
// =============================================================================
const FoldSend = ({ label = 'Send a Message', onSend }) => {
  const [state, setState] = useState('idle'); // idle | folding | sent

  const handleClick = () => {
    if (state !== 'idle') return;
    setState('folding');
    setTimeout(() => {
      setState('sent');
      if (onSend) onSend();
      setTimeout(() => setState('idle'), 3000);
    }, 550);
  };

  return (
    <button
      onClick={handleClick}
      data-cursor="expand"
      className="relative group w-full sm:w-auto min-w-[230px] h-14 px-7 rounded-xl overflow-hidden border border-[#ff2a4b]/60 bg-[#ff2a4b] text-white font-display font-semibold tracking-wide shadow-[0_0_30px_-5px_rgba(255,42,75,0.55)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
    >
      {/* Top fold flap illusion */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-black/15 origin-top transition-transform duration-500 ${
          state === 'folding' ? 'scale-y-0 opacity-0' : 'scale-y-100'
        }`}
      />
      {/* Inner label */}
      <div className="relative z-10 flex items-center justify-center gap-2.5">
        {state === 'idle' && (
          <>
            <span>{label}</span>
            <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </>
        )}
        {state === 'folding' && (
          <span className="font-mono text-sm animate-pulse">Folding note...</span>
        )}
        {state === 'sent' && (
          <>
            <Check className="w-4 h-4" />
            <span>Dispatched!</span>
          </>
        )}
      </div>
    </button>
  );
};

// =============================================================================
// 9. TECH TEXT (Infinite Scrolling Kinetic Typography Marquee)
// =============================================================================
const TechText = ({ theme }) => {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE, ...TECH_MARQUEE];
  return (
    <div className="w-full overflow-hidden border-y border-white/10 bg-black/30 py-5 select-none">
      <div className="flex items-center gap-10 w-max animate-marquee-fast">
        {items.map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white/80 hover:text-white transition-colors">
              {tech}
            </span>
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: theme.secondary }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// =============================================================================
// RESUME PREVIEW MODAL
// =============================================================================
const ResumeModal = ({ isOpen, onClose, theme }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0e0e15] p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-300"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-6 pb-5 border-b border-white/10">
          <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: theme.secondary }}>
            Curriculum Vitae
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Tehrim Maqbool
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Software Engineer & UI/UX Designer · Air University, Islamabad, Pakistan
          </p>
        </div>

        <div className="space-y-5 text-sm text-zinc-300">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">Education</h3>
            <p className="font-semibold text-white">BS Software Engineering — Air University (2022–2026)</p>
            <p className="text-zinc-400 text-xs mt-0.5">ICS Computer Science — F.G Post Graduate College (2020–2022) · Highest Achiever</p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">Experience</h3>
            <ul className="space-y-2">
              <li><strong className="text-white">UI/UX Software Engineer Intern</strong> · Tangent Technologies (Jul–Sep 2025)</li>
              <li><strong className="text-white">UI/UX Software Designer</strong> · MLSA x Ahdus Competition (Feb 2025)</li>
              <li><strong className="text-white">Software Engineering Intern</strong> · CognoRise Info Tech (Jul–Aug 2024)</li>
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">Core Stack</h3>
            <p className="text-zinc-300">
              Flutter · Dart · Firebase · TensorFlow Lite · Python · Java · C++ · React · SQLite · MySQL · Figma
            </p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">Honors</h3>
            <p className="text-zinc-300">
              2nd Position Nationwide (All Pakistan National Software Engineering Competition 2022) · FBISE Highest Achiever in Computer Science (2022)
            </p>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap gap-3">
          <a
            href="mailto:tehrim.maqbool@example.com?subject=Resume%20Request%20-%20Tehrim%20Maqbool"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-white transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: theme.primary }}
          >
            <Download className="w-4 h-4" /> Request Full PDF
          </a>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-sm text-white"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// REUSABLE PROJECT CARD
// =============================================================================
const ProjectCard = ({ project, onSelect, theme }) => {
  const Icon = project.icon;
  return (
    <button
      onClick={() => onSelect(project.id)}
      data-cursor="expand"
      className="group text-left rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.06] flex flex-col h-full"
    >
      <div
        className={`h-44 rounded-xl mb-4 bg-gradient-to-br ${project.heroGradient} border border-white/10 p-4 flex flex-col justify-between relative overflow-hidden`}
      >
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-black/40 backdrop-blur-md text-white border border-white/10">
            {project.category}
          </span>
          <span className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white transition-transform group-hover:rotate-12">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
        <div className="flex items-end justify-between">
          <div className="w-11 h-11 rounded-xl bg-black/30 backdrop-blur-md border border-white/15 flex items-center justify-center">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <span className="font-mono text-xs text-white/75">{project.year}</span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-2 mb-1.5">
        <h3 className="font-display text-lg font-bold text-white group-hover:text-white">
          {project.title}
        </h3>
        {project.badge && (
          <span
            className="text-[9px] font-mono uppercase px-2 py-0.5 rounded-full border border-white/10 whitespace-nowrap"
            style={{ color: theme.secondary, backgroundColor: `${theme.primary}1a` }}
          >
            {project.badge}
          </span>
        )}
      </div>
      <p className="text-sm text-zinc-400 mb-4 flex-1">{project.tagline}</p>

      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.stack.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
          >
            {tech}
          </span>
        ))}
        {project.stack.length > 3 && (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md text-zinc-500">
            +{project.stack.length - 3}
          </span>
        )}
      </div>
    </button>
  );
};

// =============================================================================
// MAIN APPLICATION
// =============================================================================
export default function App() {
  const [themeKey, setThemeKey] = useState('violet');
  const [route, setRoute] = useState('home'); // home | projects | project | about | experience | contact
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('overview');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactFeedback, setContactFeedback] = useState('');

  const theme = THEMES[themeKey];

  const navigateTo = useCallback((nextRoute, projectId = null) => {
    if (projectId) setActiveProjectId(projectId);
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    setThemeMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0],
    [activeProjectId]
  );

  const activeProjectIndex = PROJECTS.findIndex((p) => p.id === activeProject.id);
  const prevProject = PROJECTS[(activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(activeProjectIndex + 1) % PROJECTS.length];

  const categories = ['All', 'Mobile & AI', 'Full-Stack', 'UI/UX', 'Game Dev'];

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesSearch =
        !searchQuery.trim() ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.stack.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [categoryFilter, searchQuery]);

  const caseStudySections = [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem & Objectives' },
    { id: 'role', label: 'Role & Stack' },
    { id: 'features', label: 'Main Features' },
    { id: 'gallery', label: 'Showcase Gallery' },
    { id: 'process', label: 'Process Stepper' },
    { id: 'challenges', label: 'Challenges' },
    { id: 'lessons', label: 'Lessons Learned' },
    { id: 'resources', label: 'Resources' },
  ];

  // Track active section in Project Detail view
  useEffect(() => {
    if (route !== 'project') return;
    const handleScroll = () => {
      let current = caseStudySections[0].id;
      for (const sec of caseStudySections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) current = sec.id;
        }
      }
      setActiveSectionId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route]);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('tehrim.maqbool@example.com');
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div
      className="min-h-screen text-zinc-100 font-sans selection:text-white relative overflow-x-clip"
      style={{
        '--accent-primary': theme.primary,
        '--accent-secondary': theme.secondary,
        '--accent-glow': theme.glow,
      }}
    >
      {/* Inline Google Fonts & Custom Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap');

        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        @keyframes waveSlow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(4%, 6%) scale(1.08); }
        }
        @keyframes waveReverse {
          0%, 100% { transform: translate(0, 0) scale(1.05); }
          50% { transform: translate(-5%, -4%) scale(0.95); }
        }
        @keyframes lanyardSwing {
          0%, 100% { transform: rotate(-2.2deg); }
          50% { transform: rotate(2.2deg); }
        }
        @keyframes marqueeSlow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeFast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes threadFlow {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -104; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-wave-slow { animation: waveSlow 16s ease-in-out infinite; }
        .animate-wave-reverse { animation: waveReverse 19s ease-in-out infinite; }
        .animate-lanyard-swing { animation: lanyardSwing 5.5s ease-in-out infinite; }
        .animate-marquee-slow { animation: marqueeSlow 38s linear infinite; }
        .animate-marquee-fast { animation: marqueeFast 24s linear infinite; }
        .animate-thread-flow { animation: threadFlow 2.6s linear infinite; }
        .animate-fade-in { animation: fadeIn 0.4s ease-out both; }
      `}</style>

      {/* Global Background & Inverted Cursor */}
      <GradientWaveBackground theme={theme} />
      <InvertedCursor />

      {/* =====================================================================
          STICKY MINIMAL NAVIGATION HEADER
      ===================================================================== */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#07070b]/70 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Monogram Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="font-display text-2xl font-bold tracking-tight text-white flex items-center gap-0.5"
          >
            TM<span style={{ color: theme.secondary }}>.</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.08] rounded-full px-1.5 py-1">
            {navItems.map((item) => {
              const isActive =
                route === item.id || (route === 'project' && item.id === 'projects');
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                  style={isActive ? { backgroundColor: `${theme.primary}38` } : undefined}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Theme Switcher + Resume + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Palette Switcher */}
            <div className="relative">
              <button
                onClick={() => setThemeMenuOpen((v) => !v)}
                aria-label="Customize theme"
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-xs text-zinc-200 transition-colors"
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: theme.swatch }}
                />
                <Palette className="w-3.5 h-3.5 hidden sm:block" />
              </button>
              {themeMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-xl border border-white/15 bg-[#0e0e15]/95 backdrop-blur-xl p-2 shadow-2xl animate-fade-in">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 px-2.5 py-1.5">
                    Accent Palette
                  </p>
                  {Object.values(THEMES).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setThemeKey(t.id);
                        setThemeMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors ${
                        themeKey === t.id
                          ? 'bg-white/10 text-white'
                          : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/20"
                          style={{ background: t.swatch }}
                        />
                        {t.name}
                      </span>
                      {themeKey === t.id && <Check className="w-3.5 h-3.5 text-white" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Resume Button */}
            <button
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium text-white border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] transition-all"
            >
              <FileText className="w-3.5 h-3.5" style={{ color: theme.secondary }} />
              Resume
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#07070b]/95 backdrop-blur-xl px-4 py-4 space-y-1 animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                  route === item.id ? 'bg-white/10 text-white' : 'text-zinc-400'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setResumeOpen(true);
              }}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2"
              style={{ color: theme.secondary }}
            >
              <FileText className="w-4 h-4" /> View Resume
            </button>
          </div>
        )}
      </header>

      {/* =====================================================================
          MAIN CONTENT VIEWS
      ===================================================================== */}
      <main className="relative z-10">
        {/* -------------------------------------------------------------------
            VIEW 1: HOME
        ------------------------------------------------------------------- */}
        {route === 'home' && (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 lg:pt-8 lg:pb-28">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                {/* Left Typography Column */}
                <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md text-xs text-zinc-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Available for Opportunities · Islamabad, PK
                  </div>

                  <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
                    Crafting{' '}
                    <span
                      className="text-transparent bg-clip-text"
                      style={{
                        backgroundImage: `linear-gradient(120deg, ${theme.secondary}, ${theme.primary}, ${theme.accent})`,
                      }}
                    >
                      expressive
                    </span>{' '}
                    software & digital interfaces.
                  </h1>

                  <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                    Hi, I&apos;m <strong className="text-white">Tehrim Maqbool</strong> — a Software Engineering student at Air University blending code architecture, on-device AI, and refined UI/UX design.
                  </p>

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                    <button
                      onClick={() => navigateTo('projects')}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-sm text-white transition-all duration-300 hover:scale-[1.03] shadow-lg"
                      style={{
                        backgroundColor: theme.primary,
                        boxShadow: `0 12px 32px -10px ${theme.glow}`,
                      }}
                    >
                      Explore My Work
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigateTo('contact')}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-sm text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] backdrop-blur-md transition-all"
                    >
                      Get in Touch
                    </button>
                  </div>

                  {/* Quick metrics row */}
                  <div className="grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 pt-6 border-t border-white/10">
                    <div>
                      <p className="font-display text-2xl font-bold text-white">6+</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Projects</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-white">2nd</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Nationwide</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-white">2026</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Air Univ.</p>
                    </div>
                  </div>
                </div>

                {/* Right Lanyard Photo Badge Column */}
                <div className="lg:col-span-5 flex justify-center">
                  <LanyardBadge theme={theme} />
                </div>
              </div>
            </section>

            {/* Featured Projects Flex Carousel */}
            <section className="py-14 border-t border-white/[0.06]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] mb-2" style={{ color: theme.secondary }}>
                    Selected Showcase
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                    Featured Projects
                  </h2>
                </div>
                <p className="text-xs font-mono text-zinc-500">
                  Hover to pause · Click any card for full case study
                </p>
              </div>
              <FlexCarousel
                projects={PROJECTS.filter((p) => p.featured)}
                onSelectProject={(id) => navigateTo('project', id)}
                theme={theme}
              />
            </section>

            {/* Browse All Projects Grid + Filters */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] mb-2" style={{ color: theme.secondary }}>
                    Project Archive
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                    Explore by Discipline
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const active = categoryFilter === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setCategoryFilter(cat)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                          active
                            ? 'text-white border-transparent'
                            : 'text-zinc-400 border-white/10 bg-white/[0.02] hover:text-white'
                        }`}
                        style={active ? { backgroundColor: theme.primary } : undefined}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    theme={theme}
                    onSelect={(id) => navigateTo('project', id)}
                  />
                ))}
              </div>
            </section>

            {/* About Snapshot + Bento Skills */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: theme.secondary }}>
                    About Me
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                    Engineering precision meets visual craft.
                  </h2>
                  <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">
                    I enjoy turning complex technical challenges—like running real-time TensorFlow Lite inference inside Flutter or architecting MVC databases—into calm, intuitive digital experiences.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => navigateTo('about')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-white/15 bg-white/[0.05] hover:bg-white/[0.1]"
                    >
                      More About Me <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setResumeOpen(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white"
                      style={{ backgroundColor: theme.primary }}
                    >
                      <FileText className="w-4 h-4" /> Resume
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <Cpu className="w-5 h-5 mb-3" style={{ color: theme.secondary }} />
                    <h3 className="font-display font-semibold text-white mb-2">Languages</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {SKILLS.Languages.map((s) => (
                        <span key={s} className="text-xs font-mono px-2 py-1 rounded bg-white/5 text-zinc-300">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <Terminal className="w-5 h-5 mb-3" style={{ color: theme.secondary }} />
                    <h3 className="font-display font-semibold text-white mb-2">Frameworks</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {SKILLS['Frameworks & Tools'].slice(0, 6).map((s) => (
                        <span key={s} className="text-xs font-mono px-2 py-1 rounded bg-white/5 text-zinc-300">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="sm:col-span-2 rounded-2xl border border-white/10 bg-black/30 p-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <Award className="w-5 h-5 mb-2" style={{ color: theme.secondary }} />
                      <h3 className="font-display font-semibold text-white">Certifications & Honors</h3>
                      <p className="text-xs text-zinc-400 mt-1">
                        Google UX Design · Google Project Management · 2nd Position Nationwide (2022)
                      </p>
                    </div>
                    <button
                      onClick={() => navigateTo('experience')}
                      className="text-xs font-mono flex items-center gap-1 hover:underline"
                      style={{ color: theme.secondary }}
                    >
                      View Timeline <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Red String of Fate Contact Section */}
            <section className="relative py-24 overflow-hidden mt-8">
              <RedStringOfFate />
              <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
                <div className="rounded-3xl border border-[#ff2a4b]/25 bg-[#0c0c12]/85 backdrop-blur-xl p-8 sm:p-12 shadow-[0_0_60px_-20px_rgba(255,42,75,0.3)]">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff2a4b] mb-3">
                    <Sparkles className="w-3.5 h-3.5" /> Red String of Fate
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
                    Let&apos;s build something memorable together.
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-8">
                    Open to software engineering roles, UI/UX design collaborations, and creative digital projects.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <FoldSend label="Send a Message" onSend={() => navigateTo('contact')} />
                    <button
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 h-14 px-6 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-sm font-mono text-zinc-200 w-full sm:w-auto justify-center"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400" /> Email Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" /> Copy Email
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* -------------------------------------------------------------------
            VIEW 2: PROJECTS PAGE
        ------------------------------------------------------------------- */}
        {route === 'projects' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 animate-fade-in">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] mb-2" style={{ color: theme.secondary }}>
                Portfolio Archive
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-3">
                Projects & Case Studies
              </h1>
              <p className="text-zinc-400">
                A curated selection of mobile AI applications, MVC desktop systems, custom game engines, and UI/UX design sprints.
              </p>
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-10">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects or tech..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                        active ? 'text-white border-transparent' : 'text-zinc-400 border-white/10 bg-white/[0.02] hover:text-white'
                      }`}
                      style={active ? { backgroundColor: theme.primary } : undefined}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  theme={theme}
                  onSelect={(id) => navigateTo('project', id)}
                />
              ))}
            </div>
            {filteredProjects.length === 0 && (
              <div className="text-center py-20 text-zinc-500 font-mono text-sm">
                No projects match your filter. Try clearing the search.
              </div>
            )}
          </section>
        )}

        {/* -------------------------------------------------------------------
            VIEW 3: PROJECT DETAIL (CASE STUDY)
        ------------------------------------------------------------------- */}
        {route === 'project' && (
          <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-fade-in">
            {/* Back link */}
            <button
              onClick={() => navigateTo('projects')}
              className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white mb-8 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Projects
            </button>

            {/* Title & Hero Banner */}
            <div className="mb-12">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider border border-white/10"
                  style={{ color: theme.secondary, backgroundColor: `${theme.primary}1f` }}
                >
                  {activeProject.category}
                </span>
                <span className="font-mono text-xs text-zinc-500">{activeProject.year}</span>
                {activeProject.badge && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/5 border border-white/10 text-zinc-300">
                    {activeProject.badge}
                  </span>
                )}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
                {activeProject.title}
              </h1>
              <p className="text-base sm:text-lg text-zinc-400 max-w-3xl leading-relaxed">
                {activeProject.intro}
              </p>

              {/* Hero Visual Showcase */}
              <div
                className={`mt-8 h-64 sm:h-80 lg:h-96 rounded-3xl border border-white/10 bg-gradient-to-br ${activeProject.heroGradient} flex items-center justify-center relative overflow-hidden p-8`}
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-black/30 backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-2xl">
                  <activeProject.icon className="w-12 h-12 sm:w-14 sm:h-14 text-white" />
                </div>
                <span className="absolute bottom-5 right-6 font-mono text-xs text-white/60">
                  Case Study · {activeProject.year}
                </span>
              </div>
            </div>

            {/* Layout with Sticky Line Sidebar */}
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
              <LineSidebar
                sections={caseStudySections}
                activeId={activeSectionId}
                onNavigate={(id) => {
                  const el = document.getElementById(id);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                theme={theme}
              />

              <div className="flex-1 space-y-16 min-w-0">
                <section id="overview" className="scroll-mt-28">
                  <h2 className="font-display text-2xl font-bold text-white mb-3">Overview</h2>
                  <p className="text-zinc-300 leading-relaxed">{activeProject.overview}</p>
                </section>

                <section id="problem" className="scroll-mt-28 grid sm:grid-cols-2 gap-6">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                    <h3 className="font-display text-lg font-bold text-white mb-2">Problem Statement</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{activeProject.problem}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                    <h3 className="font-display text-lg font-bold text-white mb-3">Objectives</h3>
                    <ul className="space-y-2 text-sm text-zinc-300">
                      {activeProject.objectives.map((obj, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: theme.secondary }} />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                <section id="role" className="scroll-mt-28 space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-white mb-2">My Role & Responsibilities</h2>
                    <p className="text-zinc-300 leading-relaxed">{activeProject.role}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">Technology Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-lg font-mono text-xs border border-white/10 bg-white/[0.04] text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </section>

                <section id="features" className="scroll-mt-28">
                  <h2 className="font-display text-2xl font-bold text-white mb-5">Main Features</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {activeProject.features.map((f, i) => (
                      <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                        <h3 className="font-display font-semibold text-white mb-1.5">{f.title}</h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section id="gallery" className="scroll-mt-28">
                  <h2 className="font-display text-2xl font-bold text-white mb-5">Showcase Gallery</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {activeProject.gallery.map((item, i) => (
                      <div
                        key={i}
                        className={`rounded-2xl border border-white/10 bg-gradient-to-br ${item.accent} p-5 h-44 flex flex-col justify-end`}
                      >
                        <p className="font-display font-semibold text-white">{item.label}</p>
                        <p className="text-xs text-white/75">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section id="process" className="scroll-mt-28">
                  <h2 className="font-display text-2xl font-bold text-white mb-2">Development Process</h2>
                  <p className="text-sm text-zinc-400 mb-5">Click each stage to explore the workflow.</p>
                  <ProcessStepper steps={activeProject.process} theme={theme} />
                </section>

                <section id="challenges" className="scroll-mt-28">
                  <h2 className="font-display text-2xl font-bold text-white mb-5">Challenges & Solutions</h2>
                  <div className="space-y-4">
                    {activeProject.challenges.map((c, i) => (
                      <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 grid sm:grid-cols-2 gap-4">
                        <div>
                          <p className="font-mono text-[10px] uppercase text-rose-400 mb-1">Challenge</p>
                          <p className="text-sm text-zinc-200">{c.challenge}</p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase text-emerald-400 mb-1">Solution</p>
                          <p className="text-sm text-zinc-300">{c.solution}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section id="lessons" className="scroll-mt-28">
                  <h2 className="font-display text-2xl font-bold text-white mb-4">Lessons Learned</h2>
                  <ul className="space-y-3">
                    {activeProject.lessons.map((lesson, i) => (
                      <li key={i} className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-zinc-300 flex items-start gap-3">
                        <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: theme.secondary }} />
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section id="resources" className="scroll-mt-28">
                  <h2 className="font-display text-2xl font-bold text-white mb-4">Project Resources</h2>
                  <div className="flex flex-wrap gap-3">
                    {activeProject.resources.live && (
                      <a
                        href={activeProject.resources.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white"
                        style={{ backgroundColor: theme.primary }}
                      >
                        <ExternalLink className="w-4 h-4" /> View Live Project
                      </a>
                    )}
                    {activeProject.resources.source && (
                      <a
                        href={activeProject.resources.source}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.1]"
                      >
                        <Code2 className="w-4 h-4" /> View Source Code
                      </a>
                    )}
                    {activeProject.resources.viewSrs && (
                      <button
                        onClick={() => setResumeOpen(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.1]"
                      >
                        <Eye className="w-4 h-4" /> View SRS
                      </button>
                    )}
                    {activeProject.resources.downloadSrs && (
                      <button
                        onClick={() => setResumeOpen(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.1]"
                      >
                        <Download className="w-4 h-4" /> Download SRS
                      </button>
                    )}
                  </div>
                </section>

                {/* Previous / Next Project Navigation */}
                <div className="pt-10 border-t border-white/10 grid sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => navigateTo('project', prevProject.id)}
                    className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-left transition-all"
                  >
                    <p className="font-mono text-[10px] uppercase text-zinc-500 flex items-center gap-1 mb-1">
                      <ArrowLeft className="w-3 h-3" /> Previous Project
                    </p>
                    <p className="font-display font-bold text-white">{prevProject.title}</p>
                  </button>
                  <button
                    onClick={() => navigateTo('project', nextProject.id)}
                    className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-right transition-all"
                  >
                    <p className="font-mono text-[10px] uppercase text-zinc-500 flex items-center justify-end gap-1 mb-1">
                      Next Project <ArrowRight className="w-3 h-3" />
                    </p>
                    <p className="font-display font-bold text-white">{nextProject.title}</p>
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* -------------------------------------------------------------------
            VIEW 4: ABOUT PAGE
        ------------------------------------------------------------------- */}
        {route === 'about' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 animate-fade-in space-y-16">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: theme.secondary }}>
                  About Tehrim Maqbool
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
                  Where clean architecture meets thoughtful design.
                </h1>
                <p className="text-zinc-300 leading-relaxed">
                  I am a Software Engineering student at <strong>Air University, Islamabad</strong> (2022–2026) driven by a dual passion for building resilient software systems and crafting memorable user interfaces.
                </p>
                <p className="text-zinc-400 leading-relaxed">
                  Whether I am optimizing a quantized TensorFlow Lite model for live mobile camera streams, structuring an MVC database application in Java, or fine-tuning dark-mode ergonomics in Figma, I care deeply about clarity, speed, and human craft.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm text-white"
                    style={{ backgroundColor: theme.primary }}
                  >
                    <FileText className="w-4 h-4" /> View / Download Resume
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5 flex justify-center">
                <LanyardBadge theme={theme} />
              </div>
            </div>

            {/* Visual Skills Matrix */}
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
                Technical Skills & Design Toolkit
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {Object.entries(SKILLS).map(([group, items]) => (
                  <div key={group} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                    <h3 className="font-display text-lg font-semibold text-white mb-4">{group}</h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="text-xs font-mono px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-zinc-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
                Certifications
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.name} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${theme.primary}25`, color: theme.secondary }}
                    >
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-white">{cert.name}</h3>
                      <p className="text-xs text-zinc-400 mt-1">{cert.issuer} · {cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* -------------------------------------------------------------------
            VIEW 5: EXPERIENCE & EDUCATION TIMELINE
        ------------------------------------------------------------------- */}
        {route === 'experience' && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 animate-fade-in space-y-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] mb-2" style={{ color: theme.secondary }}>
                Journey & Milestones
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-3">
                Experience & Education
              </h1>
              <p className="text-zinc-400 max-w-2xl">
                Internships, design competitions, academic milestones, and national honors shaping my engineering path.
              </p>
            </div>

            {/* Experience Timeline */}
            <div>
              <h2 className="font-display text-2xl font-bold text-white mb-6 flex items-center gap-2.5">
                <Briefcase className="w-5 h-5" style={{ color: theme.secondary }} /> Experience
              </h2>
              <div className="space-y-6 border-l border-white/15 pl-6 ml-2">
                {EXPERIENCE.map((item, idx) => (
                  <div key={idx} className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                    <span
                      className="w-3 h-3 rounded-full absolute -left-[31px] top-7 border-2 border-[#07070b]"
                      style={{ backgroundColor: theme.secondary }}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-display text-lg font-bold text-white">{item.role}</h3>
                      <span className="font-mono text-xs text-zinc-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {item.date}
                      </span>
                    </div>
                    <p className="text-sm font-medium mb-3" style={{ color: theme.secondary }}>
                      {item.org} · <span className="text-zinc-400 font-normal">{item.location}</span>
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed mb-4">{item.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Timeline */}
            <div>
              <h2 className="font-display text-2xl font-bold text-white mb-6 flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5" style={{ color: theme.secondary }} /> Education
              </h2>
              <div className="space-y-6 border-l border-white/15 pl-6 ml-2">
                {EDUCATION.map((item, idx) => (
                  <div key={idx} className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                    <span
                      className="w-3 h-3 rounded-full absolute -left-[31px] top-7 border-2 border-[#07070b]"
                      style={{ backgroundColor: theme.primary }}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-display text-lg font-bold text-white">{item.role}</h3>
                      <span className="font-mono text-xs text-zinc-400">{item.date}</span>
                    </div>
                    <p className="text-sm font-medium mb-3" style={{ color: theme.secondary }}>
                      {item.org} · <span className="text-zinc-400 font-normal">{item.location}</span>
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h2 className="font-display text-2xl font-bold text-white mb-6 flex items-center gap-2.5">
                <Award className="w-5 h-5" style={{ color: theme.secondary }} /> Honors & Achievements
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {ACHIEVEMENTS.map((a, idx) => (
                  <div key={idx} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                    <span className="font-mono text-xs" style={{ color: theme.secondary }}>{a.year}</span>
                    <h3 className="font-display text-lg font-bold text-white mt-1 mb-1">{a.title}</h3>
                    <p className="text-xs font-medium text-zinc-400 mb-2">{a.org}</p>
                    <p className="text-sm text-zinc-300">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* -------------------------------------------------------------------
            VIEW 6: CONTACT PAGE (Red String of Fate + Fold Send)
        ------------------------------------------------------------------- */}
        {route === 'contact' && (
          <section className="relative py-16 sm:py-24 overflow-hidden animate-fade-in">
            <RedStringOfFate />
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ff2a4b] mb-3">
                  <Sparkles className="w-3.5 h-3.5" /> Red String of Fate
                </span>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
                  Get in Touch
                </h1>
                <p className="text-zinc-400">
                  Have an idea, internship opportunity, or collaboration in mind? Send a note below and I&apos;ll respond promptly.
                </p>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Contact Info Card */}
                <div className="lg:col-span-5 rounded-3xl border border-[#ff2a4b]/25 bg-[#0c0c12]/85 backdrop-blur-xl p-7 space-y-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Email</p>
                    <div className="flex items-center justify-between gap-2">
                      <a href="mailto:tehrim.maqbool@example.com" className="text-white font-medium text-sm hover:underline">
                        tehrim.maqbool@example.com
                      </a>
                      <button
                        onClick={handleCopyEmail}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300"
                        title="Copy email"
                      >
                        {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Location</p>
                    <p className="text-zinc-200 text-sm">Islamabad, Pakistan · Air University</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-3">Socials</p>
                    <div className="flex gap-3">
                      <a
                        href="https://github.com/tehrimm"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] text-sm text-white"
                      >
                        <Github className="w-4 h-4" /> GitHub
                      </a>
                      <a
                        href="https://www.linkedin.com/in/tehrim-maqbool-8800392b1"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] text-sm text-white"
                      >
                        <Linkedin className="w-4 h-4" /> LinkedIn
                      </a>
                    </div>
                  </div>
                </div>

                {/* Interactive Message Form + Fold Send CTA */}
                <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0c0c12]/85 backdrop-blur-xl p-7 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff2a4b]/60"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff2a4b]/60"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Tell me about your project or role..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff2a4b]/60 resize-none"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <FoldSend
                      label="Fold & Send Note"
                      onSend={() => {
                        setContactFeedback('Thank you! Your message has been folded and prepared.');
                        setContactForm({ name: '', email: '', message: '' });
                      }}
                    />
                    {contactFeedback && (
                      <p className="text-xs font-mono text-emerald-400 animate-fade-in">
                        {contactFeedback}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* =====================================================================
          FOOTER WITH SCROLLING TECH TEXT
      ===================================================================== */}
      <footer className="relative z-10 mt-16 border-t border-white/[0.08] bg-[#07070b]/80">
        <TechText theme={theme} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display text-xl font-bold text-white">
              TM<span style={{ color: theme.secondary }}>.</span> Tehrim Maqbool
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              © {new Date().getFullYear()} · Crafted with React & Tailwind CSS in Islamabad, Pakistan.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/tehrimm"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.12] flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/tehrim-maqbool-8800392b1"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.12] flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:tehrim.maqbool@example.com"
              className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.12] flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-white transition-transform hover:-translate-y-0.5"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* Resume Preview Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} theme={theme} />
    </div>
  );
}