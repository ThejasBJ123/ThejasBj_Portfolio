import { ArrowLeft, Award, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { StoryTimeline } from './StoryTimeline';

interface StoryPageProps {
  darkRoom: boolean;
  onBackHome: () => void;
}

/**
 * Dedicated separate page for "My story" with interactive timeline,
 * education background, and certifications.
 */
export function StoryPage({ darkRoom, onBackHome }: StoryPageProps) {
  return (
    <div className="relative z-10 pt-24 pb-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <button
          type="button"
          onClick={onBackHome}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 hover:-translate-x-0.5 cursor-pointer ${
            darkRoom
              ? 'border-white/15 bg-white/5 text-[#f2efea] hover:bg-white/12'
              : 'border-black/12 bg-black/[0.04] text-[#171616] hover:bg-black/8'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Main Story Timeline */}
      <StoryTimeline darkRoom={darkRoom} />

      {/* Education & Certifications Summary */}
      <section className="mx-auto max-w-6xl px-5 sm:px-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className={`rounded-[24px] border p-6 sm:p-8 transition-colors duration-500 ${
              darkRoom
                ? 'bg-[#22201f] border-white/12 text-[#f2efea]'
                : 'bg-[#f6f4f0] border-black/10 text-[#171616]'
            }`}
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#5d6e58]">
              <GraduationCap className="h-4 w-4" />
              <span>Education Qualifications</span>
            </div>
            <div className="mt-4 space-y-4">
              {PROFILE.educationHistory.map((edu) => (
                <div
                  key={edu.level}
                  className="border-b last:border-b-0 border-[var(--border-subtle)] pb-3 last:pb-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base sm:text-lg font-bold tracking-tight">
                      {edu.level}
                    </h3>
                    <span className="rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 text-xs font-semibold">
                      {edu.score}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs sm:text-sm text-[var(--text-muted)]">
                    {edu.institution} · {edu.year}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`rounded-[24px] border p-6 sm:p-8 transition-colors duration-500 ${
              darkRoom
                ? 'bg-[#22201f] border-white/12 text-[#f2efea]'
                : 'bg-[#f6f4f0] border-black/10 text-[#171616]'
            }`}
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#9A4D28]">
              <Award className="h-4 w-4" />
              <span>Certifications &amp; Achievements</span>
            </div>
            <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight">
              Recognition &amp; Credentials
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
              {PROFILE.certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9A4D28] shrink-0" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
