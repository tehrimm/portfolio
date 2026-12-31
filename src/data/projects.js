import {
  Smartphone,
  Layers,
  Gamepad2,
  Layout,
  Zap,
  Compass,
} from 'lucide-react';
import hiddenPantryBanner from '../../projects/Hidden Pantry/banner.jpg';
import portfolioHomepageBanner from '../../projects/portfolio/portfolio banner.png';
import memoriesBanner from '../../projects/photo Album/portfolio_banner.png';
import memoriesChapterOne from '../../projects/photo Album/1.png';
import memoriesChapterOneWireframe from '../../projects/photo Album/1 lofi.png';
import memoriesChapterTwo from '../../projects/photo Album/2.png';
import memoriesChapterTwoWireframe from '../../projects/photo Album/2 lofi.png';
import memoriesChapterThree from '../../projects/photo Album/3.png';
import memoriesChapterThreeWireframe from '../../projects/photo Album/3 lofi.png';
import memoriesChapterFour from '../../projects/photo Album/4.png';
import memoriesChapterFourWireframe from '../../projects/photo Album/4 lofi.png';
import memoriesChapterFive from '../../projects/photo Album/5.png';
import memoriesChapterFiveWireframe from '../../projects/photo Album/5 lofi.png';
import memoriesChapterSix from '../../projects/photo Album/6.png';
import memoriesChapterSixWireframe from '../../projects/photo Album/6 lofi.png';
import hiFiAllergies from '../../projects/Hidden Pantry/hiFi_Allergies.png';
import hiFiAccountSetup from '../../projects/Hidden Pantry/hiFi_accountSetup.png';
import hiFiStartingUp from '../../projects/Hidden Pantry/hiFi_starting up.png';
import hiFiAddingDirection from '../../projects/Hidden Pantry/hifi_addingDirection.png';
import hiFiAddingRecipe from '../../projects/Hidden Pantry/hifi_addingrecipe.png';
import hiFiNutritionistSubscription from '../../projects/Hidden Pantry/hifi_nutrionistSubscription.png';
import hiFiIngredientScanning from '../../projects/Hidden Pantry/hifi_scanningingredeints.png';
import hiFiFridgeIngredients from '../../projects/Hidden Pantry/hifi_whatsinthefridge.png';
import loFiAllergies from '../../projects/Hidden Pantry/loFi_Allergies.png';
import loFiAccountSetup from '../../projects/Hidden Pantry/loFi_accountSetup.png';
import loFiStartingUp from '../../projects/Hidden Pantry/loFi_starting up.png';
import loFiAddingDirection from '../../projects/Hidden Pantry/lofi_addingDirection.png';
import loFiAddingRecipe from '../../projects/Hidden Pantry/lofi_addingrecipe.png';
import loFiNutritionistSubscription from '../../projects/Hidden Pantry/lofi_nutrionistSubscription.png';
import loFiIngredientScanning from '../../projects/Hidden Pantry/lofi_scanningingredeints.png';
import loFiFridgeIngredients from '../../projects/Hidden Pantry/lofi_whatsinthefridge.png';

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

const LOREM_SHORT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
const LOREM_LONG =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

