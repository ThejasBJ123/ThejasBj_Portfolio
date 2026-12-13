import { useEffect, useRef, useState } from 'react';
import { Clock } from 'lucide-react';
import { STORY_TIMELINE } from '../data/portfolioData';

interface StoryTimelineProps {
  darkRoom: boolean;
}

export function StoryTimeline({ darkRoom }: StoryTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { rootMargin: '-38% 0px -42% 0px', threshold: 0.1 },
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = STORY_TIMELINE[activeIndex] ?? STORY_TIMELINE[0];
  const progressPct = ((activeIndex + 1) / STORY_TIMELINE.length) * 100;

  return (
    <section
      id="story"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-10 overflow-x-clip"
    >
      {/* Ambient corner color washes matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-24 h-[380px] w-[380px] rounded-full blur-3xl opacity-45"
        style={{
          background: darkRoom
            ? 'radial-gradient(circle, rgba(154,77,40,0.22) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(235,170,130,0.45) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -right-24 h-[380px] w-[380px] rounded-full blur-3xl opacity-45"
        style={{
          background: darkRoom
            ? 'radial-gradient(circle, rgba(100,120,200,0.16) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(168,184,230,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        {/* Left Sticky Year + Concentric Clock Dial */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 relative py-8">
            {/* Concentric Dial Rings */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 360"
              className="pointer-events-none absolute -left-8 top-1/2 -translate-y-1/2 w-[340px] h-[340px] opacity-25"
            >
              <circle
                cx="180"
                cy="180"
                r="165"
                fill="none"
                stroke="currentColor"
                strokeDasharray="3 14"
              />
              <circle cx="180" cy="180" r="126" fill="none" stroke="currentColor" strokeWidth="0.7" />
              <circle
                cx="180"
                cy="180"
                r="88"
                fill="none"
                stroke="currentColor"
                strokeDasharray="2 8"
              />
            </svg>

            <div className="relative z-10 space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]" />
                <span>My story</span>
              </p>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Let&apos;s go back in time.
              </h2>

              <div className="pt-2">
                <p
                  key={current.id}
                  className="font-display text-7xl sm:text-8xl font-extrabold tracking-tight leading-none transition-all duration-300"
                >
                  {current.year}
                </p>
              </div>

              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] pt-3">
                {current.period}
              </p>

              <div className="flex items-center gap-3 pt-1 max-w-[240px]">
                <Clock className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" />
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(STORY_TIMELINE.length).padStart(2, '0')}
                </span>
                <div className="h-[2px] flex-1 rounded-full bg-black/15 dark:bg-white/15 overflow-hidden">
                  <div
                    className="h-full bg-[var(--text-primary)] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Scrolling Vertical Timeline */}
        <div className="lg:col-span-7 relative pl-8 sm:pl-12 border-l border-[var(--border-subtle)] space-y-16 py-4">
          {STORY_TIMELINE.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                data-index={index}
                onClick={() => setActiveIndex(index)}
                className={`relative cursor-pointer transition-all duration-500 ${
                  isActive ? 'opacity-100 translate-x-0' : 'opacity-45 hover:opacity-75'
                }`}
              >
                {/* Timeline Spine Node */}
                <span
                  className="absolute -left-[39px] sm:-left-[55px] top-2 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg-page)] transition-all duration-300"
                  style={{
                    backgroundColor: isActive ? item.accentColor : '#8a857e',
                    transform: isActive ? 'scale(1.25)' : 'scale(0.9)',
                  }}
                />

                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {item.period}
                </p>

                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {item.role}
                </h3>

                <p className="mt-0.5 text-sm font-medium text-[var(--text-muted)]">
                  {item.organization}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-2.5 shrink-0 bg-current opacity-50" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
