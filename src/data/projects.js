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

const LOREM_SHORT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
const LOREM_LONG =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

const PLACEHOLDER_PROJECTS = [
  {
    id: 'lorem-project-01',
    category: 'Mobile & AI',
    icon: Smartphone,
    heroGradient: 'from-violet-600/40 via-fuchsia-600/30 to-sky-500/40',
  },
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

export const PROJECTS = PLACEHOLDER_PROJECTS.map((project, index) => {
  const projectNumber = String(index + 1).padStart(2, '0');

  return {
    ...project,
    title: `Lorem Ipsum ${projectNumber}`,
    year: 'Coming soon',
    featured: index < 4,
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
});
