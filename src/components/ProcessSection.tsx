import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  darkRoom: boolean;
}

interface PathGeometry {
  d: string;
  width: number;
  height: number;
  length: number;
}

/**
 * 3D pinned process cards ("01 Research -> 02 Design -> 03 Develop -> 04 Deploy").
 * As the user scrolls, the dashed SVG connector draws progressively between cards
 * and each card smoothly illuminates to vibrant red one by one.
 */
export function ProcessSection({ darkRoom }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const measurePathRef = useRef<SVGPathElement | null>(null);

  const [scrollProgress, setScrollProgress] = useState(0.18);
  const [pathGeom, setPathGeom] = useState<PathGeometry>({
    d: '',
    width: 1100,
    height: 760,
    length: 1600,
  });

  // Compute curved Bezier path directly from the actual card positions
  const computePath = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const stageRect = stage.getBoundingClientRect();
    const centers = cardRefs.current.map((card) => {
      if (!card) return null;
      const r = card.getBoundingClientRect();
      return {
        x: r.left - stageRect.left + r.width / 2,
        y: r.top - stageRect.top + r.height / 2,
      };
    });

    if (centers.some((c) => !c)) return;
    const pts = centers as { x: number; y: number }[];

    // Smooth alternating S-curve passing through all 4 cards
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const c1x = p1.x + dx * 0.25;
      const c1y = p1.y + dy * 0.65;
      const c2x = p2.x - dx * 0.25;
      const c2y = p2.y - dy * 0.65;
      d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }

    setPathGeom((prev) => ({
      ...prev,
      d,
      width: Math.max(300, stageRect.width),
      height: Math.max(400, stageRect.height),
    }));
  }, []);

  useEffect(() => {
    computePath();
    const ro = new ResizeObserver(() => computePath());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', computePath);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computePath);
    };
  }, [computePath]);

  // Measure true SVG path length whenever `d` updates
  useEffect(() => {
    if (measurePathRef.current && pathGeom.d) {
      const len = measurePathRef.current.getTotalLength();
      if (len > 0 && Math.abs(len - pathGeom.length) > 2) {
        setPathGeom((prev) => ({ ...prev, length: len }));
      }
    }
  }, [pathGeom.d, pathGeom.length]);

  // Bind continuous scroll progress via GSAP ScrollTrigger (synced with Lenis)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 62%',
      end: 'bottom 70%',
      scrub: true,
      onUpdate: (self) => {
        // Keep step 01 lit immediately as section enters, then progress smoothly 0.12 -> 1
        const mapped = Math.min(1, Math.max(0.08, self.progress));
        setScrollProgress(mapped);
      },
    });

    return () => trigger.kill();
  }, []);

  // Thresholds when the connecting line reaches each card (01 -> 02 -> 03 -> 04)
  const stepThresholds = [0.08, 0.36, 0.66, 0.9];
  const dashOffset = pathGeom.length * (1 - scrollProgress);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-10 overflow-hidden"
    >
      {/* Subtle architectural grid backdrop */}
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

      <div ref={stageRef} className="relative mx-auto max-w-6xl">
        {/* Scroll-Drawn Curved Dashed Path connecting 01 -> 02 -> 03 -> 04 */}
        {pathGeom.d && (
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${pathGeom.width} ${pathGeom.height}`}
            fill="none"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            <defs>
              <mask id="process-line-mask" maskUnits="userSpaceOnUse">
                <path
                  d={pathGeom.d}
                  stroke="#ffffff"
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                  style={{
                    strokeDasharray: pathGeom.length,
                    strokeDashoffset: dashOffset,
                    transition: 'stroke-dashoffset 0.12s linear',
                  }}
                />
              </mask>
            </defs>

            {/* Hidden length measurer */}
            <path ref={measurePathRef} d={pathGeom.d} stroke="none" fill="none" />

            {/* Base faint dashed guide */}
            <path
              d={pathGeom.d}
              stroke={darkRoom ? 'rgba(242,239,234,0.14)' : 'rgba(23,22,22,0.14)'}
              strokeWidth="2"
              strokeDasharray="7 8"
              strokeLinecap="round"
            />

            {/* Active foreground dashed line revealed progressively on scroll */}
            <path
              d={pathGeom.d}
              stroke={darkRoom ? 'rgba(242,239,234,0.88)' : 'rgba(23,22,22,0.88)'}
              strokeWidth="2.25"
              strokeDasharray="7 8"
              strokeLinecap="round"
              mask="url(#process-line-mask)"
            />
          </svg>
        )}

        {/* Top Row: Heading + Card 01 */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-mono-tech uppercase tracking-[0.18em] transition-colors ${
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
                <ArrowDownRight className="h-8 w-8 sm:h-10 sm:w-10 text-[#e10b27] inline" />
              </span>
            </h2>

            <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)]">
              A methodical, engineering-and-design approach to building scalable full-stack apps,
              AI tools, and clean user experiences.
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative pt-2 lg:pl-10">
              <PinnedCard
                cardRef={(el) => {
                  cardRefs.current[0] = el;
                }}
                step={PROCESS_STEPS[0]}
                isActive={scrollProgress >= stepThresholds[0]}
                darkRoom={darkRoom}
              />
            </div>
          </div>
        </div>

        {/* Lower Staggered Flow (02 -> 03 -> 04) */}
        <div className="relative z-10 mt-14 lg:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-center">
          {/* Step 02: Design */}
          <div className="lg:col-span-5 lg:pt-4">
            <PinnedCard
              cardRef={(el) => {
                cardRefs.current[1] = el;
              }}
              step={PROCESS_STEPS[1]}
              isActive={scrollProgress >= stepThresholds[1]}
              darkRoom={darkRoom}
            />
          </div>

          {/* Step 03: Develop */}
          <div className="lg:col-span-7 lg:pl-24 lg:pt-24">
            <PinnedCard
              cardRef={(el) => {
                cardRefs.current[2] = el;
              }}
              step={PROCESS_STEPS[2]}
              isActive={scrollProgress >= stepThresholds[2]}
              darkRoom={darkRoom}
            />
          </div>

          {/* Step 04: Deploy + Handwritten Note */}
          <div className="md:col-span-2 lg:col-span-9 lg:col-start-3 lg:pt-6 flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
            <div className="w-full max-w-[330px]">
              <PinnedCard
                cardRef={(el) => {
                  cardRefs.current[3] = el;
                }}
                step={PROCESS_STEPS[3]}
                isActive={scrollProgress >= stepThresholds[3]}
                darkRoom={darkRoom}
              />
            </div>

            <div
              className={`select-none text-center sm:text-left transition-all duration-700 ${
                scrollProgress >= stepThresholds[3]
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-45 translate-y-2'
              }`}
            >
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
    </section>
  );
}

function PinnedCard({
  cardRef,
  step,
  isActive,
  darkRoom,
}: {
  cardRef: (el: HTMLDivElement | null) => void;
  step: (typeof PROCESS_STEPS)[number];
  isActive: boolean;
  darkRoom: boolean;
}) {
  const outerClasses = isActive
    ? 'bg-[#e10b27] text-white shadow-[0_26px_55px_rgba(225,11,39,0.34)] border-[#ff334b]/40 scale-[1.02]'
    : darkRoom
      ? 'bg-[#252322] text-[#f2efea] shadow-[0_20px_42px_rgba(0,0,0,0.45)] border-white/12 scale-100'
      : 'bg-[#fbf9f5] text-[#171616] shadow-[0_20px_42px_rgba(0,0,0,0.08)] border-black/10 scale-100';

  const innerClasses = isActive
    ? 'bg-[#c40820]/70 border-white/12'
    : darkRoom
      ? 'bg-[#1b1918] border-white/8'
      : 'bg-[#efece8]/75 border-black/6';

  return (
    <div
      ref={cardRef}
      className={`group relative w-full max-w-[330px] mx-auto rounded-[24px] border p-4 pt-9 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:-translate-y-2 ${step.tiltClass} ${outerClasses}`}
    >
      {/* Top Metal Pinhole / Rivet */}
      <span
        aria-hidden="true"
        className={`absolute top-3.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full border shadow-inner transition-colors duration-700 ${
          isActive
            ? 'bg-[#8f0618] border-white/40'
            : darkRoom
              ? 'bg-[#121111] border-white/25'
              : 'bg-[#d4cfc7] border-black/20'
        }`}
      />

      {/* Inner Layered Panel */}
      <div
        className={`rounded-[16px] border p-5 transition-colors duration-700 ${innerClasses}`}
      >
        <span
          className={`font-display text-xl italic font-bold transition-colors duration-700 ${
            isActive ? 'text-white/95' : 'text-[var(--text-muted)]'
          }`}
        >
          {step.number}
        </span>

        <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight">{step.title}</h3>

        <p
          className={`mt-2 text-xs sm:text-[13px] leading-relaxed transition-colors duration-700 ${
            isActive ? 'text-white/90' : 'text-[var(--text-muted)]'
          }`}
        >
          {step.description}
        </p>
      </div>
    </div>
  );
}