const HIDDEN_PANTRY = {
  id: 'hidden-pantry',
  title: 'Hidden Pantry',
  category: 'Mobile & AI',
  year: '2025–2026',
  featured: true,
  badge: 'Final Year Project',
  tagline:
    'An ingredient-aware cooking companion for personalized, allergy-conscious meals.',
  heroGradient: 'from-orange-700/40 via-rose-700/25 to-amber-500/30',
  image: hiddenPantryBanner,
  icon: Smartphone,
  intro:
    'Hidden Pantry is a cross-platform cooking app that helps people turn ingredients they already have into meals that fit their needs. It combines camera-based ingredient recognition and manual pantry editing with personalized recipe discovery, guided cooking, offline access, community features, and nutritionist services.',
  overview:
    'The app brings pantry management, recipe discovery, and cooking support into one place. Homecooks can scan or manually add ingredients, find recipes with dietary and allergy filters, adjust servings and nutrition, save recipes for offline use, and get step-by-step cooking help. The platform also includes community tools and role-aware services for nutritionists and administrators.',
  problem:
    'Planning meals around ingredients at home can be difficult, especially when users need to account for allergies or dietary preferences. Without useful ingredient-based suggestions and practical cooking guidance, people can spend extra time deciding what to make and may waste food they already have.',
  objectives: [
    'Make recipe discovery useful even when camera recognition misses an ingredient by allowing manual pantry edits.',
    'Support personalized search and recommendations while respecting dietary preferences and allergies.',
    'Make recipes easier to follow with adjustable servings, recalculated nutrition, voice guidance, and timers.',
    'Keep saved recipes accessible offline while supporting community and nutritionist workflows online.',
  ],
  role:
    'I built the cross-platform Flutter/Dart mobile UI and role-aware navigation for Homecooks, Nutritionists, and Admins. I developed recipe scraping pipelines and structured recipe/ingredient datasets, implemented the TensorFlow Lite ingredient-recognition workflow and TF-IDF recommendation API, and handled end-to-end app coding across Firebase, Stripe subscriptions and payouts, real-time chat, push notifications, serving scaling, TTS cooking guidance, and SQLite offline caching. I also authored and verified unit, functional, business-rule, and integration tests across core modules.',
  stack: [
    'Flutter',
    'Dart',
    'Python',
    'FastAPI',
    'Node.js',
    'Firebase Authentication',
    'Cloud Firestore',
    'Firebase Storage',
    'Cloud Functions',
    'Firebase Cloud Messaging',
    'TensorFlow Lite',
    'SQFlite',
    'Stripe API',
    'Docker',
    'Google Cloud Run',
  ],
  features: [
    {
      title: 'Ingredient Recognition',
      desc: 'Camera-based TensorFlow Lite recognition with a manual pantry selection and editing fallback.',
    },
    {
      title: 'Personalized Recipe Discovery',
      desc: 'Recipe search and TF-IDF recommendations with strict allergy and dietary filtering.',
    },
    {
      title: 'Flexible Servings & Nutrition',
      desc: 'Dynamic serving adjustments recalculate ingredient quantities and macronutrients.',
    },
    {
      title: 'Guided Cooking',
      desc: 'Text-to-speech instructions, swipe navigation, wake-lock support, and step-based in-app timers.',
    },
    {
      title: 'Offline Recipe Access',
      desc: 'Downloaded recipes and account-scoped SQLite caching support offline viewing.',
    },
    {
      title: 'Community',
      desc: 'Users can share recipes and cookbooks, rate and comment, like content, and receive Firebase Cloud Messaging notifications.',
    },
    {
      title: 'Nutritionist Services',
      desc: 'Verified profiles, tiered subscriptions, real-time chat, meal-plan sharing, and Stripe Connect payouts.',
    },
  ],
  gallery: [
    {
      label: 'Getting Started',
      desc: 'A first look at the Hidden Pantry experience.',
      hifi: hiFiStartingUp,
      wireframe: loFiStartingUp,
    },
    {
      label: 'Account Setup',
      desc: 'Profile setup and personal preferences.',
      hifi: hiFiAccountSetup,
      wireframe: loFiAccountSetup,
    },
    {
      label: 'Allergy Preferences',
      desc: 'Choose ingredients and dietary restrictions to avoid.',
      hifi: hiFiAllergies,
      wireframe: loFiAllergies,
    },
    {
      label: "What's in the Fridge?",
      desc: 'Review ingredients for personalized recipe discovery.',
      hifi: hiFiFridgeIngredients,
      wireframe: loFiFridgeIngredients,
    },
    {
      label: 'Ingredient Scanning',
      desc: 'Scan ingredients and review detected items.',
      hifi: hiFiIngredientScanning,
      wireframe: loFiIngredientScanning,
    },
    {
      label: 'Add a Recipe',
      desc: 'Create and contribute a recipe to the collection.',
      hifi: hiFiAddingRecipe,
      wireframe: loFiAddingRecipe,
    },
    {
      label: 'Cooking Directions',
      desc: 'Follow recipe instructions one step at a time.',
      hifi: hiFiAddingDirection,
      wireframe: loFiAddingDirection,
    },
    {
      label: 'Nutritionist Subscription',
      desc: 'Explore nutritionist plans and services.',
      hifi: hiFiNutritionistSubscription,
      wireframe: loFiNutritionistSubscription,
    },
  ],
  process: [
    {
      stage: 'Research',
      title: 'Recipe data and ingredient dataset',
      duration: '',
      details:
        'Developed recipe scraping pipelines and structured recipe and ingredient datasets, including dataset training for ingredient recognition.',
    },
    {
      stage: 'Design',
      title: 'Role-aware mobile experience',
      duration: '',
      details:
        'Built the Flutter/Dart interface and navigation for Homecooks, Nutritionists, and Admins.',
    },
    {
      stage: 'Development',
      title: 'App, backend, and service integration',
      duration: '',
      details:
        'Connected recommendation APIs, Firebase services, TensorFlow Lite, Stripe flows, real-time chat, notifications, and offline storage.',
    },
    {
      stage: 'Testing',
      title: 'Core workflow verification',
      duration: '',
      details:
        'Authored and verified unit, functional, business-rule, and integration tests across core modules.',
    },
  ],
  challenges: [
    {
      challenge:
        'A limited recognition dataset could miss ingredients, and kitchen connectivity could be unreliable.',
      solution:
        'Added manual pantry selection and editing, scoped recommendations to stored ingredients, and combined cloud access with account-isolated SQLite caching for offline recipe viewing.',
    },
    {
      challenge:
        'Recipe data can contain malformed values, nulls, and tricky serving-scale calculations.',
      solution:
        'Added resilient JSON/model guards, HTML and string sanitization, fraction parsing, and zero-division fallbacks.',
    },
    {
      challenge:
        'Subscription payments and role-specific access require careful separation.',
      solution:
        'Used Stripe Connect for card and payout handling and enforced role and tier gating across authentication and database rules.',
    },
  ],
  lessons: [
    'Keep a manual path available when a recognition system cannot confidently identify an item.',
    'Design offline persistence with account isolation and data access rules in mind.',
    'Validate and normalize external recipe data before applying serving and nutrition calculations.',
  ],
  resources: {
    live: 'https://arched-sunbeam-478306-u3.web.app',
    source: 'https://github.com/tehrimm/Hidden-Pantry',
    playStore:
      'https://play.google.com/store/apps/details?id=com.hiddenpantry',
    status:
      'The Play Store build are currently unavailable because required Firebase services are paused.',
  },
};

