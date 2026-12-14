import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  darkRoom: boolean;
}

/**
 * 3D pinned process cards ("01 Research -> 02 Design -> 03 Develop -> 04 Deploy")
 * with smooth GSAP ScrollTrigger staggered entrance & curved dashed SVG path draw-in.
 */
export function ProcessSection({ darkRoom }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.process-card-item');
      gsap.from(cards, {
        y: 42,
        opacity: 0,
        scale: 0.95,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });

      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: `${length}`, strokeDashoffset: length });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.out',
          onComplete: () => {
            if (pathRef.current) {
              pathRef.current.setAttribute('stroke-dasharray', '7 8');
              pathRef.current.style.strokeDasharray = '7 8';
            }
          },
          scrollTrigger: {
            trigger: section,
            start: 'top 62%',
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-10 overflow-hidden"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          backgroundImage: darkRoom
            ? 'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(23,22,22,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,22,22,0.045) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Top Row: Heading + First Pinned Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-mono-tech uppercase tracking-[0.18em] transition-colors duration-500 ${
                darkRoom
                  ? 'border-white/15 bg-white/5 text-[#f2efea]/80'
                  : 'border-black/12 bg-black/[0.04] text-[#6c6863]'
              }`}
            >
              My Process
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.06]">
              Here&apos;s how I turn ideas into real-world{' '}
              <span className="inline-flex items-center gap-1.5">
                products
                <ArrowDownRight className="h-8 w-8 sm:h-10 sm:w-10 text-[#9A4D28] inline" />
              </span>
            </h2>

            <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)]">
              A methodical, engineering-and-design approach to building scalable full-stack apps,
              AI tools, and clean user experiences.
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative pt-2 lg:pl-10 process-card-item">
              <PinnedCard step={PROCESS_STEPS[0]} darkRoom={darkRoom} />
            </div>
          </div>
        </div>

        {/* Lower Staggered Flow (02 -> 03 -> 04) */}
        <div className="relative mt-10 lg:mt-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 1100 520"
            fill="none"
            className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full z-0"
          >
            <path
              ref={pathRef}
              d="M 830 -20 C 660 60, 420 55, 250 155 C 120 230, 560 190, 790 285 C 960 355, 620 420, 390 435"
              stroke={darkRoom ? 'rgba(242,239,234,0.28)' : 'rgba(23,22,22,0.28)'}
              strokeWidth="2"
              strokeDasharray="7 8"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 lg:pt-4 process-card-item">
              <PinnedCard step={PROCESS_STEPS[1]} darkRoom={darkRoom} />
            </div>

            <div className="lg:col-span-7 lg:pl-24 lg:pt-20 process-card-item">
              <PinnedCard step={PROCESS_STEPS[2]} darkRoom={darkRoom} />
            </div>

            <div className="md:col-span-2 lg:col-span-8 lg:col-start-3 lg:pt-4 flex flex-col sm:flex-row items-center gap-6 sm:gap-10 process-card-item">
              <div className="w-full max-w-[330px]">
                <PinnedCard step={PROCESS_STEPS[3]} darkRoom={darkRoom} />
              </div>

              <div className="select-none text-center sm:text-left">
                <p
                  className="text-xl sm:text-2xl italic tracking-tight text-[var(--text-muted)] -rotate-3"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Ready to ship!
                </p>
                <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-widest text-[var(--text-muted)]/70">
                  From concept → production
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PinnedCard({
  step,
  darkRoom,
}: {
  step: (typeof PROCESS_STEPS)[number];
  darkRoom: boolean;
}) {
  const isAccent = step.highlight;

  const outerClasses = isAccent
    ? 'bg-[#9A4D28] text-[#fbf9f5] shadow-[0_24px_45px_rgba(154,77,40,0.32)] border-[#b86136]/40'
    : darkRoom
      ? 'bg-[#252322] text-[#f2efea] shadow-[0_24px_45px_rgba(0,0,0,0.45)] border-white/12'
      : 'bg-[#fbf9f5] text-[#171616] shadow-[0_22px_45px_rgba(0,0,0,0.1)] border-black/10';

  const innerClasses = isAccent
    ? 'bg-[#863f1e]/60 border-white/10'
    : darkRoom
      ? 'bg-[#1b1918] border-white/8'
      : 'bg-[#efece8]/75 border-black/6';

  return (
    <div
      className={`group relative w-full max-w-[330px] mx-auto rounded-[24px] border p-4 pt-9 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:-translate-y-2 ${step.tiltClass} ${outerClasses}`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-3.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full border shadow-inner ${
          isAccent
            ? 'bg-[#4f210c] border-white/35'
            : darkRoom
              ? 'bg-[#121111] border-white/25'
              : 'bg-[#d4cfc7] border-black/20'
        }`}
      />

      <div className={`rounded-[16px] border p-5 transition-colors duration-300 ${innerClasses}`}>
        <span
          className={`font-display text-xl italic font-bold ${
            isAccent ? 'text-white/90' : 'text-[var(--text-muted)]'
          }`}
        >
          {step.number}
        </span>

        <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight">
          {step.title}
        </h3>

        <p
          className={`mt-2 text-xs sm:text-[13px] leading-relaxed ${
            isAccent ? 'text-white/85' : 'text-[var(--text-muted)]'
          }`}
        >
          {step.description}
        </p>
      </div>
    </div>
  );
}
