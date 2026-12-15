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
  { projectId: 'agri-genius', categoryId: 'fullstack', categoryLabel: 'Full Stack & AI' },
  { projectId: 'google-review-automation', categoryId: 'automation', categoryLabel: 'Automation' },
  { projectId: 'kaizentrix-work', categoryId: 'fullstack', categoryLabel: 'Full Stack & AI' },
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
  mockupVariant: 'agri' | 'reviews' | 'kaizentrix' | 'uipath' | 'figma' | 'creative';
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
  statusBadge: 'ISE Graduate · Open to Work',
  footerStatus: 'OPEN TO SOFTWARE, AI & CREATIVE ROLES',
  education: {
    degree: 'B.E. — Information Science and Engineering',
    college: 'Rajeev Institute of Technology, Hassan',
    year: '2026',
    cgpa: '8.2 / 10',
  },
  objective:
    'Motivated Information Science and Engineering graduate with an 8.2 CGPA and foundation in Python, SQL, web development, and software application development. Passionate about building reliable software, AI-driven workflows, and thoughtful visual experiences.',
  spiralRoles: [
    'Python Developer',
    'Full Stack Intern',
    'UI/UX Designer',
    'Graphic Designer',
    'Video Editor',
  ],
  certifications: [
    'UiPath Certified Professional Automation Developer Associate',
    'Finishing School for Employability — Infosys Foundation & ICT Academy',
  ],
  abilityGroups: [
    {
      title: 'Programming & Backend',
      items: ['Python', 'Object-Oriented Programming (OOP)', 'SQL', 'MySQL', 'APIs & Automation'],
    },
    {
      title: 'Web & Dev Workflow',
      items: ['HTML', 'CSS', 'Git', 'GitHub', 'VS Code', 'Antigravity'],
    },
    {
      title: 'UI/UX, Design & Video',
      items: ['Figma (UI/UX)', 'Adobe Illustrator', 'Adobe Express', 'Canva', 'Adobe Premiere Pro'],
    },
    {
      title: 'Core Strengths',
      items: ['Creativity', 'Attention to Detail', 'Time Management', 'Problem Solving'],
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
    introEyebrow: 'PYTHON · AI · WEB DEVELOPMENT',
    introTitle: 'Full Stack & AI Engineering',
    introSummary:
      'From smart agriculture AI funded by ART-Park, IISc Bengaluru to production full-stack internship work in Python, HTML/CSS, and MySQL.',
    projects: [
      {
        id: 'agri-genius',
        eyebrow: 'KSCST SPP 2025–26 · IISc ART-PARK FUNDED',
        title: 'Agri-Genius AI',
        subtitle: 'Smart Agriculture Platform · Team Project',
        description:
          'Developed an AI-powered agriculture platform uniting crop prediction, plant disease detection via OpenCV, live weather updates, and an interactive Generative AI chatbot backed by PHP & MySQL.',
        role: 'Frontend Design & Project Planning',
        tags: ['Python', 'OpenCV', 'Generative AI', 'PHP & MySQL'],
        highlightNote: 'Research paper published in IJRASET · Funded by ART-Park, IISc Bengaluru',
        mockupVariant: 'agri',
        accentGradient: 'from-emerald-900 via-teal-900 to-slate-900',
        metrics: [
          { label: 'Program', value: 'KSCST SPP 2025–26' },
          { label: 'Funding', value: 'ART-Park, IISc' },
          { label: 'Publication', value: 'IJRASET Paper' },
        ],
      },
      {
        id: 'kaizentrix-work',
        eyebrow: 'CURRENT INTERNSHIP · PRESENT',
        title: 'Kaizentrix Global Solutions',
        subtitle: 'Python Full Stack Intern · Bengaluru',
        description:
          'Contributing to Python full-stack development projects—implementing application features, integrating relational databases, and collaborating with Git and GitHub workflows.',
        role: 'Python Full Stack Intern',
        tags: ['Python', 'OOP', 'Databases', 'Git & GitHub'],
        highlightNote: 'Building application logic & database-backed features',
        mockupVariant: 'kaizentrix',
        accentGradient: 'from-slate-900 via-indigo-950 to-slate-900',
        metrics: [
          { label: 'Stack', value: 'Python + SQL' },
          { label: 'VCS', value: 'Git / GitHub' },
          { label: 'Status', value: 'Present' },
        ],
      },
    ],
  },
  {
    id: 'automation',
    navLabel: 'Automation',
    plateLabel: 'AUTOMATION & SQL',
    plateLines: ['AUTOMATION', '& SQL'],
    doorColor: '#311E30',
    doorHighlight: '#4A2E48',
    glowColor: 'rgba(196, 138, 200, 0.25)',
    introEyebrow: 'UIPATH CERTIFIED · APIS · PYTHON',
    introTitle: 'Automation & Backend Systems',
    introSummary:
      'Automating repetitive workflows with Python APIs, UiPath certification training, and clean MySQL database operations.',
    projects: [
      {
        id: 'google-review-automation',
        eyebrow: 'API AUTOMATION · TEAM PROJECT',
        title: 'Google Review Automation',
        subtitle: 'Customer Review Management System',
        description:
          'Built an automated workflow to fetch, organize, and manage Google customer reviews via Python and APIs—cutting down manual effort while providing a structured frontend dashboard.',
        role: 'Frontend Design & Project Planning',
        tags: ['Python', 'REST APIs', 'Automation', 'Frontend UI'],
        highlightNote: 'Streamlined review operations with automated pipelines',
        mockupVariant: 'reviews',
        accentGradient: 'from-purple-950 via-fuchsia-950 to-slate-900',
        metrics: [
          { label: 'Core', value: 'Python + APIs' },
          { label: 'Focus', value: 'Workflow Automation' },
          { label: 'My Role', value: 'UI & Planning' },
        ],
      },
      {
        id: 'uipath-sql-foundation',
        eyebrow: 'CERTIFIED AUTOMATION & DATA',
        title: 'UiPath & SQL Foundations',
        subtitle: 'Automation Developer · MySQL',
        description:
          'Certified UiPath Automation Developer Associate paired with hands-on SQL/MySQL database integration from full-stack training at VrishankSoft (Aug – Dec 2025).',
        role: 'Certified Developer & Intern',
        tags: ['UiPath Associate', 'SQL & MySQL', 'HTML & CSS', 'Backend Integration'],
        highlightNote: 'UiPath Certified Professional + Infosys ICT Academy Graduate',
        mockupVariant: 'uipath',
        accentGradient: 'from-zinc-900 via-purple-950 to-neutral-900',
        metrics: [
          { label: 'Cert', value: 'UiPath Associate' },
          { label: 'Data', value: 'SQL / MySQL' },
          { label: 'Internship', value: 'VrishankSoft' },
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
    introEyebrow: 'FIGMA · FRONTEND ARCHITECTURE',
    introTitle: 'UI/UX & Interface Design',
    introSummary:
      'Designing clear, human-centered interfaces in Figma and translating layouts into clean HTML & CSS experiences.',
    projects: [
      {
        id: 'figma-product-systems',
        eyebrow: 'FIGMA · PRODUCT INTERFACES',
        title: 'Interface & Planning Lead',
        subtitle: 'Agri-Genius AI & Review Dashboards',
        description:
          'Led frontend design and project planning across both flagship team projects—structuring user flows for farmers detecting crop diseases and businesses tracking automated review queues.',
        role: 'UI/UX & Frontend Designer',
        tags: ['Figma', 'HTML & CSS', 'User Flows', 'Project Planning'],
        highlightNote: 'Designed for clarity, accessibility & fast task completion',
        mockupVariant: 'figma',
        accentGradient: 'from-emerald-950 via-stone-900 to-zinc-900',
        metrics: [
          { label: 'Tool', value: 'Figma' },
          { label: 'Handoff', value: 'HTML / CSS' },
          { label: 'Projects', value: '2 Team Leads' },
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
      'Blending engineering discipline with visual storytelling—crafting graphics in Illustrator & Canva and editing dynamic videos in Adobe Premiere Pro.',
    projects: [
      {
        id: 'visual-storytelling',
        eyebrow: 'DESIGN & MOTION SUITE',
        title: 'Graphic Design & Video',
        subtitle: 'Visual Identity · Motion Storytelling',
        description:
          'Passionate about crafting eye-catching brand graphics, social layouts, and video edits—sharpening attention to detail, time management, and creative problem solving.',
        role: 'Graphic Designer & Video Editor',
        tags: ['Adobe Illustrator', 'Adobe Premiere Pro', 'Adobe Express', 'Canva'],
        highlightNote: 'Creative visual direction complementing full-stack engineering',
        mockupVariant: 'creative',
        accentGradient: 'from-amber-950 via-orange-950 to-stone-900',
        metrics: [
          { label: 'Vector', value: 'Illustrator' },
          { label: 'Video', value: 'Premiere Pro' },
          { label: 'Rapid', value: 'Express / Canva' },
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
      'Analyzing user needs, core domain problems, and selecting the right Python, SQL, and AI architecture.',
    highlight: true,
    tiltClass: '-rotate-[2.5deg]',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Structuring clean MySQL schemas, crafting intuitive wireframes in Figma, and planning responsive flows.',
    highlight: false,
    tiltClass: 'rotate-[2deg]',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'Building reliable backend logic, OpenCV/API automations, and crisp HTML/CSS & React frontends.',
    highlight: false,
    tiltClass: '-rotate-[1.8deg]',
  },
  {
    number: '04',
    title: 'Deploy',
    description:
      'Testing edge cases, managing releases cleanly with Git & GitHub, and shipping polished production builds.',
    highlight: true,
    tiltClass: 'rotate-[2.2deg]',
  },
];

export const STORY_TIMELINE: StoryEntry[] = [
  {
    id: 'kaizentrix',
    year: '2026',
    period: 'PRESENT',
    role: 'Python Full Stack Intern',
    organization: 'Kaizentrix Global Solutions Pvt. Ltd.',
    bullets: [
      'Working on Python full-stack development projects and building core application features.',
      'Integrating databases and programming logic while managing source code with Git and GitHub.',
    ],
    accentColor: '#16263E',
  },
  {
    id: 'agri-genius-milestone',
    year: '2026',
    period: '2025 — 2026',
    role: 'Agri-Genius AI · KSCST & IISc ART-Park',
    organization: 'Smart Agriculture Platform · IJRASET Published',
    bullets: [
      'Led frontend design and project planning for an AI agriculture platform (Python, OpenCV, Generative AI, PHP, MySQL).',
      'Selected for KSCST SPP 2025–26, received funding support from ART-Park, IISc Bengaluru, and published a research paper in IJRASET.',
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
      'Built responsive web interfaces using HTML and CSS.',
      'Gained practical experience in backend development, SQL/MySQL database integration, and application structure.',
    ],
    accentColor: '#311E30',
  },
  {
    id: 'rit-hassan',
    year: '2026',
    period: '2022 — 2026',
    role: 'B.E. in Information Science & Engineering',
    organization: 'Rajeev Institute of Technology, Hassan · 8.2 CGPA',
    bullets: [
      'Graduating in 2026 with an 8.2/10 CGPA and strong foundations in Python, OOP, SQL, and web development.',
      'Earned UiPath Certified Professional Automation Developer Associate & Infosys Foundation Finishing School certifications.',
    ],
    accentColor: '#9A4D28',
  },
];

export const HIRE_STEPS = [
  {
    key: 'need',
    question: 'What are you looking to collaborate on?',
    options: [
      'Full-Time / Junior Software Developer Role',
      'Python / Full Stack Web Application',
      'AI / Automation Workflow (Python / UiPath)',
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
