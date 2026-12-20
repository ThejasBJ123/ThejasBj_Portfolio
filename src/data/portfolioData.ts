export type DoorId = 'fullstack' | 'automation' | 'uiux' | 'creative';
export type PageRoute = 'home' | DoorId | 'story';

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  fullstack: '/full-stack-ai',
  automation: '/automation',
  uiux: '/ui-ux-design',
  creative: '/creative-studio',
  story: '/my-story',
};

export interface RecentProjectRef {
  projectId: string;
  categoryId: DoorId;
  categoryLabel: string;
}

export const RECENT_PROJECT_REFS: RecentProjectRef[] = [
  { projectId: 'google-review-automation', categoryId: 'automation', categoryLabel: 'Automation' },
  { projectId: 'agri-genius', categoryId: 'fullstack', categoryLabel: 'Full Stack & AI' },
  { projectId: 'catalyst-digi-work', categoryId: 'fullstack', categoryLabel: 'Full Stack & AI' },
];

export interface ProjectCard {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  tags: string[];
  highlightNote: string;
  mockupVariant: 'agri' | 'reviews' | 'catalyst' | 'vrishanksoft' | 'figma' | 'creative';
  accentGradient: string;
  metrics?: { label: string; value: string }[];
}

export interface DoorCategory {
  id: DoorId;
  navLabel: string;
  plateLabel: string;
  plateLines: [string, string?];
  doorColor: string;
  doorHighlight: string;
  glowColor: string;
  introEyebrow: string;
  introTitle: string;
  introSummary: string;
  projects: ProjectCard[];
}

export interface StoryEntry {
  id: string;
  year: string;
  period: string;
  role: string;
  organization: string;
  bullets: string[];
  accentColor: string;
}

export const PROFILE = {
  fullName: 'Thejas B. J.',
  shortName: 'Thejas',
  brandMark: 'Thejas BJ',
  location: 'Bengaluru, Karnataka',
  timezone: 'Asia/Kolkata',
  phone: '+91 8217464429',
  email: 'thejasbj666@gmail.com',
  linkedin: 'https://linkedin.com/in/thejasbj',
  github: 'https://github.com/ThejasBJ123',
  statusBadge: 'B.E. ISE 2026 · Python & Django Full Stack',
  footerStatus: 'OPEN TO SOFTWARE, PYTHON/DJANGO & CREATIVE ROLES',
  education: {
    degree: 'B.E. — Information Science and Engineering',
    college: 'Rajeev Institute of Technology, VTU',
    year: '2026',
    cgpa: '8.2 / 10',
  },
  educationHistory: [
    {
      level: 'B.E. — Information Science and Engineering',
      institution: 'Rajeev Institute of Technology, VTU',
      year: '2026',
      score: 'CGPA: 8.2 / 10',
    },
    {
      level: 'PUC — Science',
      institution: "Achiever's PU College",
      year: '2022',
      score: '80.83%',
    },
    {
      level: 'SSLC',
      institution: 'Pioneer Public School',
      year: '2020',
      score: '85.92%',
    },
  ],
  objective:
    'Information Science and Engineering graduate (8.2 CGPA) skilled in Python, Django, REST APIs, MySQL, and frontend web development. Focused on building reliable full-stack applications, AI-powered solutions, and thoughtful visual experiences.',
  spiralRoles: [
    'Python Developer',
    'Django Full Stack',
    'UI/UX Designer',
    'Graphic Designer',
    'Video Editor',
  ],
  certifications: [
    'Finishing School for Employability — Infosys Foundation & ICT Academy',
    'Selected for KSCST SPP 2025–26 — Agri-Genius AI',
  ],
  abilityGroups: [
    {
      title: 'Programming & Backend',
      items: ['Python', 'Django', 'REST APIs', 'JavaScript (Basics)', 'OOP', 'JSON'],
    },
    {
      title: 'Frontend, DB & Tools',
      items: ['HTML5', 'CSS3', 'MySQL', 'SQL', 'Git', 'GitHub', 'VS Code', 'Antigravity', 'Postman'],
    },
    {
      title: 'UI/UX, Design & Video',
      items: ['Figma', 'Canva', 'Adobe Express', 'Adobe Illustrator', 'Adobe Premiere Pro'],
    },
    {
      title: 'Technical Expertise',
      items: [
        'Exception Handling',
        'CRUD & SQL Joins',
        'API Integration',
        'Debugging & Logic',
      ],
    },
  ],
};

