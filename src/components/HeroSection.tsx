import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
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
  const [portraitAvailable, setPortraitAvailable] = useState(true);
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

  return (
    <section
      id="home"
      className="relative z-10 min-h-screen flex flex-col justify-between pt-20 pb-6 px-5 sm:px-10 max-w-7xl mx-auto"
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center lg:items-end pt-8 pb-0">
        {/* Left Column: Intro + Spiral Flip-Notebook + CTAs */}
        <div className="lg:col-span-7 space-y-6 lg:pb-12 self-center">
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
              <div className="absolute inset-x-1.5 -bottom-2 h-full rounded-2xl bg-[#d6d1c8] dark:bg-[#2a2726] -rotate-[1.5deg] border border-black/10" />
              <div className="absolute inset-x-0.5 -bottom-1 h-full rounded-2xl bg-[#e7e3db] dark:bg-[#33302f] -rotate-[1.5deg] border border-black/10" />

              {/* Top Active Sheet */}
              <div
                key={roleIndex}
                className="notebook-sheet animate-sheet-in relative rounded-2xl bg-[#fbf9f5] text-[#171616] px-6 sm:px-7 pt-8 pb-5 -rotate-[1.5deg] border border-black/12 transition-transform duration-300 group-hover:-rotate-[0.5deg]"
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
              className={`group inline-flex items-center gap-3 rounded-full pl-5 pr-2 py-2 text-sm font-semibold transition cursor-pointer ${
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
              className={`inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium transition cursor-pointer ${
                darkRoom
                  ? 'border-white/20 text-[#f2efea] hover:bg-white/10'
                  : 'border-black/18 text-[#171616] hover:bg-black/5'
              }`}
            >
              See my work
            </button>
          </div>
        </div>

        {/* Right Column: Cutout Portrait + 3D Parallax + "My ability card" */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end relative">
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              setTilt({ rx: -ny * 8, ry: nx * 10 });
            }}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            className="relative w-full max-w-[430px] aspect-[4/4.3] flex items-end justify-center"
            style={{ perspective: '1000px' }}
          >
            {/* Soft halo behind portrait */}
            <div
              aria-hidden="true"
              className={`absolute inset-8 rounded-full blur-3xl transition-colors duration-700 ${
                darkRoom ? 'bg-[#6e7f68]/25' : 'bg-[#9a4d28]/14'
              }`}
            />

            {portraitAvailable ? (
              <img
                src="/portrait.png"
                alt={PROFILE.fullName}
                fetchPriority="high"
                onClick={onOpenAbilityCard}
                onError={() => setPortraitAvailable(false)}
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
                className={`relative z-10 h-full w-full object-contain object-bottom cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] drop-shadow-[0_24px_40px_rgba(0,0,0,0.24)] ${
                  darkRoom ? 'grayscale-0 contrast-100 brightness-100' : 'grayscale contrast-105'
                }`}
              />
            ) : (
              /* High-craft monochrome architectural portrait placeholder when no portrait.png is supplied yet */
              <div
                className={`relative z-10 w-full h-full rounded-[2rem] border overflow-hidden flex flex-col justify-between p-6 transition-colors duration-500 ${
                  darkRoom
                    ? 'bg-gradient-to-b from-[#252322] to-[#191818] border-white/12 shadow-[0_30px_60px_rgba(0,0,0,0.55)]'
                    : 'bg-gradient-to-b from-[#e4dfd7] to-[#d4cdc3] border-black/10 shadow-[0_28px_55px_rgba(0,0,0,0.12)]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-widest text-[var(--text-muted)]">
                  <span>{PROFILE.location.split(',')[0]}</span>
                  <span>CGPA {PROFILE.education.cgpa}</span>
                </div>

                <div className="my-auto flex flex-col items-center text-center">
                  <div
                    className={`relative flex h-36 w-36 items-center justify-center rounded-full border transition-transform duration-500 hover:scale-105 ${
                      darkRoom
                        ? 'border-white/20 bg-[#171616] text-[#f2efea]'
                        : 'border-black/15 bg-[#f7f4f0] text-[#171616]'
                    }`}
                  >
                    <span className="font-display text-5xl font-extrabold tracking-tighter">
                      TBJ
                    </span>
                    <span className="absolute -bottom-1.5 rounded-full bg-[#5d6e58] px-2.5 py-0.5 text-[10px] font-semibold text-white tracking-wider uppercase">
                      ISE &apos;26
                    </span>
                  </div>
                  <p className="mt-5 font-display text-lg font-bold tracking-tight">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)] max-w-[240px]">
                    Python · Full Stack · AI · Automation · UI/UX &amp; Creative Design
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] border-t border-[var(--border-subtle)] pt-3">
                  <span>KSCST &amp; IISc ART-Park</span>
                  <span>UiPath Certified</span>
                </div>
              </div>
            )}

            {/* Floating "My ability card" button matching reference */}
            <button
              type="button"
              onClick={onOpenAbilityCard}
              className="group absolute bottom-10 left-4 sm:left-6 z-20 inline-flex items-center gap-2 rounded-full bg-[#171616]/90 text-[#f2efea] px-4 py-2 text-xs font-medium shadow-[0_12px_24px_rgba(0,0,0,0.3)] ring-1 ring-white/20 backdrop-blur-md transition hover:scale-105 hover:bg-[#171616] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-300 transition-transform group-hover:rotate-12" />
              <span>My ability card</span>
            </button>
          </div>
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
