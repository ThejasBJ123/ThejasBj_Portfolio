import { Award, ExternalLink, GraduationCap, Mail, Phone, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface AbilityCardModalProps {
  open: boolean;
  onClose: () => void;
  onOpenHire: () => void;
}

export function AbilityCardModal({ open, onClose, onOpenHire }: AbilityCardModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Thejas B. J. Ability Card"
    >
      <div
        className="animate-modal-in relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#f7f4f0] text-[#171616] p-6 sm:p-8 shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close ability card"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-black/8 hover:bg-black/15 transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex flex-wrap items-center gap-3 pr-10">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#171616] text-[#f2efea] font-display font-bold text-lg">
            TBJ
          </span>
          <div>
            <p className="text-[11px] font-mono-tech uppercase tracking-widest text-[#6c6863]">
              Ability Card · {PROFILE.location}
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              {PROFILE.fullName}
            </h2>
          </div>
        </div>

        {/* Education & Certs */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white p-4 border border-black/8">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5d6e58]">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </div>
            <div className="mt-2 space-y-2">
              {PROFILE.educationHistory.map((edu) => (
                <div key={edu.level} className="text-xs border-b last:border-b-0 border-black/6 pb-1.5 last:pb-0">
                  <p className="font-semibold text-[#171616]">{edu.level}</p>
                  <p className="text-[#6c6863]">
                    {edu.institution} · {edu.year} ·{' '}
                    <span className="font-semibold text-emerald-800">{edu.score}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white p-4 border border-black/8">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#9a4d28]">
              <Award className="h-4 w-4" />
              <span>Certifications &amp; Achievements</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-xs text-[#2d2b29]">
              {PROFILE.certifications.map((cert) => (
                <li key={cert} className="leading-snug">
                  • {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technical & Creative Stack */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PROFILE.abilityGroups.map((group) => (
            <div key={group.title} className="rounded-2xl bg-white/80 p-4 border border-black/8">
              <h3 className="text-xs font-mono-tech uppercase tracking-wider text-[#6c6863]">
                {group.title}
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/12 bg-[#f7f4f0] px-2.5 py-1 text-xs font-medium text-[#171616]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer actions */}
        <div className="mt-6 pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#6c6863]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#171616]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[#171616]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{PROFILE.phone}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#171616]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#171616]"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenHire();
            }}
            className="rounded-full bg-[#171616] px-5 py-2 text-xs font-semibold text-[#f2efea] hover:bg-black transition cursor-pointer"
          >
            Start a conversation →
          </button>
        </div>
      </div>
    </div>
  );
}
