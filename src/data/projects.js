import {
  Smartphone,
  Layers,
  Gamepad2,
  Layout,
  Zap,
  Compass,
} from 'lucide-react';

export const PROJECT_CATEGORIES = [
  'All',
  'Mobile & AI',
  'Full-Stack',
  'UI/UX',
  'Game Dev',
];

export const CASE_STUDY_SECTIONS = [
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

export const PROJECTS = [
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
