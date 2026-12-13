import { useState } from 'react';
import { DOORS, DoorId } from '../data/portfolioData';

interface DoorsSectionProps {
  darkRoom: boolean;
  enteringDoor: DoorId | null;
  onEnterDoor: (doorId: DoorId) => void;
}

export function DoorsSection({ darkRoom, enteringDoor, onEnterDoor }: DoorsSectionProps) {
  const [hoveredDoor, setHoveredDoor] = useState<DoorId | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section
      id="doors"
      onMouseMove={handleMouseMove}
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 overflow-hidden"
    >
      {/* Floating "Click to enter" tooltip following cursor over doors */}
      {hoveredDoor && !enteringDoor && (
        <div
          style={{
            left: cursorPos.x + 16,
            top: cursorPos.y - 12,
          }}
          className="pointer-events-none fixed z-50 hidden md:flex items-center gap-1.5 rounded-full bg-[#171616] px-3.5 py-1.5 text-xs font-medium text-[#f2efea] shadow-xl ring-1 ring-white/15"
        >
          <span>Click to enter</span>
        </div>
      )}

      {/* White portal zoom flash overlay when walking through a door */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-50 bg-[#f7f4f0] transition-opacity duration-500 ${
          enteringDoor ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)] mb-3">
            Select a discipline
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            Magic happens behind the doors
          </h2>
        </div>

        {/* 4 Arched 3D Doors */}
        <div
          className={`door-stage grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 items-end max-w-5xl mx-auto transition-transform duration-700 ease-in ${
            enteringDoor ? 'scale-[1.45]' : 'scale-100'
          }`}
        >
          {DOORS.map((door) => {
            const isOpen = enteringDoor === door.id;
            const isHovered = hoveredDoor === door.id;

            return (
              <div
                key={door.id}
                className="door-group relative flex flex-col items-center"
                onMouseEnter={() => setHoveredDoor(door.id)}
                onMouseLeave={() => setHoveredDoor(null)}
              >
                {/* Wall light halo behind each arch */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-t-full blur-2xl transition-opacity duration-500"
                  style={{
                    background: door.glowColor,
                    opacity: isHovered || isOpen ? 0.95 : 0.35,
                  }}
                />

                {/* Outer White Arch Frame */}
                <button
                  type="button"
                  onClick={() => onEnterDoor(door.id)}
                  aria-label={`Open ${door.navLabel} door`}
                  className={`relative w-full aspect-[1/1.78] p-2 sm:p-2.5 door-frame-arch cursor-pointer focus:outline-none transition-shadow duration-300 ${
                    darkRoom
                      ? 'bg-gradient-to-b from-[#ebe7e0] to-[#cfc8be] shadow-[0_24px_50px_rgba(0,0,0,0.65)]'
                      : 'bg-gradient-to-b from-white to-[#e8e3dc] shadow-[0_20px_45px_rgba(0,0,0,0.14)]'
                  }`}
                >
                  {/* Inner Doorway Portal (bright glowing space behind door) */}
                  <div className="relative h-full w-full overflow-hidden door-frame-arch bg-gradient-to-b from-white via-[#fcfbf9] to-[#f1ede6] shadow-inner">
                    {/* Subtle depth lines inside doorway */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isHovered || isOpen ? 'opacity-100' : 'opacity-40'
                      }`}
                      style={{
                        background:
                          'radial-gradient(circle at 50% 45%, rgba(255,255,255,1) 0%, rgba(242,238,232,0.85) 75%)',
                      }}
                    />

                    {/* Swinging 3D Ribbed Door Leaf */}
                    <div
                      className={`door-leaf relative h-full w-full flex flex-col items-center justify-between py-10 sm:py-14 px-3 ${
                        isOpen ? 'door-open' : ''
                      }`}
                      style={{
                        backgroundColor: door.doorColor,
                        boxShadow: isOpen
                          ? '18px 0 35px rgba(0,0,0,0.42)'
                          : 'inset -3px 0 8px rgba(0,0,0,0.3)',
                      }}
                    >
                      {/* Brass Nameplate */}
                      <div className="brass-plate relative mt-6 sm:mt-8 w-[82%] rounded-[3px] px-2 py-2 sm:py-2.5 text-center border border-[#9a7b3b]/40">
                        <span className="absolute left-1.5 top-1/2 -translate-y-1/2 h-1 w-1 rounded-full bg-[#6d511f]/70" />
                        <span className="absolute right-1.5 top-1/2 -translate-y-1/2 h-1 w-1 rounded-full bg-[#6d511f]/70" />
                        <p className="font-display text-[9px] sm:text-[11px] font-bold tracking-[0.08em] text-[#1c1710] leading-tight uppercase">
                          {door.plateLines[0]}
                          {door.plateLines[1] && (
                            <>
                              <br />
                              {door.plateLines[1]}
                            </>
                          )}
                        </p>
                      </div>

                      {/* Brass Handle + Keyhole */}
                      <div className="self-end mr-2 sm:mr-3 mb-10 sm:mb-14 flex flex-col items-end gap-2">
                        <div className="relative flex items-center">
                          <span className="brass-handle h-3 sm:h-3.5 w-8 sm:w-10 rounded-full -mr-1.5 z-10" />
                          <span className="brass-handle h-5 sm:h-6 w-5 sm:w-6 rounded-full border border-[#846221]/40" />
                        </div>
                        <div className="brass-handle h-4 sm:h-5 w-2.5 sm:w-3 rounded-full mr-1.5 flex items-center justify-center">
                          <span className="h-2 w-0.5 rounded-full bg-[#241a08]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Room Skirting / Baseboard & Floor */}
      <div
        aria-hidden="true"
        className={`mx-auto max-w-6xl mt-0 h-3 rounded-sm border-y transition-colors ${
          darkRoom
            ? 'bg-[#2a2726] border-white/10'
            : 'bg-[#f8f6f2] border-black/8 shadow-sm'
        }`}
      />
      <div
        aria-hidden="true"
        className="mx-auto max-w-6xl h-10 opacity-75"
        style={{
          background: darkRoom
            ? 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 100%)'
            : 'linear-gradient(90deg, rgba(226, 166, 128, 0.38) 0%, rgba(249, 247, 244, 0.9) 45%, rgba(255, 255, 255, 0.7) 100%)',
        }}
      />
    </section>
  );
}
