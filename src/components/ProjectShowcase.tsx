import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CloudSun,
  Film,
  Layers,
  Sparkles,
} from 'lucide-react';
import { DOORS, DoorId, ProjectCard } from '../data/portfolioData';

interface ProjectShowcaseProps {
  categoryId: DoorId;
  darkRoom: boolean;
  onBackHome: () => void;
  onSelectCategory: (doorId: DoorId) => void;
  onOpenHire: () => void;
}

function StageVisualPanel({
  project,
  darkRoom,
}: {
  project: ProjectCard;
  darkRoom: boolean;
}) {
  const frameBg = darkRoom
    ? 'bg-[#101211] border-white/10'
    : 'bg-[#161817] border-black/15 shadow-inner';

  if (project.mockupVariant === 'agri') {
    return (
      <div
        className={`relative h-[310px] sm:h-[340px] w-full overflow-hidden rounded-[22px] border flex items-center justify-center p-6 ${frameBg}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(34,197,94,0.22) 0%, transparent 60%)',
          }}
        />

        {/* Weather Pill */}
        <div className="absolute top-6 right-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-white">
          <CloudSun className="h-3.5 w-3.5 text-amber-300" />
          <span>28°C · Clear</span>
        </div>

        {/* AI Bounding Box + Animated Laser Scan Line */}
        <div className="relative z-10 h-44 w-48 sm:h-48 sm:w-52 rounded-2xl border border-emerald-400/55 bg-emerald-500/[0.06] flex items-center justify-center overflow-hidden shadow-[0_0_40px_rgba(34,197,94,0.18)]">
          {/* Corner Brackets */}
          <span className="absolute top-2 left-2 h-4 w-4 border-t-2 border-l-2 border-emerald-400" />
          <span className="absolute top-2 right-2 h-4 w-4 border-t-2 border-r-2 border-emerald-400" />
          <span className="absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-emerald-400" />
          <span className="absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-emerald-400" />

          {/* Botanical Leaf SVG */}
          <svg viewBox="0 0 80 80" className="h-28 w-28 text-emerald-400" fill="none">
            <path
              d="M40 68C40 68 18 53 18 30C18 17 29 10 40 10C51 10 62 17 62 30C62 53 40 68 40 68Z"
              fill="rgba(34,197,94,0.3)"
              stroke="currentColor"
              strokeWidth="2.2"
            />
            <path d="M40 63V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path
              d="M40 32L27 24M40 42L53 33M40 52L29 44"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>

          {/* Animated Laser Scan */}
          <span
            aria-hidden="true"
            className="animate-leaf-scan pointer-events-none absolute left-2 right-2 h-[2px] bg-emerald-300 shadow-[0_0_12px_#6ee7b7]"
          />

          <span className="absolute top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-500/25 border border-emerald-400/50 px-2.5 py-0.5 text-[10px] font-mono-tech font-semibold text-emerald-200">
            Healthy · 96%
          </span>
        </div>

        {/* AI Guidance Toast */}
        <div className="absolute bottom-5 left-5 z-20 flex items-center gap-2.5 rounded-xl border border-white/15 bg-black/65 backdrop-blur-md px-3.5 py-2.5 text-[11px] text-white/90 max-w-[230px] shadow-xl">
          <Sparkles className="h-4 w-4 text-emerald-300 shrink-0" />
          <span>Crop status optimal. Next irrigation in 48 hrs.</span>
        </div>
      </div>
    );
  }

  if (project.mockupVariant === 'reviews') {
    return (
      <div
        className={`relative h-[310px] sm:h-[340px] w-full overflow-hidden rounded-[22px] border flex flex-col justify-center p-6 sm:p-8 gap-3.5 ${frameBg}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(225,11,39,0.22) 0%, transparent 65%)',
          }}
        />
        {[
          { step: '01', name: 'Google Reviews API Sync', status: 'Automated', tone: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30' },
          { step: '02', name: 'Django REST Processing', status: 'Live Pipeline', tone: 'text-rose-300 bg-rose-500/15 border-rose-400/30' },
          { step: '03', name: 'MySQL Review Storage', status: 'Synced', tone: 'text-sky-300 bg-sky-500/15 border-sky-400/30' },
        ].map((item) => (
          <div
            key={item.step}
            className="relative z-10 flex items-center justify-between gap-4 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-[11px] text-[#e10b27] font-semibold">
                {item.step}
              </span>
              <span className="text-xs sm:text-sm font-medium text-white/90">{item.name}</span>
            </div>
            <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono-tech ${item.tone}`}>
              {item.status}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (project.mockupVariant === 'catalyst' || project.mockupVariant === 'vrishanksoft') {
    return (
      <div
        className={`relative h-[310px] sm:h-[340px] w-full overflow-hidden rounded-[22px] border flex items-center justify-center p-6 ${frameBg}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
        <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-5 w-full max-w-md">
          <div className="flex flex-col gap-3">
            <span className="rounded-lg border border-white/15 bg-white/6 px-3 py-2 text-[11px] font-mono-tech text-white/80 text-center">
              {project.mockupVariant === 'catalyst' ? 'Client' : 'HTML5 / CSS3'}
            </span>
            <span className="rounded-lg border border-white/15 bg-white/6 px-3 py-2 text-[11px] font-mono-tech text-white/80 text-center">
              {project.mockupVariant === 'catalyst' ? 'Postman' : 'Frontend UI'}
            </span>
          </div>

          <span className="h-[2px] w-8 bg-gradient-to-r from-white/20 to-[#e10b27]" />

          <div className="rounded-2xl border border-[#e10b27]/50 bg-[#1b191a] px-4 py-5 text-center shadow-[0_0_30px_rgba(225,11,39,0.2)]">
            <div className="flex justify-center gap-1.5 mb-2">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <p className="font-mono-tech text-xs font-bold text-white">
              {project.mockupVariant === 'catalyst' ? 'Django API' : 'PHP Backend'}
            </p>
            <p className="mt-1 text-[10px] text-white/55">CRUD &amp; Logic</p>
          </div>

          <span className="h-[2px] w-8 bg-gradient-to-r from-[#e10b27] to-white/20" />

          <div className="flex flex-col gap-3">
            <span className="rounded-lg border border-white/15 bg-white/6 px-3 py-2 text-[11px] font-mono-tech text-white/80 text-center">
              MySQL
            </span>
            <span className="rounded-lg border border-white/15 bg-white/6 px-3 py-2 text-[11px] font-mono-tech text-white/80 text-center">
              {project.mockupVariant === 'catalyst' ? 'Git / GitHub' : 'SQL Joins'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative h-[310px] sm:h-[340px] w-full overflow-hidden rounded-[22px] border flex flex-col items-center justify-center p-8 text-center ${frameBg}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            project.mockupVariant === 'figma'
              ? 'radial-gradient(circle at 50% 45%, rgba(93,110,88,0.28) 0%, transparent 65%)'
              : 'radial-gradient(circle at 50% 45%, rgba(225,11,39,0.24) 0%, transparent 65%)',
        }}
      />
      <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/8 text-white mb-4">
        {project.mockupVariant === 'figma' ? (
          <Layers className="h-8 w-8 text-emerald-300" />
        ) : (
          <Film className="h-8 w-8 text-[#ff4d63]" />
        )}
      </div>
      <p className="relative z-10 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/55">
        {project.mockupVariant === 'figma' ? 'UI/UX Workspace' : 'Creative Suite'}
      </p>
      <div className="relative z-10 mt-4 flex flex-wrap justify-center gap-2 max-w-sm">
        {project.tags.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-white/15 bg-white/6 px-3 py-1 text-xs font-medium text-white/85"
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Unified One-by-One Interactive Project Swapper Stage across all 4 discipline pages,
 * supporting both Warm Plaster (Light) and Matte Charcoal (Dark) themes.
 */
export function ProjectShowcase({
  categoryId,
  darkRoom,
  onBackHome,
  onSelectCategory,
  onOpenHire,
}: ProjectShowcaseProps) {
  const activeGroup = DOORS.find((d) => d.id === categoryId) ?? DOORS[0];
  const [activeIndex, setActiveIndex] = useState(0);

  // Reset to first project when switching category page
  useEffect(() => {
    setActiveIndex(0);
  }, [categoryId]);

  const projects = activeGroup.projects;
  const total = projects.length;
  const safeIndex = activeIndex % total;
  const currentProject = projects[safeIndex];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  // Keyboard arrow navigation
  useEffect(() => {
    if (total <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % total);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + total) % total);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [total]);

  return (
    <section className="relative z-10 min-h-[78vh] pt-24 pb-20 px-4 sm:px-8 overflow-hidden">
      {/* Dual-theme architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: darkRoom
            ? 'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(23,22,22,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,22,22,0.045) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Back to Home pill */}
        <button
          type="button"
          onClick={onBackHome}
          className={`mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-300 hover:-translate-x-0.5 cursor-pointer ${
            darkRoom
              ? 'border-white/15 bg-white/6 text-[#f2efea] hover:bg-white/12'
              : 'border-black/14 bg-white/75 text-[#171616] hover:bg-white'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>

        {/* Sub-header Row + Single-Line Discipline Switcher Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {activeGroup.introEyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mt-1">
              {activeGroup.introTitle}
            </h1>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-2">
            {DOORS.map((item) => {
              const active = item.id === activeGroup.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCategory(item.id)}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-[#e10b27] text-white shadow-[0_6px_20px_rgba(225,11,39,0.35)]'
                      : darkRoom
                        ? 'border border-white/15 bg-white/[0.04] text-[#f2efea]/80 hover:bg-white/12'
                        : 'border border-black/12 bg-white/75 text-[#171616]/80 hover:bg-white'
                  }`}
                >
                  {item.navLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Full-Width Active Project Stage */}
        <div
          className={`relative rounded-[28px] border p-6 sm:p-10 transition-colors duration-500 ${
            darkRoom
              ? 'bg-[#1b1a1a] border-white/12 text-[#f2efea] shadow-[0_28px_65px_rgba(0,0,0,0.48)]'
              : 'bg-[#fbf9f5] border-black/10 text-[#171616] shadow-[0_24px_60px_rgba(0,0,0,0.09)]'
          }`}
        >
          {/* Top-right One-by-One Swapper Control */}
          {total > 1 && (
            <div
              className={`mb-6 sm:mb-0 sm:absolute sm:top-6 sm:right-6 z-20 inline-flex items-center gap-2 rounded-full border px-2 py-1 text-xs font-mono-tech ${
                darkRoom
                  ? 'border-white/15 bg-white/[0.05] text-white/85'
                  : 'border-black/12 bg-[#efece8] text-[#171616]/85'
              }`}
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/15 transition cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="px-1 font-semibold">
                {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/15 transition cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Animated Swapping Stage Content */}
          <div
            key={currentProject.id}
            className="animate-swap-in grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            {/* Left Info Column */}
            <div className="lg:col-span-6 space-y-5">
              <span className="block font-display text-5xl sm:text-6xl font-extrabold leading-none text-[#e10b27]">
                {String(safeIndex + 1).padStart(2, '0')}
              </span>

              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {currentProject.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{currentProject.subtitle}</p>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed opacity-85">
                {currentProject.description}
              </p>

              {/* Highlight Metrics Row */}
              {currentProject.metrics && (
                <div className="flex flex-wrap gap-2">
                  {currentProject.metrics.map((m) => (
                    <span
                      key={m.label}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        darkRoom
                          ? 'border-white/15 bg-white/[0.04] text-white/90'
                          : 'border-black/12 bg-[#efece8] text-[#171616]'
                      }`}
                    >
                      {m.value}
                    </span>
                  ))}
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {currentProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      darkRoom
                        ? 'border-white/12 bg-white/[0.03] text-white/70'
                        : 'border-black/10 bg-white text-[#6c6863]'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenHire}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#e10b27] hover:bg-[#c80821] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_25px_rgba(225,11,39,0.35)] transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                >
                  <span>Discuss this project</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right Rich Visual Panel */}
            <div className="lg:col-span-6 lg:pt-6">
              <StageVisualPanel project={currentProject} darkRoom={darkRoom} />
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Project Selector Strip */}
        {total > 1 && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.map((proj, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative overflow-hidden rounded-2xl border px-5 py-4 text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? darkRoom
                        ? 'bg-[#1f1e1e] border-white/20 text-white'
                        : 'bg-white border-black/18 text-[#171616] shadow-md'
                      : darkRoom
                        ? 'bg-white/[0.03] border-white/10 text-white/55 hover:bg-white/[0.07] hover:text-white/85'
                        : 'bg-[#efece8]/70 border-black/10 text-[#6c6863] hover:bg-white hover:text-[#171616]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
                    <span className={`font-mono-tech font-bold ${isActive ? 'text-[#e10b27]' : ''}`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="opacity-40">·</span>
                    <span className="font-semibold truncate">{proj.title}</span>
                    <span className="hidden md:inline opacity-60 truncate">— {proj.subtitle}</span>
                  </div>

                  {/* Active Crimson Bottom Progress Bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[3px] transition-all duration-500 ${
                      isActive ? 'bg-[#e10b27] opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
