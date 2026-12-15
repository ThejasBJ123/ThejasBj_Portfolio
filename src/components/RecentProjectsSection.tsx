import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DOORS, DoorId, ProjectCard, RECENT_PROJECT_REFS } from '../data/portfolioData';
import { DeviceMockup } from './DeviceMockup';

gsap.registerPlugin(ScrollTrigger);

interface RecentProjectsSectionProps {
  darkRoom: boolean;
  onOpenCategoryPage: (doorId: DoorId) => void;
  onOpenHire: () => void;
}

export function RecentProjectsSection({
  darkRoom,
  onOpenCategoryPage,
  onOpenHire,
}: RecentProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const recentItems = RECENT_PROJECT_REFS.map((ref) => {
    const category = DOORS.find((d) => d.id === ref.categoryId);
    const project = category?.projects.find((p) => p.id === ref.projectId);
    return project ? { project, categoryId: ref.categoryId, categoryLabel: ref.categoryLabel } : null;
  }).filter((item): item is { project: ProjectCard; categoryId: DoorId; categoryLabel: string } =>
    Boolean(item),
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.recent-project-card', {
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

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            RECENT WORK · SELECTED BUILDS
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mt-1">
            Recent projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
            A snapshot of my latest engineering, AI, and automation builds. Open any discipline tab
            to explore its dedicated page.
          </p>
        </div>

        {/* Quick discipline page links */}
        <div className="flex flex-wrap gap-2">
          {DOORS.map((door) => (
            <button
              key={door.id}
              type="button"
              onClick={() => onOpenCategoryPage(door.id)}
              className={`group inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer ${
                darkRoom
                  ? 'border-white/15 bg-white/5 text-[#f2efea]/85 hover:bg-white/15'
                  : 'border-black/12 bg-black/[0.04] text-[#171616]/80 hover:bg-[#171616] hover:text-[#f2efea]'
              }`}
            >
              <span>{door.navLabel}</span>
              <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          ))}
        </div>
      </div>

      {/* Recent Project Cards */}
      <div className="space-y-8">
        {recentItems.map(({ project, categoryId, categoryLabel }, index) => (
          <article
            key={project.id}
            className={`recent-project-card relative rounded-[28px] border p-6 sm:p-10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_24px_60px_rgba(0,0,0,0.08)] hover:-translate-y-1 ${
              darkRoom
                ? 'bg-[#22201f] border-white/12 text-[#f2efea]'
                : 'bg-[#f6f4f0] border-black/10 text-[#171616]'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenCategoryPage(categoryId)}
                    className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition cursor-pointer"
                  >
                    {categoryLabel} · {project.eyebrow}
                  </button>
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
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        darkRoom
                          ? 'border-white/15 bg-white/5 text-[#f2efea]'
                          : 'border-black/14 bg-white/75 text-[#171616]'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{project.highlightNote}</span>
                  </p>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenCategoryPage(categoryId)}
                      className="inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4 hover:opacity-75 transition cursor-pointer"
                    >
                      <span>Open {categoryLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={onOpenHire}
                      className="inline-flex items-center gap-1 text-xs font-semibold opacity-75 hover:opacity-100 transition cursor-pointer"
                    >
                      <span>Discuss</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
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
