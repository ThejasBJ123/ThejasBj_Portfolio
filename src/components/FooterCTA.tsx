import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUp, Check, Copy } from 'lucide-react';
import { DOORS, DoorId, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface FooterCTAProps {
  onOpenHire: () => void;
  onSeeWork: () => void;
  onSelectDoor: (doorId: DoorId) => void;
  onNavigateHome: () => void;
  onNavigateStory: () => void;
  onOpenAbilityCard: () => void;
  onBackToTop: () => void;
}

export function FooterCTA({
  onOpenHire,
  onSeeWork,
  onSelectDoor,
  onNavigateHome,
  onNavigateStory,
  onOpenAbilityCard,
  onBackToTop,
}: FooterCTAProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const [spot, setSpot] = useState({ x: 50, y: 30, active: false });
  const [wordmarkOffset, setWordmarkOffset] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.footer-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: px, y: py, active: true });
    setWordmarkOffset((px - 50) * 0.25);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer ref={footerRef} className="relative z-10 px-2 sm:px-4 pb-4 pt-10">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          setSpot((s) => ({ ...s, active: false }));
          setWordmarkOffset(0);
        }}
        className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] sm:rounded-[38px] bg-[#141414] text-[#f2efea] shadow-2xl border border-white/10"
      >
        {/* Cursor-Following Crimson Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: spot.active ? 1 : 0.35,
            background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(225,11,39,0.22) 0%, transparent 65%)`,
          }}
        />

        {/* Subtle Architectural Grid fading softly from top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'linear-gradient(to bottom, black 10%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 10%, transparent 100%)',
          }}
        />

        {/* Refined Shimmering Top Hairline Accent */}
        <div
          aria-hidden="true"
          className="animate-hairline relative z-10 h-[1.5px] w-full"
          style={{
            backgroundImage:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 25%, rgba(225,11,39,0.85) 50%, rgba(255,255,255,0.08) 75%, transparent 100%)',
          }}
        />

        {/* Minimal Editorial Top Status Bar */}
        <div className="relative z-10 border-b border-white/8 px-6 sm:px-14 py-4 flex flex-wrap items-center justify-between gap-3 text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-[0.18em] text-white/55">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Bengaluru, IN · Available for 2026 Roles</span>
          </div>
          <button
            type="button"
            onClick={onOpenHire}
            className="group inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors cursor-pointer"
          >
            <span>Start a conversation</span>
            <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 text-[#e10b27]" />
          </button>
        </div>

        {/* Main Footer Content */}
        <div className="relative z-10 px-6 sm:px-14 pt-14 sm:pt-20 pb-8">
          <div className="mx-auto max-w-6xl">
            {/* Status Dot */}
            <div className="footer-reveal inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.16em] text-white/65">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{PROFILE.footerStatus}</span>
            </div>

            {/* Big Two-Tone Headline */}
            <div className="footer-reveal mt-5">
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.04]">
                Need something built?
              </h2>
              <p className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white/35 leading-[1.06]">
                Let&apos;s make it happen.
              </p>
            </div>

            <p className="footer-reveal mt-6 max-w-md text-sm leading-relaxed text-white/65">
              Available for software engineering, Python &amp; Django full-stack, API automation,
              UI/UX in Figma, and creative design projects. Reach out and I&apos;ll get back within
              a day.
            </p>

            {/* Magnetic CTA Buttons */}
            <div className="footer-reveal mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenHire}
                className="group inline-flex items-center gap-3 rounded-full bg-[#e10b27] text-white pl-5 pr-2 py-2 text-sm font-semibold shadow-[0_12px_30px_rgba(225,11,39,0.4)] hover:bg-[#c80821] hover:scale-[1.03] transition-all duration-300 cursor-pointer"
              >
                <span>Hire me</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#e10b27] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={onSeeWork}
                className="inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
              >
                See my work
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-mono-tech text-white/80 hover:bg-white/12 transition-all duration-300 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 opacity-70" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* 3-Column Footer Links */}
            <div className="footer-reveal mt-14 border-t border-white/12 pt-10 grid grid-cols-1 md:grid-cols-12 gap-8 text-sm">
              {/* WORK */}
              <div className="md:col-span-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45 mb-4">
                  Work
                </p>
                <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-white/85">
                  {DOORS.map((door) => (
                    <button
                      key={door.id}
                      type="button"
                      onClick={() => onSelectDoor(door.id)}
                      className="text-left hover:text-[#ff4d63] hover:translate-x-1 transition-all duration-200 cursor-pointer"
                    >
                      {door.navLabel}
                    </button>
                  ))}
                </div>
              </div>

              {/* NAVIGATE */}
              <div className="md:col-span-3">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45 mb-4">
                  Navigate
                </p>
                <div className="space-y-2.5 text-white/85">
                  <button
                    type="button"
                    onClick={onNavigateHome}
                    className="block hover:text-[#ff4d63] hover:translate-x-1 transition-all duration-200 cursor-pointer"
                  >
                    Home
                  </button>
                  <button
                    type="button"
                    onClick={onNavigateStory}
                    className="block hover:text-[#ff4d63] hover:translate-x-1 transition-all duration-200 cursor-pointer"
                  >
                    My story
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAbilityCard}
                    className="block hover:text-[#ff4d63] hover:translate-x-1 transition-all duration-200 cursor-pointer"
                  >
                    Ability card
                  </button>
                  <button
                    type="button"
                    onClick={onOpenHire}
                    className="block hover:text-[#ff4d63] hover:translate-x-1 transition-all duration-200 cursor-pointer"
                  >
                    Contact
                  </button>
                </div>
              </div>

              {/* CONTACT & STATUS */}
              <div className="md:col-span-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45 mb-4">
                  Contact &amp; Status
                </p>
                <div className="space-y-2.5 text-white/80">
                  <p>{PROFILE.location}</p>
                  <p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="hover:text-white transition"
                    >
                      {PROFILE.phone}
                    </a>
                  </p>
                  <p className="text-white/55 text-xs">B.E. ISE 2026 (VTU) · CGPA 8.2/10</p>
                  <div className="flex items-center gap-3 pt-1">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium hover:bg-[#e10b27] hover:border-[#e10b27] transition-colors"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium hover:bg-[#e10b27] hover:border-[#e10b27] transition-colors"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Oversized Interactive Signature Wordmark */}
            <div className="footer-reveal mt-10 pt-2 overflow-hidden select-none">
              <p
                style={{
                  transform: `translateX(${wordmarkOffset}px)`,
                }}
                className="font-display text-center text-[clamp(3.2rem,14vw,11.5rem)] font-extrabold lowercase tracking-[-0.04em] leading-[0.88] text-white/[0.92] transition-transform duration-300 ease-out hover:text-[#e10b27]"
              >
                thejas b.j.
              </p>
            </div>

            {/* Bottom Copyright Bar */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/45">
              <p>© 2026 {PROFILE.fullName}. Designed and built by {PROFILE.brandMark}.</p>
              <button
                type="button"
                onClick={onBackToTop}
                className="group inline-flex items-center gap-1.5 text-white/75 hover:text-white transition cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
