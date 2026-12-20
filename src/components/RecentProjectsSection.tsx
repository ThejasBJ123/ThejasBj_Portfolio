import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { DoorId } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface RecentProjectsSectionProps {
  darkRoom: boolean;
  onOpenCategoryPage: (doorId: DoorId) => void;
  onOpenHire: () => void;
}

interface FlipProjectSpec {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  backEyebrow: string;
  highlights: string[];
  tags: string[];
  categoryId: DoorId;
  accentTop?: boolean;
  variant: 'agri' | 'reviews' | 'catalyst';
}

const FLIP_PROJECTS: FlipProjectSpec[] = [
  {
    id: 'agri-genius',
    number: '01',
    title: 'Agri-Genius AI',
    subtitle: 'AI Crop Health Monitoring & Diagnosis · Full Stack',
    backEyebrow: 'TECH ARCHITECTURE',
    highlights: [
      'Crop prediction & OpenCV disease detection',
      'Weather updates & GenAI chatbot',
      'Selected for KSCST SPP 2025–26',
    ],
    tags: ['Python', 'Django', 'OpenCV', 'MySQL'],
    categoryId: 'fullstack',
    variant: 'agri',
  },
  {
    id: 'google-review-automation',
    number: '02',
    title: 'Google Review Automation',
    subtitle: 'Automated review ingestion & intelligent reply pipeline',
    backEyebrow: 'TECH ARCHITECTURE',
    highlights: [
      'Google API Sync & data ingestion',
      'Django REST Pipeline automation',
      'MySQL Storage & reduced manual work',
    ],
    tags: ['Python', 'Django', 'REST APIs', 'MySQL'],
    categoryId: 'automation',
    variant: 'reviews',
  },
  {
    id: 'catalyst-digi',
    number: '03',
    title: 'Catalyst Digi',
    subtitle: 'Assistant Python Full Stack Developer Intern',
    backEyebrow: 'INTERNSHIP HIGHLIGHTS',
    highlights: [
      'Python backend logic & app development',
      'REST API integration & JSON handling',
      'Database CRUD, Postman & Git workflows',
    ],
    tags: ['REST APIs', 'MySQL', 'Postman'],
    categoryId: 'fullstack',
    accentTop: true,
    variant: 'catalyst',
  },
];

const FILTER_PILLS: { id: 'all' | DoorId; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'fullstack', label: 'Full Stack & AI' },
  { id: 'automation', label: 'Automation' },
  { id: 'uiux', label: 'UI/UX' },
  { id: 'creative', label: 'Creative' },
];

