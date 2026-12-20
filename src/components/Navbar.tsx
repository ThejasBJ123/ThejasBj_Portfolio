import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DOORS, DoorId, PageRoute, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  currentRoute: PageRoute;
  activeHomeSection: string;
  darkRoom: boolean;
  onNavigateRoute: (route: PageRoute, scrollTargetId?: string) => void;
  onOpenHire: () => void;
}

function formatBengaluruClock(date: Date) {
  const timePart = new Intl.DateTimeFormat('en-US', {
    timeZone: PROFILE.timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(date)
    .replace(' ', '')
    .toLowerCase();

  const datePart = new Intl.DateTimeFormat('en-GB', {
    timeZone: PROFILE.timezone,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);

  return { timePart, datePart };
}

export function Navbar({
  currentRoute,
  activeHomeSection,
  darkRoom,
  onNavigateRoute,
  onOpenHire,
}: NavbarProps) {
  const [now, setNow] = useState(() => new Date());
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const { timePart, datePart } = formatBengaluruClock(now);

  const navTextClass = darkRoom
    ? 'text-[#f2efea]/75 hover:text-[#f2efea]'
    : 'text-[#171616]/75 hover:text-[#171616]';

  const activeTextClass = darkRoom
    ? 'text-[#f2efea] font-semibold underline decoration-1 underline-offset-4'
    : 'text-[#171616] font-semibold underline decoration-1 underline-offset-4';

  const handleLinkClick = (route: PageRoute, scrollTargetId?: string) => {
    setMobileOpen(false);
    onNavigateRoute(route, scrollTargetId);
  };

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6 lg:pr-20 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex h-12 max-w-[1360px] items-center justify-between rounded-full border px-4 sm:px-6 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-colors duration-500 ${
          darkRoom
            ? 'bg-[#1a1919]/82 border-white/15 text-[#f2efea]'
            : 'bg-[#f5f2ee]/88 border-black/10 text-[#171616]'
        }`}
      >
        {/* Left Brand Mark + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden rounded-full p-1 transition hover:bg-black/8"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="inline-flex items-center gap-2 font-display text-xs sm:text-[13px] font-extrabold tracking-tight uppercase cursor-pointer"
          >
            <span>THEJAS B.J.</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </button>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 text-[12.5px] font-medium">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`cursor-pointer transition-colors duration-200 ${
              currentRoute === 'home' && activeHomeSection !== 'process'
                ? activeTextClass
                : navTextClass
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('home', 'process')}
            className={`cursor-pointer transition-colors duration-200 ${
              currentRoute === 'home' && activeHomeSection === 'process'
                ? activeTextClass
                : navTextClass
            }`}
          >
            Process
          </button>

          {DOORS.map((door) => (
            <button
              key={door.id}
              type="button"
              onClick={() => handleLinkClick(door.id as DoorId)}
              className={`cursor-pointer transition-colors duration-200 ${
                currentRoute === door.id ? activeTextClass : navTextClass
              }`}
            >
              {door.navLabel}
            </button>
          ))}

          <button
            type="button"
            onClick={() => handleLinkClick('story')}
            className={`cursor-pointer transition-colors duration-200 ${
              currentRoute === 'story' ? activeTextClass : navTextClass
            }`}
          >
            My story
          </button>

          <button
            type="button"
            onClick={onOpenHire}
            className={`cursor-pointer transition-colors duration-200 ${navTextClass}`}
          >
            Contact
          </button>
        </nav>

        {/* Right Local Time Pill */}
        <div
          className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] shrink-0 transition-colors duration-500 ${
            darkRoom
              ? 'border-white/15 bg-white/6 text-[#f2efea]/80'
              : 'border-black/10 bg-black/[0.03] text-[#171616]/75'
          }`}
        >
          <span className="opacity-70 hidden sm:inline">Local time</span>
          <span className="font-semibold text-[var(--text-primary)]">{timePart}</span>
          <span className="opacity-40 hidden md:inline">·</span>
          <span className="hidden md:inline opacity-80">{datePart}</span>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className={`pointer-events-auto lg:hidden mt-2 mx-auto max-w-[1360px] rounded-2xl border px-5 py-4 space-y-2.5 text-sm font-medium shadow-xl backdrop-blur-xl ${
            darkRoom
              ? 'bg-[#1a1919]/95 border-white/15 text-[#f2efea]'
              : 'bg-[#f5f2ee]/95 border-black/10 text-[#171616]'
          }`}
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="block w-full text-left py-1"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'process')}
            className="block w-full text-left py-1"
          >
            Process
          </button>
          {DOORS.map((door) => (
            <button
              key={door.id}
              type="button"
              onClick={() => handleLinkClick(door.id as DoorId)}
              className="block w-full text-left py-1"
            >
              {door.navLabel}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick('story')}
            className="block w-full text-left py-1"
          >
            My story
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenHire();
            }}
            className="block w-full text-left py-1"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
