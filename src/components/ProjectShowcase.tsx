import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { DOORS, DoorId } from '../data/portfolioData';
import { DeviceMockup } from './DeviceMockup';

interface ProjectShowcaseProps {
  categoryId: DoorId;
  darkRoom: boolean;
  onBackHome: () => void;
  onSelectCategory: (doorId: DoorId) => void;
  onOpenHire: () => void;
}

/**
 * Dedicated separate page for each discipline ("Full Stack & AI", "Automation",
 * "UI/UX Design", "Creative Studio").
 */
export function ProjectShowcase({
  categoryId,
  darkRoom,
  onBackHome,
  onSelectCategory,
  onOpenHire,
}: ProjectShowcaseProps) {
  const activeGroup = DOORS.find((d) => d.id === categoryId) ?? DOORS[0];

  return (
    <section className="relative z-10 min-h-[75vh] pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Back to Home pill */}
      <button
        type="button"
        onClick={onBackHome}
        className={`mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 hover:-translate-x-0.5 cursor-pointer ${
          darkRoom
            ? 'border-white/15 bg-white/5 text-[#f2efea] hover:bg-white/12'
            : 'border-black/12 bg-black/[0.04] text-[#171616] hover:bg-black/8'
        }`}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Header + Discipline Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {activeGroup.introEyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mt-1">
            {activeGroup.introTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
            {activeGroup.introSummary}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {DOORS.map((item) => {
            const active = item.id === activeGroup.id;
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

      {/* Case-Study Cards */}
      <div className="space-y-8">
        {activeGroup.projects.map((project, index) => (
          <article
            key={project.id}
            className={`relative rounded-[28px] border p-6 sm:p-10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_24px_60px_rgba(0,0,0,0.08)] hover:-translate-y-1 ${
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
                  <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
                    {project.title}
                  </h2>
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
