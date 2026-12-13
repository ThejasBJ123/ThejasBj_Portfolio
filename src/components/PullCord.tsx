import { useRef, useState } from 'react';

interface PullCordProps {
  darkRoom: boolean;
  onToggle: () => void;
}

/**
 * Hanging braided cord with wooden teardrop handle on the top-right.
 * Clicking or pulling down stretches the cord and toggles light/dark room mode.
 */
export function PullCord({ darkRoom, onToggle }: PullCordProps) {
  const [pullOffset, setPullOffset] = useState(0);
  const [isSwinging, setIsSwinging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const dragStartY = useRef<number | null>(null);
  const didDragToggle = useRef(false);

  const triggerPull = () => {
    setPullOffset(34);
    setIsSwinging(false);
    onToggle();
    window.setTimeout(() => {
      setPullOffset(0);
      setIsSwinging(true);
    }, 140);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartY.current = e.clientY;
    didDragToggle.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartY.current === null) return;
    const delta = Math.max(0, Math.min(48, e.clientY - dragStartY.current));
    setPullOffset(delta);
    if (delta > 24 && !didDragToggle.current) {
      didDragToggle.current = true;
      onToggle();
    }
  };

  const handlePointerUp = () => {
    if (dragStartY.current === null) return;
    dragStartY.current = null;
    if (!didDragToggle.current) {
      triggerPull();
    } else {
      setPullOffset(0);
      setIsSwinging(true);
    }
  };

  return (
    <div className="fixed top-0 right-4 sm:right-8 z-50 flex flex-col items-center select-none">
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={darkRoom ? 'Pull cord to turn lights on' : 'Pull cord to turn lights off'}
        title={darkRoom ? 'Pull cord: Lights On' : 'Pull cord: Lights Off'}
        className={`group relative flex flex-col items-center cursor-grab active:cursor-grabbing focus:outline-none ${
          isSwinging ? 'cord-sway' : ''
        }`}
        onAnimationEnd={() => setIsSwinging(false)}
      >
        {/* Braided cord SVG */}
        <svg
          width="14"
          height={158 + pullOffset}
          viewBox={`0 0 14 ${158 + pullOffset}`}
          className="transition-[height] duration-150 ease-out drop-shadow-[1px_3px_3px_rgba(0,0,0,0.22)]"
        >
          <defs>
            <pattern id="braidPattern" width="6" height="10" patternUnits="userSpaceOnUse">
              <rect width="6" height="10" fill="#d7cfc2" />
              <path d="M0 0 L6 5 L0 10" stroke="#b6ab99" strokeWidth="1.2" fill="none" />
              <path d="M6 0 L0 5 L6 10" stroke="#ece6db" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect x="5" y="0" width="4" height={158 + pullOffset} rx="2" fill="url(#braidPattern)" />
        </svg>

        {/* Brass collar */}
        <span className="h-2 w-2.5 rounded-t-sm bg-gradient-to-r from-[#8d6d34] via-[#d9b86c] to-[#7a5b24] shadow-sm" />

        {/* Wooden teardrop handle */}
        <span className="relative -mt-0.5 block h-7 w-4 rounded-b-full rounded-t-[60%] bg-gradient-to-br from-[#8c4b27] via-[#5e2d14] to-[#2e1407] shadow-[0_6px_12px_rgba(0,0,0,0.38)] ring-1 ring-black/20 transition-transform duration-150 group-hover:scale-105">
          <span className="absolute top-1.5 left-1 h-3 w-1 rounded-full bg-white/25 blur-[0.5px]" />
        </span>

        {/* Subtle tooltip */}
        <span
          className={`pointer-events-none mt-2 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium tracking-wide transition-all duration-200 ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
          } ${
            darkRoom
              ? 'bg-white/15 text-[#f2efea] backdrop-blur-md'
              : 'bg-[#171616] text-[#efece8]'
          }`}
        >
          {darkRoom ? 'Pull · Lights on' : 'Pull · Lights off'}
        </span>
      </button>
    </div>
  );
}