export const DOORS: DoorCategory[] = [
  {
    id: 'fullstack',
    navLabel: 'Full Stack & AI',
    plateLabel: 'FULL STACK & AI',
    plateLines: ['FULL STACK', '& AI'],
    doorColor: '#14233C',
    doorHighlight: '#21375B',
    glowColor: 'rgba(130, 175, 255, 0.28)',
    introEyebrow: 'PYTHON · DJANGO · AI · FULL STACK',
    introTitle: 'Full Stack & AI Engineering',
    introSummary:
      'Building Python and Django full-stack web apps, REST APIs, MySQL backends, and AI-driven platforms like Agri-Genius AI.',
    projects: [
      {
        id: 'agri-genius',
        eyebrow: 'KSCST SPP 2025–26 · SMART AGRICULTURE PLATFORM',
        title: 'Agri-Genius AI',
        subtitle: 'Smart Agriculture Platform · Full Stack & AI',
        description:
          'Developed a smart agriculture platform for crop prediction and plant disease detection using Python, Django, OpenCV, and Generative AI—complete with weather updates and an AI-powered chatbot backed by MySQL.',
        role: 'Application Development & AI Integration',
        tags: ['Python', 'Django', 'OpenCV', 'Generative AI', 'MySQL'],
        highlightNote: 'Selected for KSCST SPP 2025–26',
        mockupVariant: 'agri',
        accentGradient: 'from-emerald-900 via-teal-900 to-slate-900',
        metrics: [
          { label: 'Program', value: 'KSCST SPP 2025–26' },
          { label: 'Backend', value: 'Python · Django' },
          { label: 'AI / Vision', value: 'OpenCV · GenAI' },
        ],
      },
      {
        id: 'catalyst-digi-work',
        eyebrow: 'INTERNSHIP · FEB 2026 – JUL 2026',
        title: 'Catalyst Digi',
        subtitle: 'Assistant Python Full Stack Developer Intern',
        description:
          'Worked on Python-based application development and backend logic—exploring REST API integration, database operations, JSON handling, and full-stack development workflows.',
        role: 'Assistant Python Full Stack Developer Intern',
        tags: ['Python', 'Django', 'REST APIs', 'MySQL', 'Git & GitHub'],
        highlightNote: 'Backend application logic & API integration workflows',
        mockupVariant: 'catalyst',
        accentGradient: 'from-slate-900 via-indigo-950 to-slate-900',
        metrics: [
          { label: 'Period', value: 'Feb – Jul 2026' },
          { label: 'Core', value: 'Python & APIs' },
          { label: 'Tools', value: 'Postman · Git' },
        ],
      },
    ],
  },
  {
    id: 'automation',
    navLabel: 'Automation',
    plateLabel: 'AUTOMATION & APIs',
    plateLines: ['AUTOMATION', '& APIs'],
    doorColor: '#311E30',
    doorHighlight: '#4A2E48',
    glowColor: 'rgba(196, 138, 200, 0.25)',
    introEyebrow: 'PYTHON · DJANGO · REST APIS · MYSQL',
    introTitle: 'Automation & Backend Systems',
    introSummary:
      'Automating customer workflows with Python, Django, REST APIs, and structured MySQL database operations.',
    projects: [
      {
        id: 'google-review-automation',
        eyebrow: 'API AUTOMATION · FULL STACK',
        title: 'Google Review Management Automation',
        subtitle: 'Python & Django Automation System',
        description:
          'Developed a Python and Django-based system to automate Google review management—integrating REST APIs to fetch, manage, and process customer reviews while reducing manual work.',
        role: 'Backend & Automation Developer',
        tags: ['Python', 'Django', 'REST APIs', 'MySQL', 'JavaScript'],
        highlightNote: 'Automated review fetching, processing & data management',
        mockupVariant: 'reviews',
        accentGradient: 'from-purple-950 via-fuchsia-950 to-slate-900',
        metrics: [
          { label: 'Backend', value: 'Python · Django' },
          { label: 'Data', value: 'REST APIs · MySQL' },
          { label: 'Frontend', value: 'HTML · CSS · JS' },
        ],
      },
      {
        id: 'vrishanksoft-internship',
        eyebrow: 'INTERNSHIP · AUG 2025 – DEC 2025',
        title: 'VrishankSoft Full Stack',
        subtitle: 'Full Stack Development Intern',
        description:
          'Developed web application components using HTML, CSS, PHP, and MySQL—gaining hands-on experience across frontend layouts, backend integration, and SQL CRUD operations.',
        role: 'Full Stack Development Intern',
        tags: ['HTML', 'CSS', 'PHP', 'MySQL'],
        highlightNote: 'Frontend & backend web application components',
        mockupVariant: 'vrishanksoft',
        accentGradient: 'from-zinc-900 via-purple-950 to-neutral-900',
        metrics: [
          { label: 'Frontend', value: 'HTML5 · CSS3' },
          { label: 'Backend', value: 'PHP · MySQL' },
          { label: 'Period', value: 'Aug – Dec 2025' },
        ],
      },
    ],
  },
  {
    id: 'uiux',
    navLabel: 'UI/UX Design',
    plateLabel: 'UI/UX DESIGN',
    plateLines: ['UI/UX', 'DESIGN'],
    doorColor: '#5D6E58',
    doorHighlight: '#73876D',
    glowColor: 'rgba(155, 194, 146, 0.28)',
    introEyebrow: 'FIGMA · HTML5 · CSS3 · JAVASCRIPT',
    introTitle: 'UI/UX & Interface Design',
    introSummary:
      'Designing intuitive wireframes and user flows in Figma and translating them into responsive HTML5, CSS3, and JavaScript interfaces.',
    projects: [
      {
        id: 'figma-product-systems',
        eyebrow: 'FIGMA · RESPONSIVE WEB INTERFACES',
        title: 'Interface & Application UI',
        subtitle: 'Agri-Genius AI & Review Dashboards',
        description:
          'Crafted clean frontend layouts and user workflows in Figma and HTML5/CSS3/JavaScript across AI agriculture and automated customer review platforms.',
        role: 'UI/UX & Frontend Designer',
        tags: ['Figma', 'HTML5', 'CSS3', 'JavaScript'],
        highlightNote: 'Focused on clean usability, responsiveness & visual clarity',
        mockupVariant: 'figma',
        accentGradient: 'from-emerald-950 via-stone-900 to-zinc-900',
        metrics: [
          { label: 'Design', value: 'Figma' },
          { label: 'Build', value: 'HTML5 · CSS3' },
          { label: 'Logic', value: 'JavaScript' },
        ],
      },
    ],
  },
  {
    id: 'creative',
    navLabel: 'Creative Studio',
    plateLabel: 'CREATIVE STUDIO',
    plateLines: ['CREATIVE', 'STUDIO'],
    doorColor: '#9A4D28',
    doorHighlight: '#B86136',
    glowColor: 'rgba(236, 149, 98, 0.28)',
    introEyebrow: 'GRAPHIC DESIGN · VIDEO EDITING',
    introTitle: 'Creative & Visual Studio',
    introSummary:
      'Blending software engineering with visual creativity—designing graphics in Adobe Illustrator, Adobe Express & Canva and editing videos in Adobe Premiere Pro.',
    projects: [
      {
        id: 'visual-storytelling',
        eyebrow: 'DESIGN & MOTION SUITE',
        title: 'Graphic Design & Video',
        subtitle: 'Visual Identity · Video Editing',
        description:
          'Creating engaging visual designs, brand graphics, and edited video content using Adobe Illustrator, Canva, Adobe Express, and Adobe Premiere Pro.',
        role: 'Graphic Designer & Video Editor',
        tags: ['Adobe Illustrator', 'Adobe Premiere Pro', 'Adobe Express', 'Canva'],
        highlightNote: 'Creative visual craft paired with engineering precision',
        mockupVariant: 'creative',
        accentGradient: 'from-amber-950 via-orange-950 to-stone-900',
        metrics: [
          { label: 'Vector', value: 'Illustrator' },
          { label: 'Video', value: 'Premiere Pro' },
          { label: 'Design', value: 'Express · Canva' },
        ],
      },
    ],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  highlight?: boolean;
  tiltClass: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Research',
    description:
      'Analyzing user needs, core domain problems, and selecting the right Python, Django, SQL, and AI architecture.',
    highlight: true,
    tiltClass: '-rotate-[2.5deg]',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Structuring clean MySQL schemas, REST API contracts, and crafting intuitive wireframes in Figma.',
    highlight: false,
    tiltClass: 'rotate-[2deg]',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'Building reliable backend logic in Python & Django, testing endpoints in Postman, and crafting HTML5/CSS3/JS frontends.',
    highlight: false,
    tiltClass: '-rotate-[1.8deg]',
  },
  {
    number: '04',
    title: 'Deploy',
    description:
      'Debugging edge cases, managing versions cleanly with Git & GitHub, and shipping polished production builds.',
    highlight: true,
    tiltClass: 'rotate-[2.2deg]',
  },
];

