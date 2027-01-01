const PUBLIC_BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const PROFILE = {
  name: 'Tehrim Maqbool',
  monogram: 'TM',
  role: 'Software Engineer · Technical Support',
  university: 'Air University',
  location: 'Islamabad, Pakistan',
  classYear: 'Class of 2026',
  degree: 'BS Software Eng.',
  email: 'tehrimm8@gmail.com',
  resume: `${PUBLIC_BASE_URL}Tehrim-Maqbool-CV.pdf`,
  github: 'https://github.com/tehrimm',
  linkedin: 'https://www.linkedin.com/in/tehrim-maqbool-8800392b1/',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const EXPERIENCE = [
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

export const EDUCATION = [
  {
    role: 'BS Software Engineering',
    org: 'Air University',
    location: 'Islamabad, Pakistan',
    date: '2022 – 2026',
    desc: 'Focused on Software Engineering, Human-Computer Interaction, Database Systems, and Mobile AI. Developed Hidden Pantry (Flutter + TensorFlow Lite) as my final-year project.',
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

export const ACHIEVEMENTS = [
  {
    title: '2nd Place',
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

const CERTIFICATE_FILES = [
  { file: 'Use SharePoint & Power Virtual Agent to Create Smart Chatbot.pdf', category: 'Productivity & Automation' },
  { file: 'Start the UX Design Process_Empathize, Define, and Ideate.pdf', category: 'UX Design' },
  { file: 'Project Planning_Putting It All Together.pdf', category: 'Project Management' },
  { file: 'Project Initiation_Starting a Successful Project.pdf', category: 'Project Management' },
  { file: 'Project Execution_ Running the Project.pdf', category: 'Project Management' },
  { file: 'Getting started with Microsoft Office 365.pdf', category: 'Microsoft 365' },
  { file: 'Foundations of User Experience (UX) Design.pdf', category: 'UX Design' },
  { file: 'Foundations of Project Management.pdf', category: 'Project Management' },
  { file: 'Design Fundamentals with AI.pdf', category: 'Design & AI' },
  { file: 'Design a User Experience for Social Good & Prepare for Jobs.pdf', category: 'UX Design' },
  { file: 'Create High-Fidelity Designs and Prototypes in Figma.pdf', category: 'UX Design' },
  { file: 'Conduct UX Research and Test Early Concepts.pdf', category: 'UX Design' },
  { file: 'Capstone_Applying Project Management in the Real World.pdf', category: 'Project Management' },
  { file: 'Build Wireframes and Low-Fidelity Prototypes.pdf', category: 'UX Design' },
  { file: 'Build Dynamic User Interfaces (UI) for Websites.pdf', category: 'Web Design' },
  { file: 'Agile Project Management.pdf', category: 'Project Management' },
];

export const CERTIFICATIONS = CERTIFICATE_FILES.map(({ file, category }) => ({
  file,
  category,
  preview: `${PUBLIC_BASE_URL}certificates/previews/${file
    .replace(/\.pdf$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}.jpg`,
  name: file
    .replace(/\.pdf$/i, '')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim(),
}));

export const SKILLS = {
  Languages: ['Dart', 'Python', 'Java', 'C++', 'JavaScript', 'SQL', 'Bash', 'PowerShell'],
  'Frameworks & Tools': ['Flutter', 'React', 'Firebase', 'TensorFlow Lite', 'SQLite', 'MySQL', 'JDBC', 'Java Swing', 'Git'],
  'Design & Methodologies': ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping', 'Design Systems', 'MVC Pattern', 'OOP', 'Agile / Scrum'],
};

export const TECH_MARQUEE = [
  'Flutter',
  'Firebase',
  'React',
  'Python',
  'Java',
  'C++',
  'TensorFlow Lite',
  'SQLite',
  'Figma',
  'JavaScript',
  'Dart',
  'Git',
  'SQL',
  'Bash',
  'PowerShell',
  'FastAPI',
  'MongoDB',
  'MySQL',
  'Postman',
  'Docker',
  'Google Cloud Run',
  'REST APIs',
  'Linux',
];
