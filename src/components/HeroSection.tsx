import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { DoorId, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  darkRoom: boolean;
  onOpenHire: () => void;
  onSeeWork: () => void;
  onOpenAbilityCard: () => void;
  onOpenCategory?: (doorId: DoorId) => void;
}

const DEV_CODE_SNIPPET = `from django.db import models
from rest_framework.views import APIView
from rest_framework.response import Response

class ReviewAutomationView(APIView):
    """Fetch & process Google customer reviews."""
    def get(self, request):
        reviews = sync_google_reviews(limit=25)
        return Response({"status": "ok", "count": len(reviews)})

class AgriGeniusPredictView(APIView):
    def post(self, request):
        crop = predict_crop(request.data)
        disease = detect_disease(request.FILES["leaf"])
        return Response({"crop": crop, "disease": disease})`;

export function HeroSection({
  darkRoom,
  onOpenHire,
  onSeeWork,
  onOpenAbilityCard,
  onOpenCategory,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const targetPctRef = useRef(50);
  const currentPctRef = useRef(50);
  const isDraggingRef = useRef(false);

  const [splitPct, setSplitPct] = useState(50);

  // Smoothly lerp splitPct toward targetPct on every animation frame
  useEffect(() => {
    let rafId = 0;
    const animate = () => {
      const diff = targetPctRef.current - currentPctRef.current;
      if (Math.abs(diff) > 0.05) {
        currentPctRef.current += diff * 0.14;
        setSplitPct(currentPctRef.current);
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updateTargetFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    targetPctRef.current = Math.max(14, Math.min(86, raw));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch' && !isDraggingRef.current) return;
    updateTargetFromClientX(e.clientX);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    isDraggingRef.current = true;
    updateTargetFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleCategoryClick = (doorId: DoorId) => {
    if (onOpenCategory) {
      onOpenCategory(doorId);
    } else {
      onSeeWork();
    }
  };

  const designerBg = darkRoom ? 'bg-[#211f1e] text-[#f2efea]' : 'bg-[#efece8] text-[#171616]';

  return (
    <section
      ref={containerRef}
      id="home"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative z-10 min-h-screen w-full overflow-hidden flex flex-col justify-between select-none"
      style={{ touchAction: 'pan-y' }}
    >
      {/* Interactive Split Viewport */}
      <div className="relative flex-1 min-h-[calc(100vh-44px)] w-full">
        {/* ================= RIGHT BASE LAYER: DESIGNER (FULL COLOR) ================= */}
        <div className={`absolute inset-0 transition-colors duration-500 ${designerBg}`}>
          {/* Subtle paper grain & warm crimson editorial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full blur-3xl opacity-55"
            style={{
              background: darkRoom
                ? 'radial-gradient(circle, rgba(225,11,39,0.22) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(225,11,39,0.14) 0%, transparent 70%)',
            }}
          />

          {/* Centered Full-Color Portrait (aligned flush bottom) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
            <img
              src="/portrait.png"
              alt={PROFILE.fullName}
              fetchPriority="high"
              className="h-[62vh] sm:h-[78vh] lg:h-[82vh] w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.2)]"
            />
          </div>

          {/* Right-Side Designer Content */}
          <div className="relative z-20 mx-auto h-full max-w-[1440px] px-6 sm:px-12 lg:px-16 pt-24 pb-20 flex items-center justify-end pointer-events-none">
            <div className="w-full sm:w-[44%] lg:w-[34%] text-right flex flex-col items-end space-y-4 pointer-events-auto">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-medium tracking-wide ${
                  darkRoom
                    ? 'border-white/20 bg-white/8 text-[#f2efea]'
                    : 'border-black/15 bg-white/70 text-[#171616]'
                }`}
              >
                <span>Designer</span>
                <span className="text-[#e10b27]">✦</span>
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight leading-[1.02]">
                UI/UX &amp;
                <br />
                Visuals
              </h1>

              <p className="max-w-xs text-xs sm:text-sm leading-relaxed opacity-75">
                Figma · Illustrator · Premiere Pro &amp; Creative Direction
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={onSeeWork}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 hover:scale-[1.03] cursor-pointer ${
                    darkRoom
                      ? 'border-white/30 bg-white/5 text-[#f2efea] hover:bg-white/15'
                      : 'border-black/45 bg-white/60 text-[#171616] hover:bg-[#171616] hover:text-[#f2efea]'
                  }`}
                >
                  <span>See my work</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap justify-end gap-1.5 pt-1">
                {(['Figma', 'Illustrator', 'Premiere Pro', 'Canva'] as const).map((tool) => (
                  <button
                    key={tool}
                    type="button"
                    onClick={() => handleCategoryClick(tool === 'Figma' ? 'uiux' : 'creative')}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                      darkRoom
                        ? 'border-white/15 bg-white/5 text-white/80 hover:bg-white/15'
                        : 'border-black/15 bg-white/75 text-[#171616]/80 hover:bg-black/8'
                    }`}
                  >
                    {tool}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================= LEFT CLIPPED LAYER: DEVELOPER (MATTE CHARCOAL + B&W) ================= */}
        <div
          className="absolute inset-0 bg-[#141414] text-[#f2efea] overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
          }}
        >
          {/* Blueprint Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Faint Real Python / Django Code Backdrop */}
          <pre
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute bottom-6 left-8 font-mono-tech text-[11px] leading-relaxed text-white/[0.08] whitespace-pre"
          >
            {DEV_CODE_SNIPPET}
          </pre>

          {/* Centered Monochrome Portrait (exact same alignment as base portrait) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
            <img
              src="/portrait.png"
              alt=""
              aria-hidden="true"
              className="h-[62vh] sm:h-[78vh] lg:h-[82vh] w-auto max-w-none object-contain object-bottom grayscale contrast-115 drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)]"
            />
          </div>

          {/* Left-Side Developer Content */}
          <div className="relative z-20 mx-auto h-full max-w-[1440px] px-6 sm:px-12 lg:px-16 pt-24 pb-20 flex items-center justify-start pointer-events-none">
            <div className="w-full sm:w-[44%] lg:w-[34%] text-left flex flex-col items-start space-y-4 pointer-events-auto">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/8 px-3.5 py-1 font-mono-tech text-[11px] text-white/90">
                <span className="text-[#e10b27]">&lt;</span>
                Developer
                <span className="text-[#e10b27]">&nbsp;/&gt;</span>
              </span>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight leading-[1.02]">
                Python &amp;
                <br />
                Django
              </h2>

              <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-white/70">
                REST APIs · MySQL · Automation &amp; AI backends
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={onOpenHire}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#e10b27] text-white pl-5 pr-2 py-2 text-xs sm:text-sm font-semibold shadow-[0_12px_30px_rgba(225,11,39,0.42)] transition-all duration-300 hover:bg-[#c80821] hover:scale-[1.03] cursor-pointer"
                >
                  <span>Hire me</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#e10b27] transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {(['Python', 'Django', 'MySQL', 'REST APIs'] as const).map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() =>
                      handleCategoryClick(skill === 'REST APIs' ? 'automation' : 'fullstack')
                    }
                    className="rounded-full border border-white/18 bg-white/8 px-2.5 py-1 text-[11px] font-medium text-white/85 hover:bg-white/18 transition cursor-pointer"
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================= DRAGGABLE GLOWING VERTICAL DIVIDER ================= */}
        <div
          aria-hidden="true"
          style={{ left: `${splitPct}%` }}
          className="pointer-events-none absolute top-0 bottom-0 z-30 -translate-x-1/2 flex items-center justify-center"
        >
          <div className="h-full w-[2px] bg-white/90 shadow-[0_0_22px_rgba(255,255,255,0.6)]" />
          <div className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#171616] shadow-[0_8px_28px_rgba(0,0,0,0.35)] ring-1 ring-black/10">
            <ChevronLeft className="h-3.5 w-3.5 -mr-0.5" />
            <ChevronRight className="h-3.5 w-3.5 -ml-0.5" />
          </div>
        </div>

        {/* Floating "My ability card" Pill anchored near bottom center of portrait */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30">
          <button
            type="button"
            onClick={onOpenAbilityCard}
            className="group inline-flex items-center gap-2 rounded-full bg-[#171616]/90 text-[#f2efea] px-4 py-2 text-xs font-medium shadow-[0_12px_28px_rgba(0,0,0,0.38)] ring-1 ring-white/20 backdrop-blur-md transition hover:scale-105 hover:bg-[#171616] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300 transition-transform group-hover:rotate-12" />
            <span>My ability card</span>
          </button>
        </div>
      </div>

      {/* Bottom Edge Status Bar */}
      <div
        className={`relative z-30 h-11 border-t flex items-center justify-center px-4 text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-[0.2em] transition-colors duration-500 ${
          darkRoom
            ? 'bg-[#171616] border-white/10 text-white/60'
            : 'bg-[#efece8] border-black/10 text-[#171616]/65'
        }`}
      >
        <span>DRAG OR MOVE CURSOR TO EXPLORE · BENGALURU · B.E. ISE 2026</span>
      </div>
    </section>
  );
}
