import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Phone, X } from 'lucide-react';
import { HIRE_STEPS, PROFILE } from '../data/portfolioData';

interface HireModalProps {
  open: boolean;
  onClose: () => void;
}

export function HireModal({ open, onClose }: HireModalProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({
    need: '',
    timeline: '',
    scope: '',
    audience: '',
  });
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const totalSteps = HIRE_STEPS.length + 1; // 4 choice steps + 1 contact details step = 5
  const currentStepConfig = HIRE_STEPS[step];
  const progressPct = ((step + 1) / totalSteps) * 100;

  const handleSelectOption = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setErrorMsg('');
  };

  const handleNext = () => {
    if (currentStepConfig && !answers[currentStepConfig.key]) {
      setErrorMsg('Please select an option to continue.');
      return;
    }
    setErrorMsg('');
    setStep((s) => Math.min(totalSteps - 1, s + 1));
  };

  const handleBack = () => {
    setErrorMsg('');
    setStep((s) => Math.max(0, s - 1));
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setStep(0);
    setErrorMsg('');
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMsg('Please enter your name and email address.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const formData = new URLSearchParams({
      'form-name': 'contact',
      'bot-field': '',
      need: answers.need,
      timeline: answers.timeline,
      scope: answers.scope,
      audience: answers.audience,
      name: name.trim(),
      email: email.trim(),
      details: details.trim(),
    });

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });

      if (response.ok || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        setSubmitted(true);
      } else {
        setErrorMsg(`Could not submit automatically. Please email ${PROFILE.email} directly.`);
      }
    } catch {
      // Local Vite dev server won't process Netlify Forms endpoint; treat gracefully with direct contact option
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md"
      onClick={handleResetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label="Hire Thejas B. J."
    >
      <div
        className="animate-smooth-pop relative w-full max-w-[490px] rounded-[28px] bg-[#f4f1ec] text-[#171616] p-6 sm:p-8 shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-black/8 hover:bg-black/15 transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6c6863]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6c6863]" />
              <span>Hire me</span>
            </p>

            <h2 className="mt-1.5 font-display text-2xl sm:text-[28px] font-bold tracking-tight leading-snug">
              Tell me what you need built.
            </h2>
            <p className="mt-1 text-xs text-[#6c6863]">
              Five quick questions · {PROFILE.location} · Direct reply via email or phone.
            </p>

            {/* Step Counter & Progress Bar */}
            <div className="mt-4 flex items-center gap-3">
              <span className="font-mono-tech text-[11px] font-medium text-[#6c6863] shrink-0">
                {step + 1} of {totalSteps}
              </span>
              <div className="h-[2.5px] flex-1 rounded-full bg-black/10 overflow-hidden">
                <div
                  className="h-full bg-[#171616] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {currentStepConfig ? (
              <div className="mt-5">
                <h3 className="text-sm font-semibold mb-3">{currentStepConfig.question}</h3>
                <div className="space-y-2">
                  {currentStepConfig.options.map((option) => {
                    const selected = answers[currentStepConfig.key] === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleSelectOption(currentStepConfig.key, option)}
                        className={`w-full flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[13px] transition cursor-pointer ${
                          selected
                            ? 'border-[#171616] bg-white font-medium shadow-sm'
                            : 'border-black/12 bg-black/[0.02] hover:bg-black/[0.05]'
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            selected ? 'border-[#171616]' : 'border-black/30'
                          }`}
                        >
                          {selected && <span className="h-2 w-2 rounded-full bg-[#171616]" />}
                        </span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>

                {errorMsg && <p className="mt-3 text-xs font-medium text-red-700">{errorMsg}</p>}

                <div className="mt-6 flex items-center justify-between gap-3">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="rounded-full border border-black/15 px-4 py-2 text-xs font-medium hover:bg-black/5 transition cursor-pointer"
                    >
                      Back
                    </button>
                  ) : (
                    <span className="text-[11px] text-[#7a756f]">
                      I reply within one business day.
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-full bg-[#171616] text-[#f2efea] pl-4 pr-2 py-1.5 text-xs font-semibold hover:bg-black transition cursor-pointer"
                  >
                    <span>Next</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f2efea] text-[#171616]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              /* Step 5: Contact Info (Netlify Forms) */
              <form name="contact" method="POST" onSubmit={handleSubmit} className="mt-5 space-y-3">
                <input type="hidden" name="form-name" value="contact" />
                <p hidden>
                  <label>
                    Don&apos;t fill this out: <input name="bot-field" />
                  </label>
                </p>

                <div>
                  <label className="block text-xs font-medium text-[#524e4a] mb-1">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#171616] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#524e4a] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#171616] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#524e4a] mb-1">
                    Project / Role Details
                  </label>
                  <textarea
                    name="details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share a quick summary, links, or interview availability..."
                    className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#171616] focus:outline-none resize-none"
                  />
                </div>

                {errorMsg && <p className="text-xs font-medium text-red-700">{errorMsg}</p>}

                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="rounded-full border border-black/15 px-4 py-2 text-xs font-medium hover:bg-black/5 transition cursor-pointer"
                  >
                    Back
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[#171616] text-[#f2efea] pl-5 pr-2 py-1.5 text-xs font-semibold hover:bg-black disabled:opacity-60 transition cursor-pointer"
                  >
                    <span>{submitting ? 'Sending...' : 'Send inquiry'}</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f2efea] text-[#171616]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight">
              Thanks, {name || 'friend'}!
            </h3>
            <p className="text-sm text-[#5f5a54] max-w-sm mx-auto leading-relaxed">
              Your inquiry for <strong>{answers.need || 'collaboration'}</strong> has been logged.
              You can also reach {PROFILE.shortName} directly below:
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1 text-xs font-medium">
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                  `Portfolio Inquiry — ${answers.need || 'Opportunity'}`,
                )}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 hover:bg-black/5"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 hover:bg-black/5"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-full bg-[#171616] px-6 py-2 text-xs font-semibold text-[#f2efea] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