const MEMORIES = {
  id: 'memories',
  title: 'Memories',
  category: 'UI/UX',
  year: 'Personal Project',
  featured: true,
  badge: 'Interactive Web Experience',
  tagline:
    'An interactive, audio-led storybook that turns personal memories into a playful browser journey.',
  heroGradient: 'from-rose-300/40 via-pink-200/30 to-amber-200/40',
  image: memoriesBanner,
  icon: Layout,
  galleryOrientation: 'landscape',
  intro:
    'Memories turns a personal story into an interactive browser journey, combining a playful opening, synchronized audio, and a horizontal sequence of themed chapters. Built as a lightweight static site, it supports desktop and mobile interactions without a heavy framework.',
  overview:
    'The experience starts with an interactive gatekeeper and candle-blowing sequence, then leads into a horizontal story timeline. Visitors follow a bee along an SVG flight path through themed chapters, with a persistent vinyl player keeping the audio atmosphere connected across the journey.',
  problem:
    'Standard digital cards and static photo albums can feel impersonal and passive when sharing meaningful milestones or gifts. Existing web templates rarely combine playful interactive gating, synchronized audio storytelling, and smooth horizontal visual progression that works reliably across desktop and mobile touchscreens.',
  objectives: [
    'Create a playful opening experience with an evasive “No” button and interactive candle-blowing sequence.',
    'Guide visitors through themed story chapters along an organic, scroll-synchronized SVG flight path.',
    'Maintain an emotional atmosphere with a persistent vinyl player that coordinates with in-chapter media.',
    'Support desktop mice, keyboards, and mobile touch devices without relying on heavy frameworks.',
  ],
  role:
    'Designed and built the two-stage web experience: an interactive index.html landing gatekeeper and a journey.html horizontal story timeline. Implemented Web Audio API microphone blow detection with 60Hz–600Hz frequency-band filtering, sustained-blow debouncing, and click-to-extinguish fallback. Built the scroll-driven SVG bee path with getPointAtLength, strokeDashoffset progress tracking, and requestAnimationFrame polling. Engineered the persistent vinyl player with sessionStorage track state, a collapsible mobile mini-player, and pause/resume coordination around video playback. Also handled responsive layouts, animations, themed chapter cards, and media optimization for GitHub Pages.',
  stack: [
    'HTML5',
    'CSS3',
    'Vanilla JavaScript (ES6+)',
    'Web Audio API',
    'SVG Path Geometry',
    'HTML5 Audio & Video',
    'sessionStorage',
    'Sharp',
    'Node.js',
    'live-server',
    'GitHub Pages',
  ],
  features: [
    {
      title: 'Playful Gatekeeper & Candle Blowing',
      desc: 'An evasive “No” button with a dodge counter and auto-accept threshold, confetti, elapsed/countdown timer, and microphone-driven candle blowing with click fallback.',
    },
    {
      title: 'Scroll-Driven Bee Trail',
      desc: 'An animated SVG bumblebee follows a curved flight path with progressive trail coloring, chapter indicators, and mouse wheel, drag, touch, and keyboard navigation.',
    },
    {
      title: 'Turntable & Vinyl Audio Player',
      desc: 'Rotating vinyl and tonearm animations with playback controls, sessionStorage track persistence, a mobile mini-player, and coordinated pause/resume around video playback.',
    },
    {
      title: 'Themed Story Chapters',
      desc: 'Six chapters include an egg-cracking reveal, a video modal, themed Polaroid frames and a five-slide photo carousel, then a celebration countdown and letter overlay.',
    },
    {
      title: 'Whimsical Pastel Design',
      desc: 'Floating ambient orbs, drifting SVG clouds, twinkling stars, and Polaroid frames with washi tape accents, using Pacifico, Nunito, and Caveat type.',
    },
  ],
  gallery: [
    {
      label: 'Chapter 1 · The Reveal',
      desc: 'Interactive egg-cracking chapter design.',
      hifi: memoriesChapterOne,
      wireframe: memoriesChapterOneWireframe,
    },
    {
      label: 'Chapter 2 · Video',
      desc: 'Video chapter and modal experience.',
      hifi: memoriesChapterTwo,
      wireframe: memoriesChapterTwoWireframe,
    },
    {
      label: 'Chapter 3 · Polaroids',
      desc: 'A themed story chapter with Polaroid styling.',
      hifi: memoriesChapterThree,
      wireframe: memoriesChapterThreeWireframe,
    },
    {
      label: 'Chapter 4 · Photo Carousel',
      desc: 'Interactive photo carousel chapter.',
      hifi: memoriesChapterFour,
      wireframe: memoriesChapterFourWireframe,
    },
    {
      label: 'Chapter 5 · Story',
      desc: 'A further chapter in the horizontal journey.',
      hifi: memoriesChapterFive,
      wireframe: memoriesChapterFiveWireframe,
    },
    {
      label: 'Chapter 6 · Celebration',
      desc: 'Celebration countdown and heartfelt letter overlay.',
      hifi: memoriesChapterSix,
      wireframe: memoriesChapterSixWireframe,
    },
  ],
  process: [
    {
      stage: 'Research',
      title: 'Interaction and browser constraints',
      duration: '',
      details:
        'Explored interactive storytelling patterns, horizontal scroll mechanics, and browser autoplay and microphone permission constraints for static web apps.',
    },
    {
      stage: 'Design',
      title: 'Pastel story and journey planning',
      duration: '',
      details:
        'Planned the two-page flow, pastel palette, SVG Bezier trail coordinates, and chapter stop positions across desktop and mobile viewports.',
    },
    {
      stage: 'Development',
      title: 'Interactive chapters and persistent audio',
      duration: '',
      details:
        'Built modular HTML, CSS, and vanilla JavaScript, the SVG bee trail, custom chapter interactions, audio player states, and responsive mobile layouts.',
    },
    {
      stage: 'Testing',
      title: 'Cross-device behavior and performance',
      duration: '',
      details:
        'Verified desktop and mobile behavior, tuning touch scrolling, requestAnimationFrame bee tracking, microphone calibration, and asset sizes for static deployment.',
    },
  ],
  challenges: [
    {
      challenge:
        'Touch scrolling could miss events and make the bee jump or drift away from the story path.',
      solution:
        'Used a continuous requestAnimationFrame polling loop and getBoundingClientRect-aware positioning to keep the bee synchronized on mobile.',
    },
    {
      challenge:
        'Ambient noise or an immediate microphone trigger could extinguish candles unintentionally.',
      solution:
        'Added a 700ms startup delay, a 160ms sustained-blow threshold in the 60Hz–600Hz band, and a 1.5s cooldown between candles.',
    },
    {
      challenge:
        'Background music could clash with chapter video playback, while the full player crowded small screens.',
      solution:
        'Connected video playback events to pause and resume the turntable, and added a compact, auto-collapsing mobile mini-player.',
    },
    {
      challenge:
        'Large media payloads and private personal content were not appropriate for a public repository.',
      solution:
        'Optimized oversized assets and replaced private photos, video, and personal text with generated pastel placeholders.',
    },
  ],
  lessons: [
    'Combining requestAnimationFrame with SVG getPointAtLength can deliver smoother cross-browser path animation than relying only on scroll events on mobile.',
    'Browser media and microphone APIs need explicit user gestures and graceful fallbacks to avoid leaving visitors stuck.',
    'Separating private personal content from reusable project structure early helps keep public repositories clean.',
  ],
  resources: {
    live: 'https://tehrimm.github.io/Memories/',
    source: 'https://github.com/tehrimm/Memories',
    documentation: 'https://github.com/tehrimm/Memories#readme',
  },
};