export const STORY_TIMELINE: StoryEntry[] = [
  {
    id: 'catalyst-digi',
    year: '2026',
    period: 'FEB 2026 — JUL 2026',
    role: 'Assistant Python Full Stack Developer Intern',
    organization: 'Catalyst Digi',
    bullets: [
      'Worked on Python-based application development and backend logic.',
      'Explored REST API integration, database operations, and application development workflows.',
    ],
    accentColor: '#16263E',
  },
  {
    id: 'agri-genius-milestone',
    year: '2026',
    period: '2025 — 2026',
    role: 'Agri-Genius AI & KSCST SPP 2025–26',
    organization: 'Smart Agriculture Platform · Python, Django, OpenCV & GenAI',
    bullets: [
      'Developed a smart agriculture platform for crop prediction, plant disease detection, weather updates, and an AI chatbot.',
      'Selected for KSCST SPP 2025–26 for Agri-Genius AI.',
    ],
    accentColor: '#5D6E58',
  },
  {
    id: 'vrishanksoft',
    year: '2025',
    period: 'AUG 2025 — DEC 2025',
    role: 'Full Stack Development Intern',
    organization: 'VrishankSoft',
    bullets: [
      'Developed web application components using HTML, CSS, PHP, and MySQL.',
      'Worked across both frontend interfaces and backend database integration.',
    ],
    accentColor: '#311E30',
  },
  {
    id: 'rit-vtu',
    year: '2026',
    period: '2020 — 2026',
    role: 'B.E. in Information Science & Engineering',
    organization: 'Rajeev Institute of Technology, VTU · 8.2 CGPA',
    bullets: [
      'B.E. ISE (2026, 8.2/10 CGPA) following PUC Science at Achiever’s PU College (2022, 80.83%) and SSLC at Pioneer Public School (2020, 85.92%).',
      'Completed Finishing School for Employability — Infosys Foundation & ICT Academy.',
    ],
    accentColor: '#9A4D28',
  },
];

export const HIRE_STEPS = [
  {
    key: 'need',
    question: 'What are you looking to collaborate on?',
    options: [
      'Full-Time / Junior Python or Django Developer Role',
      'Python / Django Full Stack Web Application',
      'REST API & Workflow Automation (Python)',
      'UI/UX Design in Figma',
      'Graphic Design or Video Editing',
      'General Inquiry / Networking',
    ],
  },
  {
    key: 'timeline',
    question: 'When would you like to get started?',
    options: ['Immediately', 'Within 2–4 weeks', '1–2 months', 'Flexible / Exploring'],
  },
  {
    key: 'scope',
    question: 'What kind of engagement is this?',
    options: [
      'Full-time opportunity (Bengaluru / Remote)',
      'Internship / Apprenticeship',
      'Freelance / Project-based build',
      'Creative / Design collaboration',
    ],
  },
  {
    key: 'audience',
    question: 'Who are you reaching out on behalf of?',
    options: [
      'A technology company / hiring team',
      'A startup or product team',
      'An agency or studio',
      'A personal or academic project',
    ],
  },
] as const;
