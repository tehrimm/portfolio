import {
  Smartphone,
  Layers,
  Gamepad2,
  Layout,
  Zap,
  Compass,
} from 'lucide-react';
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
  image: '/projects/hidden-pantry-banner.jpg',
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

const PLACEHOLDER_PROJECTS = [
  {
    id: 'lorem-project-02',
    category: 'Full-Stack',
    icon: Layers,
    heroGradient: 'from-teal-500/40 via-cyan-600/30 to-blue-600/40',
  },
  {
    id: 'lorem-project-03',
    category: 'Game Dev',
    icon: Gamepad2,
    heroGradient: 'from-rose-600/40 via-orange-500/30 to-amber-500/40',
  },
  {
    id: 'lorem-project-04',
    category: 'UI/UX',
    icon: Layout,
    heroGradient: 'from-indigo-600/40 via-purple-600/30 to-pink-500/40',
  },
  {
    id: 'lorem-project-05',
    category: 'UI/UX',
    icon: Zap,
    heroGradient: 'from-cyan-500/40 via-blue-600/30 to-indigo-600/40',
  },
  {
    id: 'lorem-project-06',
    category: 'Mobile & AI',
    icon: Compass,
    heroGradient: 'from-emerald-500/40 via-teal-500/30 to-sky-500/40',
  },
];

export const PROJECTS = [
  HIDDEN_PANTRY,
  ...PLACEHOLDER_PROJECTS.map((project, index) => {
    const projectNumber = String(index + 2).padStart(2, '0');

    return {
      ...project,
      title: `Lorem Ipsum ${projectNumber}`,
      year: 'Coming soon',
      featured: index < 3,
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