const PORTFOLIO_WEBSITE = {
  id: 'portfolio-website',
  title: 'Portfolio Website',
  category: 'UI/UX',
  year: 'Personal Project',
  featured: true,
  badge: 'Designed & Built',
  tagline:
    'A responsive portfolio that brings selected work, case studies, and a distinctive visual identity together.',
  heroGradient: 'from-violet-600/40 via-fuchsia-500/25 to-cyan-400/30',
  image: portfolioHomepageBanner,
  icon: Layout,
  intro:
    'A personal portfolio designed and built to present software engineering and UI/UX work through a cohesive, interactive experience. It combines a custom visual system with responsive project case studies, profile details, and direct contact options.',
  overview:
    'The site pairs a dark, atmospheric interface with animated ridge backgrounds, customizable accent palettes, and a responsive layout. A hash-based router keeps project and profile views shareable on GitHub Pages, while reusable project components present case studies, galleries, and resources.',
  problem:
    'A conventional resume or static portfolio can make it difficult to communicate both engineering depth and visual craft. The site needed to make projects easy to explore, provide enough context for each case study, and remain usable across screen sizes without losing its distinctive visual character.',
  objectives: [
    'Present projects and case studies in a clear, browsable portfolio.',
    'Create a consistent visual identity with customizable colors and interactive details.',
    'Keep navigation, content, and project galleries responsive across desktop and mobile.',
    'Deploy the static site to GitHub Pages with shareable routes and reliable asset paths.',
  ],
  role:
    'Designed and developed the portfolio end to end, from its visual system and page layouts to reusable React components and GitHub Pages deployment. Built the responsive project archive and case-study views, custom animated backgrounds and marble text treatment, theme selection, interactive project cards and galleries, profile sections, and contact and resume experiences.',
  stack: [
    'React 18',
    'JavaScript (ES6+)',
    'Vite',
    'Tailwind CSS',
    'CSS Animations',
    'Lucide React',
    'Hash-based Routing',
    'GitHub Pages',
  ],
  features: [
    {
      title: 'Custom Visual System',
      desc: 'A dark interface with animated ridge backgrounds, marble text, glass-like surfaces, and six selectable accent palettes.',
    },
    {
      title: 'Project Archive & Case Studies',
      desc: 'Searchable and filterable project cards lead to detailed write-ups with objectives, technology stacks, features, process, challenges, lessons, and resources.',
    },
    {
      title: 'Interactive Project Galleries',
      desc: 'Tilted cards with glare and animated flips let visitors compare high-fidelity designs with wireframes, with landscape and portrait layouts.',
    },
    {
      title: 'Responsive Profile Experiences',
      desc: 'Home, About, and Experience views combine concise profile details, interactive elements, and responsive navigation.',
    },
    {
      title: 'Contact & Resume',
      desc: 'Visitors can open a prefilled Gmail draft, copy the contact email, or view a resume preview without leaving the portfolio flow.',
    },
  ],
  gallery: [],
  process: [
    {
      stage: 'Research',
      title: 'Portfolio content and navigation',
      duration: '',
      details:
        'Identified the project and profile information visitors need, then organized the site around a home view, project archive, detailed case studies, and supporting profile pages.',
    },
    {
      stage: 'Design',
      title: 'Atmospheric visual identity',
      duration: '',
      details:
        'Established the dark visual foundation, accent palettes, typography, background treatment, component styling, and responsive page structure.',
    },
    {
      stage: 'Development',
      title: 'Reusable React experiences',
      duration: '',
      details:
        'Built shared layout and project components, hash-based navigation, theme selection, interactive case-study galleries, contact flows, and resume preview.',
    },
    {
      stage: 'Testing',
      title: 'Responsive behavior and deployment',
      duration: '',
      details:
        'Checked key page layouts and interactions at desktop and mobile sizes, then verified production builds and GitHub Pages-compatible asset paths.',
    },
  ],
  challenges: [
    {
      challenge:
        'A strong visual atmosphere could compete with readable project content.',
      solution:
        'Used layered surfaces, restrained borders, clear type hierarchy, and responsive spacing to keep content legible over the animated background.',
    },
    {
      challenge:
        'Project content and gallery needs vary between mobile apps and web experiences.',
      solution:
        'Used reusable case-study sections with optional galleries and configurable portrait or landscape gallery cards.',
    },
    {
      challenge:
        'Static hosting under a repository path can break hard-coded asset URLs.',
      solution:
        'Bundled project images through Vite imports so production asset URLs work with the GitHub Pages base path.',
    },
  ],
  lessons: [
    'Reusable case-study sections make it easier to add projects without forcing every project into the same gallery format.',
    'Strong visual effects work best when paired with clear content hierarchy and responsive spacing.',
    'Production asset paths should be tested against the actual static-hosting base path.',
  ],
  resources: {
    live: 'https://tehrimm.github.io/portfolio/',
    source: 'https://github.com/tehrimm/portfolio',
    documentation: 'https://github.com/tehrimm/portfolio#readme',
  },
};

