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
    : 'text-[#171616]/70 hover:text-[#171616]';

  const activeTextClass = darkRoom
    ? 'text-[#f2efea] underline decoration-1 underline-offset-4'
    : 'text-[#171616] underline decoration-1 underline-offset-4';

  const handleLinkClick = (route: PageRoute, scrollTargetId?: string) => {
    setMobileOpen(false);
    onNavigateRoute(route, scrollTargetId);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-500 backdrop-blur-md ${
        darkRoom
          ? 'bg-[#171616]/80 border-b border-white/10'
          : 'bg-[#efece8]/85 border-b border-black/8'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8">
        {/* Mobile Brand + Menu toggle */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-lg p-1.5 transition hover:bg-black/5 dark:hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="font-display text-sm font-semibold tracking-tight"
          >
            {PROFILE.brandMark}
          </button>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium mx-auto">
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

        {/* Local Time Pill */}
        <div
          className={`mr-10 sm:mr-14 flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] sm:text-xs transition-colors duration-500 ${
            darkRoom
              ? 'border-white/15 bg-white/5 text-[#f2efea]/80'
              : 'border-black/12 bg-black/[0.03] text-[#171616]/75'
          }`}
        >
          <span className="opacity-70">Local time</span>
          <span className="font-semibold text-[var(--text-primary)]">{timePart}</span>
          <span className="opacity-40">·</span>
          <span className="hidden sm:inline opacity-80">{datePart}</span>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className={`lg:hidden border-t px-5 py-4 space-y-2.5 text-sm font-medium ${
            darkRoom ? 'bg-[#171616] border-white/10' : 'bg-[#efece8] border-black/10'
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
