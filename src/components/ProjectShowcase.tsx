import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { DOORS, DoorId, ProjectCard } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export type ProjectFilter = 'all' | DoorId;

interface ProjectShowcaseProps {
  selectedCategory: ProjectFilter;
  darkRoom: boolean;
  onSelectCategory: (filter: ProjectFilter) => void;
  onOpenHire: () => void;
}

function DeviceMockup({ project }: { project: ProjectCard }) {
  return (
    <div className="relative flex items-center justify-center py-2">
      <div className="w-full max-w-[460px] rounded-[20px] bg-[#1d1d1f] p-2.5 shadow-[0_28px_60px_rgba(0,0,0,0.28)] ring-1 ring-white/15 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-1 hover:scale-[1.015]">
        <div
          className={`relative overflow-hidden rounded-[14px] bg-gradient-to-br ${project.accentGradient} p-5 text-white min-h-[250px] flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono-tech text-[10px] tracking-wider uppercase text-white/60">
              {project.mockupVariant === 'agri'
                ? 'agri-genius.ai'
                : project.mockupVariant === 'reviews'
                  ? 'review-automation.py'
                  : project.mockupVariant === 'kaizentrix'
                    ? 'kaizentrix / python-stack'
                    : project.mockupVariant === 'uipath'
                      ? 'uipath · mysql'
                      : project.mockupVariant === 'figma'
                        ? 'figma.com / prototypes'
                        : 'premiere · illustrator'}
            </span>
          </div>

          <div className="my-4 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white/90">
              <CheckCircle2 className="h-3 w-3 text-emerald-300" />
              <span>{project.role}</span>
            </span>

            <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
              {project.title}
            </h4>

            {project.mockupVariant === 'agri' && (
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-lg bg-white/10 p-2.5 backdrop-blur-sm">
                  <p className="text-emerald-300 font-semibold">Crop &amp; Disease AI</p>
                  <p className="text-white/70 mt-0.5">Python + OpenCV scan</p>
                </div>
                <div className="rounded-lg bg-white/10 p-2.5 backdrop-blur-sm">
                  <p className="text-sky-300 font-semibold">Weather + Chatbot</p>
                  <p className="text-white/70 mt-0.5">GenAI + PHP / MySQL</p>
                </div>
              </div>
            )}

            {project.mockupVariant === 'reviews' && (
              <div className="space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between rounded-lg bg-white/10 px-3 py-2">
                  <span>Google Reviews Sync</span>
                  <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 text-emerald-300">
                    Automated
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white/10 px-3 py-2">
                  <span>API Response Pipeline</span>
                  <span className="rounded bg-purple-400/20 px-1.5 py-0.5 text-purple-200">
                    Python
                  </span>
                </div>
              </div>
            )}

            {project.mockupVariant !== 'agri' && project.mockupVariant !== 'reviews' && (
              <div className="grid grid-cols-3 gap-2">
                {project.metrics?.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg bg-white/10 p-2.5 backdrop-blur-sm text-center"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-white/60">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-white">{metric.value}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-[10px] text-white/65 border-t border-white/10 pt-2.5">
            <span>{project.tags.slice(0, 3).join(' · ')}</span>
            <span>Thejas BJ</span>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hidden sm:block absolute -bottom-3 left-1/2 -translate-x-1/2 h-5 w-20 rounded-b-lg bg-gradient-to-b from-[#c9c5be] to-[#9c978f] -z-10"
      />
    </div>
  );
}

export function ProjectShowcase({
  selectedCategory,
  darkRoom,
  onSelectCategory,
  onOpenHire,
}: ProjectShowcaseProps) {
  const containerRef = useRef<HTMLElement | null>(null);

  const activeGroup =
    selectedCategory === 'all' ? null : DOORS.find((d) => d.id === selectedCategory) ?? null;

  const visibleProjects =
    selectedCategory === 'all'
      ? DOORS.flatMap((d) => d.projects)
      : activeGroup?.projects ?? [];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.project-card-animate');
      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    }, container);

    return () => ctx.revert();
  }, [selectedCategory]);

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {activeGroup ? activeGroup.introEyebrow : 'FEATURED WORK · PROJECTS & EXPERIENCE'}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mt-1">
            {activeGroup ? activeGroup.introTitle : 'Work that speaks for itself'}
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
            {activeGroup
              ? activeGroup.introSummary
              : 'Explore full-stack AI platforms, Python & UiPath automations, Figma UI/UX systems, and creative design projects.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer ${
              selectedCategory === 'all'
                ? darkRoom
                  ? 'bg-[#f2efea] text-[#171616]'
                  : 'bg-[#171616] text-[#f2efea]'
                : darkRoom
                  ? 'bg-white/8 text-[#f2efea]/75 hover:bg-white/15'
                  : 'bg-black/6 text-[#171616]/75 hover:bg-black/12'
            }`}
          >
            All Work
          </button>

          {DOORS.map((item) => {
            const active = item.id === selectedCategory;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCategory(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer ${
                  active
                    ? darkRoom
                      ? 'bg-[#f2efea] text-[#171616]'
                      : 'bg-[#171616] text-[#f2efea]'
                    : darkRoom
                      ? 'bg-white/8 text-[#f2efea]/75 hover:bg-white/15'
                      : 'bg-black/6 text-[#171616]/75 hover:bg-black/12'
                }`}
              >
                {item.navLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-8">
        {visibleProjects.map((project, index) => (
          <article
            key={project.id}
            className={`project-card-animate relative rounded-[28px] border p-6 sm:p-10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 shadow-[0_24px_60px_rgba(0,0,0,0.08)] ${
              darkRoom
                ? 'bg-[#22201f] border-white/12 text-[#f2efea]'
                : 'bg-[#f6f4f0] border-black/10 text-[#171616]'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {project.eyebrow}
                  </p>
                  <span className="font-display text-2xl italic font-bold opacity-20 select-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{project.subtitle}</p>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed opacity-85">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300 ${
                        darkRoom
                          ? 'border-white/15 bg-white/5 text-[#f2efea]'
                          : 'border-black/14 bg-white/75 text-[#171616]'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{project.highlightNote}</span>
                  </p>

                  <button
                    type="button"
                    onClick={onOpenHire}
                    className="inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4 hover:opacity-75 transition cursor-pointer"
                  >
                    <span>Discuss this project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <DeviceMockup project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
