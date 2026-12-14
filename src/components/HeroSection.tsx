import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, RotateCw, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  darkRoom: boolean;
  onOpenHire: () => void;
  onSeeWork: () => void;
  onOpenAbilityCard: () => void;
}

export function HeroSection({
  darkRoom,
  onOpenHire,
  onSeeWork,
  onOpenAbilityCard,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.spiralRoles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const currentRole = PROFILE.spiralRoles[roleIndex];
  const counterLabel = `${String(roleIndex + 1).padStart(2, '0')} / ${String(
    PROFILE.spiralRoles.length,
  ).padStart(2, '0')}`;

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="home"
      className="relative z-10 min-h-screen flex flex-col justify-between pt-20 pb-6 px-5 sm:px-10 max-w-7xl mx-auto"
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-8">
        {/* Left Column: Intro + Spiral Flip-Notebook + CTAs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status Dot */}
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[var(--text-muted)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{PROFILE.statusBadge}</span>
          </div>

          {/* Headline */}
          <div className="space-y-1">
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06]">
              Hi, I&apos;m {PROFILE.shortName}.
            </h1>
            <p className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[var(--text-muted)]/60 leading-[1.08]">
              I am a
            </p>
          </div>

          {/* Spiral Flip-Notebook Pad */}
          <div className="notebook-perspective pt-2 pb-1">
            <button
              type="button"
              onClick={() => setRoleIndex((prev) => (prev + 1) % PROFILE.spiralRoles.length)}
              aria-label="Cycle role card"
              className="group relative block text-left w-full max-w-[430px] cursor-pointer focus:outline-none"
            >
              {/* Stacked paper shadow layers underneath */}
              <div className="absolute inset-x-1.5 -bottom-2 h-full rounded-2xl bg-[#d6d1c8] dark:bg-[#2a2726] -rotate-[1.5deg] border border-black/10 transition-colors duration-500" />
              <div className="absolute inset-x-0.5 -bottom-1 h-full rounded-2xl bg-[#e7e3db] dark:bg-[#33302f] -rotate-[1.5deg] border border-black/10 transition-colors duration-500" />

              {/* Top Active Sheet */}
              <div
                key={roleIndex}
                className="notebook-sheet animate-sheet-in relative rounded-2xl bg-[#fbf9f5] text-[#171616] px-6 sm:px-7 pt-8 pb-5 -rotate-[1.5deg] border border-black/12 transition-transform duration-500 ease-out group-hover:-rotate-[0.5deg]"
              >
                {/* Spiral wire binding rings */}
                <div
                  aria-hidden="true"
                  className="absolute -top-2.5 inset-x-5 flex justify-between pointer-events-none"
                >
                  {Array.from({ length: 13 }).map((_, idx) => (
                    <span key={idx} className="flex flex-col items-center">
                      <span className="h-4 w-2 rounded-full border-2 border-[#7f7a73] bg-gradient-to-b from-white/70 to-transparent" />
                      <span className="-mt-1 h-1.5 w-1.5 rounded-full bg-[#3f3c38]" />
                    </span>
                  ))}
                </div>

                <div className="flex items-end justify-between gap-4">
                  <span className="font-display text-2xl sm:text-[34px] font-extrabold tracking-tight text-[#171616] leading-tight">
                    {currentRole}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#7a756f] shrink-0">
                    {counterLabel}
                  </span>
                </div>
              </div>
            </button>
          </div>

          <p className="max-w-xl text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)]">
            {PROFILE.objective}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenHire}
              className={`group inline-flex items-center gap-3 rounded-full pl-5 pr-2 py-2 text-sm font-semibold transition-all duration-300 cursor-pointer ${
                darkRoom
                  ? 'bg-[#f2efea] text-[#171616] hover:bg-white'
                  : 'bg-[#171616] text-[#f2efea] hover:bg-black'
              }`}
            >
              <span>Hire me</span>
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${
                  darkRoom ? 'bg-[#171616] text-[#f2efea]' : 'bg-[#f2efea] text-[#171616]'
                }`}
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={onSeeWork}
              className={`inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 cursor-pointer ${
                darkRoom
                  ? 'border-white/20 text-[#f2efea] hover:bg-white/10'
                  : 'border-black/18 text-[#171616] hover:bg-black/5'
              }`}
            >
              See my work
            </button>

            <button
              type="button"
              onClick={onOpenAbilityCard}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 cursor-pointer ${
                darkRoom
                  ? 'border-white/15 bg-white/5 text-[#f2efea] hover:bg-white/12'
                  : 'border-black/12 bg-white/70 text-[#171616] hover:bg-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#9A4D28]" />
              <span>My ability card</span>
            </button>
          </div>
        </div>

        {/* Right Column: Animated 3D Lanyard Blazer Portrait Card ("Tap the card to flip") */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative pt-4">
          {/* Soft ambient glow behind portrait card */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-10 rounded-full blur-3xl transition-colors duration-700 ${
              darkRoom ? 'bg-[#9a4d28]/25' : 'bg-[#9a4d28]/14'
            }`}
          />

          {/* Lanyard Strap + Metal Clip */}
          <div aria-hidden="true" className="relative z-10 flex flex-col items-center -mb-3">
            <div className="h-7 w-5 rounded-t-sm bg-gradient-to-b from-[#2c2a29] to-[#171616] shadow-sm" />
            <div className="h-3 w-7 rounded-sm bg-gradient-to-r from-[#8d8881] via-[#d7d2ca] to-[#7b766f] shadow-md ring-1 ring-black/20" />
          </div>

          {/* 3D Tilt + Flip Card Container */}
          <div
            className="animate-badge-float perspective-1200 relative z-10 w-full max-w-[345px]"
            onPointerMove={handleCardMove}
            onPointerLeave={resetTilt}
          >
            <div
              onClick={() => setCardFlipped((v) => !v)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setCardFlipped((v) => !v);
                }
              }}
              aria-label="Tap to flip professional portrait card"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (cardFlipped ? 180 : 0)}deg)`,
                transition:
                  tilt.rx === 0 && tilt.ry === 0
                    ? 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'transform 0.14s ease-out',
              }}
              className="preserve-3d relative w-full aspect-[3/4] cursor-pointer focus:outline-none"
            >
              {/* FRONT FACE: Professional Blazer Working Portrait */}
              <div
                className={`backface-hidden absolute inset-0 rounded-[26px] p-2.5 border shadow-[0_32px_65px_rgba(0,0,0,0.28)] overflow-hidden ${
                  darkRoom
                    ? 'bg-[#1f1d1c] border-white/15'
                    : 'bg-[#171616] border-black/15'
                }`}
              >
                {/* Lanyard Punch Slot */}
                <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-white/20" />

                <div className="relative h-[calc(100%-14px)] w-full overflow-hidden rounded-[18px] bg-[#2a2725]">
                  <img
                    src="/portrait.jpg"
                    alt={`${PROFILE.fullName} working on laptop in blazer`}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />

                  {/* Subtle bottom gradient + live working status badge */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                  <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 text-white">
                    <div>
                      <p className="font-display text-sm font-bold leading-tight">
                        {PROFILE.fullName}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/80">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Building Python &amp; AI</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenAbilityCard();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md px-3 py-1.5 text-[11px] font-medium text-white ring-1 ring-white/20 transition cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3 text-amber-300" />
                      <span>Abilities</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* BACK FACE: Interactive Developer Credentials Pass */}
              <div
                className={`backface-hidden rotate-y-180 absolute inset-0 rounded-[26px] p-6 border shadow-[0_32px_65px_rgba(0,0,0,0.28)] flex flex-col justify-between ${
                  darkRoom
                    ? 'bg-[#22201f] text-[#f2efea] border-white/15'
                    : 'bg-[#171616] text-[#f2efea] border-black/15'
                }`}
              >
                <div>
                  <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-white/20" />
                  <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-widest text-white/55">
                    <span>ID · BENGALURU</span>
                    <span>CGPA {PROFILE.education.cgpa}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
                    {PROFILE.fullName}
                  </h3>
                  <p className="text-xs text-white/70 mt-0.5">{PROFILE.education.degree}</p>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="rounded-xl bg-white/8 p-3 border border-white/10">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-emerald-300">
                      Current Role
                    </p>
                    <p className="mt-0.5 font-medium">
                      Python Full Stack Intern · Kaizentrix Global Solutions
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/8 p-3 border border-white/10">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-amber-300">
                      Research &amp; Funding
                    </p>
                    <p className="mt-0.5 font-medium">
                      Agri-Genius AI · KSCST SPP &amp; IISc ART-Park · IJRASET
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/8 p-3 border border-white/10">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-sky-300">
                      Certified
                    </p>
                    <p className="mt-0.5 font-medium">
                      UiPath Automation Developer · Infosys ICT Academy
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenAbilityCard();
                    }}
                    className="rounded-full bg-[#f2efea] text-[#171616] px-4 py-1.5 text-xs font-semibold hover:bg-white transition cursor-pointer"
                  >
                    Open full ability card
                  </button>
                  <span className="text-[11px] text-white/60">Tap to flip back</span>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCardFlipped((v) => !v)}
            className="mt-4 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition cursor-pointer"
          >
            <span>Tap the card to flip</span>
            <RotateCw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Bottom status strip */}
      <div className="border-t border-[var(--border-subtle)] pt-4 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono-tech uppercase tracking-wider text-[var(--text-muted)]">
        <span>AVAILABLE FOR WORK · BENGALURU</span>
        <span>B.E. ISE · CGPA 8.2 / 10</span>
        <button
          type="button"
          onClick={onSeeWork}
          className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition cursor-pointer"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
