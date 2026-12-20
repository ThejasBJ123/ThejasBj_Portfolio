import { ArrowRight, ArrowUp } from 'lucide-react';
import { DOORS, DoorId, PROFILE } from '../data/portfolioData';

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
  return (
    <footer className="relative z-10 px-2 sm:px-4 pb-3 pt-10">
      <div className="mx-auto max-w-[1440px] rounded-[28px] sm:rounded-[38px] bg-[#141414] text-[#f2efea] px-6 sm:px-14 pt-16 sm:pt-24 pb-8 shadow-2xl border border-white/8">
        <div className="mx-auto max-w-6xl">
          {/* Status Dot */}
          <div className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.16em] text-white/65">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{PROFILE.footerStatus}</span>
          </div>

          {/* Big Two-Tone Headline */}
          <div className="mt-5">
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.04]">
              Need something built?
            </h2>
            <p className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white/35 leading-[1.06]">
              Let&apos;s make it happen.
            </p>
          </div>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/65">
            Available for software engineering, Python full-stack, AI/automation workflows, UI/UX in
            Figma, and creative design projects. Reach out and I&apos;ll get back within a day.
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenHire}
              className="group inline-flex items-center gap-3 rounded-full bg-[#f2efea] text-[#141414] pl-5 pr-2 py-2 text-sm font-semibold hover:bg-white transition cursor-pointer"
            >
              <span>Hire me</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#141414] text-[#f2efea] transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={onSeeWork}
              className="inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10 transition cursor-pointer"
            >
              See my work
            </button>
          </div>

          {/* Divider + 3-Column Footer Links */}
          <div className="mt-16 border-t border-white/12 pt-10 grid grid-cols-1 md:grid-cols-12 gap-8 text-sm">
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
                    className="text-left hover:text-white transition cursor-pointer"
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
                  className="block hover:text-white transition cursor-pointer"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={onNavigateStory}
                  className="block hover:text-white transition cursor-pointer"
                >
                  My story
                </button>
                <button
                  type="button"
                  onClick={onOpenAbilityCard}
                  className="block hover:text-white transition cursor-pointer"
                >
                  Ability card
                </button>
                <button
                  type="button"
                  onClick={onOpenHire}
                  className="block hover:text-white transition cursor-pointer"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* STATUS & DIRECT CONTACT */}
            <div className="md:col-span-4">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45 mb-4">
                Contact &amp; Status
              </p>
              <div className="space-y-2.5 text-white/80">
                <p>{PROFILE.location}</p>
                <p>
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-white transition">
                    {PROFILE.email}
                  </a>
                </p>
                <p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="hover:text-white transition"
                  >
                    {PROFILE.phone}
                  </a>
                </p>
                <p className="text-white/55 text-xs">B.E. ISE 2026 (VTU) · CGPA 8.2/10</p>
                <div className="flex items-center gap-4 pt-1 text-xs font-medium">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-white transition"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-white transition"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/45">
            <p>© 2026 {PROFILE.fullName}. Designed and built by {PROFILE.brandMark}.</p>
            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