const PLACEHOLDER_PROJECTS = [
  {
    id: 'lorem-project-04',
    category: 'Full-Stack',
    icon: Layers,
    heroGradient: 'from-teal-500/40 via-cyan-600/30 to-blue-600/40',
  },
  {
    id: 'lorem-project-05',
    category: 'Game Dev',
    icon: Gamepad2,
    heroGradient: 'from-rose-600/40 via-orange-500/30 to-amber-500/40',
  },
  {
    id: 'lorem-project-06',
    category: 'UI/UX',
    icon: Layout,
    heroGradient: 'from-indigo-600/40 via-purple-600/30 to-pink-500/40',
  },
  {
    id: 'lorem-project-07',
    category: 'UI/UX',
    icon: Zap,
    heroGradient: 'from-cyan-500/40 via-blue-600/30 to-indigo-600/40',
  },
  {
    id: 'lorem-project-08',
    category: 'Mobile & AI',
    icon: Compass,
    heroGradient: 'from-emerald-500/40 via-teal-500/30 to-sky-500/40',
  },
];

export const PROJECTS = [
  HIDDEN_PANTRY,
  MEMORIES,
  PORTFOLIO_WEBSITE,
  ...PLACEHOLDER_PROJECTS.map((project, index) => {
    const projectNumber = String(index + 4).padStart(2, '0');

    return {
      ...project,
      title: `Lorem Ipsum ${projectNumber}`,
      year: 'Coming soon',
      featured: index < 1,
      badge: null,
      tagline: LOREM_SHORT,
      intro: LOREM_LONG,
      overview: LOREM_LONG,
      problem: LOREM_LONG,
      objectives: [LOREM_SHORT, LOREM_SHORT, LOREM_SHORT],
      role: LOREM_LONG,
      stack: ['Lorem ipsum', 'Dolor sit amet', 'Consectetur'],
      features: [
        { title: 'Lorem ipsum dolor', desc: LOREM_SHORT },
        { title: 'Sit amet consectetur', desc: LOREM_SHORT },
        { title: 'Adipiscing elit', desc: LOREM_SHORT },
        { title: 'Sed do eiusmod', desc: LOREM_SHORT },
      ],
      gallery: [
        {
          label: 'Lorem ipsum',
          desc: LOREM_SHORT,
          accent: 'from-violet-500/30 to-cyan-500/30',
        },
        {
          label: 'Dolor sit amet',
          desc: LOREM_SHORT,
          accent: 'from-fuchsia-500/30 to-purple-500/30',
        },
        {
          label: 'Consectetur adipiscing',
          desc: LOREM_SHORT,
          accent: 'from-sky-500/30 to-emerald-500/30',
        },
      ],
      process: [
        'Research',
        'Design',
        'Development',
        'Testing',
      ].map((stage) => ({
        stage,
        title: `Lorem ipsum ${stage.toLowerCase()}`,
        duration: 'TBD',
        details: LOREM_LONG,
      })),
      challenges: [
        { challenge: LOREM_SHORT, solution: LOREM_SHORT },
        { challenge: LOREM_SHORT, solution: LOREM_SHORT },
      ],
      lessons: [LOREM_SHORT, LOREM_SHORT],
      resources: {},
    };
  }),
];