function CardFrontVisual({ variant }: { variant: FlipProjectSpec['variant'] }) {
  if (variant === 'agri') {
    return (
      <div className="relative h-[205px] w-full overflow-hidden rounded-t-[23px] bg-[#0f1311] border-b border-white/8 flex items-center justify-center p-4">
        {/* Emerald ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 52% 52%, rgba(34,197,94,0.22) 0%, transparent 62%)',
          }}
        />
        {/* Mini App Window */}
        <div className="relative w-full max-w-[270px] h-[145px] rounded-xl border border-emerald-500/25 bg-[#151a17]/90 p-3 flex flex-col justify-between shadow-lg">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>

          <div className="relative flex-1 flex items-center justify-center">
            {/* Green AI Bounding Box */}
            <div className="relative h-20 w-24 rounded-lg border border-emerald-400/50 bg-emerald-500/5 flex items-center justify-center overflow-hidden">
              {/* Botanical Leaf SVG */}
              <svg viewBox="0 0 64 64" className="h-14 w-14 text-emerald-400" fill="none">
                <path
                  d="M32 54C32 54 14 42 14 24C14 14 24 8 32 8C40 8 50 14 50 24C50 42 32 54 32 54Z"
                  fill="rgba(34,197,94,0.28)"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path d="M32 50V14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path
                  d="M32 26L22 20M32 34L42 26M32 42L24 36"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              {/* Animated Laser Scan Line */}
              <span
                aria-hidden="true"
                className="animate-leaf-scan pointer-events-none absolute left-1 right-1 h-[2px] bg-emerald-300 shadow-[0_0_10px_#6ee7b7]"
              />
            </div>

            {/* Confidence Badge */}
            <span className="absolute -bottom-1 right-0 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 text-[10px] font-mono-tech font-medium text-emerald-300">
              Healthy · 96%
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'reviews') {
    return (
      <div className="relative h-[205px] w-full overflow-hidden rounded-t-[23px] bg-[#131116] border-b border-white/8 flex items-center justify-center p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(225,11,39,0.2) 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 w-full space-y-2.5">
          {[
            { label: 'Google API Sync', badge: 'Live', color: 'text-emerald-300 bg-emerald-500/15' },
            { label: 'Django REST Pipeline', badge: 'Active', color: 'text-rose-300 bg-rose-500/15' },
            { label: 'MySQL Auto-Storage', badge: 'Synced', color: 'text-sky-300 bg-sky-500/15' },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px]"
            >
              <span className="text-white/85 font-medium">{row.label}</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-mono-tech ${row.color}`}>
                {row.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[205px] w-full overflow-hidden rounded-t-[23px] bg-[#121213] border-b border-white/8 flex items-center justify-center p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Node Architecture Diagram */}
      <div className="relative z-10 flex items-center justify-center gap-3 w-full">
        <div className="flex flex-col gap-2">
          <span className="rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[9px] font-mono-tech text-white/65">
            Client
          </span>
          <span className="rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[9px] font-mono-tech text-white/65">
            Postman
          </span>
        </div>

        <span className="h-[1.5px] w-6 bg-gradient-to-r from-white/25 to-[#e10b27]/80" />

        <div className="rounded-xl border border-white/20 bg-[#1a1a1c] px-3 py-3 text-center shadow-lg">
          <div className="flex justify-center gap-1 mb-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <p className="font-mono-tech text-[10px] text-white/90 font-semibold">Django API</p>
        </div>

        <span className="h-[1.5px] w-6 bg-gradient-to-r from-[#e10b27]/80 to-white/25" />

        <div className="flex flex-col gap-2">
          <span className="rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[9px] font-mono-tech text-white/65">
            MySQL
          </span>
          <span className="rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[9px] font-mono-tech text-white/65">
            Git
          </span>
        </div>
      </div>
    </div>
  );
}

export function RecentProjectsSection({
  onOpenCategoryPage,
}: RecentProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.flip-showcase-item', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const toggleFlip = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-10 bg-[#141414] text-[#f2efea] py-24 sm:py-32 px-5 sm:px-10 overflow-hidden"
    >
      {/* Subtle dark architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60">
              <span className="h-2 w-2 rounded-full bg-[#e10b27]" />
              <span>SELECTED WORK · INTERACTIVE FLIP CARDS</span>
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Recent projects{' '}
              <span className="text-white/45 font-semibold text-2xl sm:text-4xl">(03)</span>
            </h2>
          </div>

          {/* Single-row Filter / Page Pills */}
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-2">
            {FILTER_PILLS.map((pill) => {
              const isAll = pill.id === 'all';
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => {
                    if (pill.id !== 'all') onOpenCategoryPage(pill.id);
                  }}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer ${
                    isAll
                      ? 'bg-[#e10b27] text-white shadow-[0_6px_20px_rgba(225,11,39,0.38)]'
                      : 'border border-white/15 bg-white/[0.04] text-white/80 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Interactive 3D Flip-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {FLIP_PROJECTS.map((project) => {
            const isFlipped = Boolean(flippedMap[project.id]);
            return (
              <div
                key={project.id}
                className="flip-showcase-item flip-card-stage h-[365px] cursor-pointer"
                data-flipped={isFlipped ? 'true' : 'false'}
                onClick={() => toggleFlip(project.id)}
              >
                <div className="flip-card-inner">
                  {/* ===== FRONT FACE ===== */}
                  <div
                    className={`flip-card-face rounded-[24px] border border-white/12 bg-[#1a1919] shadow-[0_24px_55px_rgba(0,0,0,0.45)] overflow-hidden flex flex-col justify-between ${
                      project.accentTop ? 'border-t-2 border-t-[#e10b27]' : ''
                    }`}
                  >
                    {/* Subtle "Hover to flip" badge */}
                    <span className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/55 backdrop-blur-md px-2.5 py-1 text-[10px] font-medium text-white/80">
                      <span>Hover to flip</span>
                      <RefreshCw className="h-2.5 w-2.5" />
                    </span>

                    <CardFrontVisual variant={project.variant} />

                    <div className="flex-1 p-5 sm:p-6 flex flex-col justify-center">
                      <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-tight text-white">
                        {project.number} · {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-white/60 leading-relaxed">
                        {project.subtitle}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-white/75"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* ===== BACK FACE (TECH ARCHITECTURE) ===== */}
                  <div className="flip-card-face flip-card-back rounded-[24px] border border-[#e10b27]/45 bg-[#1b1919] p-6 sm:p-7 flex flex-col justify-between shadow-[0_0_45px_rgba(225,11,39,0.22)]">
                    <div className="space-y-4">
                      <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e10b27]">
                        {project.backEyebrow}
                      </p>

                      <h3 className="font-display text-2xl font-bold tracking-tight leading-snug text-white">
                        {project.number} · {project.title}
                      </h3>

                      <ul className="space-y-2.5 text-xs sm:text-[13px] text-white/80">
                        {project.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#e10b27] shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCategoryPage(project.categoryId);
                      }}
                      className="group mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#e10b27] hover:bg-[#c80821] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_25px_rgba(225,11,39,0.35)] transition-all duration-300 cursor-pointer"
                    >
                      <span>Open Page</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
