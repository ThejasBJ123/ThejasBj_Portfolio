import { CheckCircle2 } from 'lucide-react';
import { ProjectCard } from '../data/portfolioData';

export function DeviceMockup({ project }: { project: ProjectCard }) {
  return (
    <div className="relative flex items-center justify-center py-2">
      {/* Monitor Bezel */}
      <div className="w-full max-w-[460px] rounded-[20px] bg-[#1d1d1f] p-2.5 shadow-[0_28px_60px_rgba(0,0,0,0.28)] ring-1 ring-white/15 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-1 hover:scale-[1.015]">
        <div
          className={`relative overflow-hidden rounded-[14px] bg-gradient-to-br ${project.accentGradient} p-5 text-white min-h-[245px] flex flex-col justify-between`}
        >
          {/* Simulated Top Browser Bar */}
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
                  : project.mockupVariant === 'catalyst'
                    ? 'catalyst-digi / django'
                    : project.mockupVariant === 'vrishanksoft'
                      ? 'vrishanksoft · php-mysql'
                      : project.mockupVariant === 'figma'
                        ? 'figma.com / prototypes'
                        : 'premiere · illustrator'}
            </span>
          </div>

          {/* Screen Body */}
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
                  <p className="text-white/70 mt-0.5">GenAI + Django / MySQL</p>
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

          {/* Screen Footer */}
          <div className="flex items-center justify-between text-[10px] text-white/65 border-t border-white/10 pt-2.5">
            <span>{project.tags.slice(0, 3).join(' · ')}</span>
            <span>Thejas BJ</span>
          </div>
        </div>
      </div>

      {/* Subtle Monitor Stand Neck */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -bottom-3 left-1/2 -translate-x-1/2 h-5 w-20 rounded-b-lg bg-gradient-to-b from-[#c9c5be] to-[#9c978f] -z-10"
      />
    </div>
  );
}
