import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ArrowUp } from 'lucide-react';
import { DOORS, DoorId } from './data/portfolioData';
import { AmbientCanvas } from './components/AmbientCanvas';
import { Navbar } from './components/Navbar';
import { PullCord } from './components/PullCord';
import { HeroSection } from './components/HeroSection';
import { DoorsSection } from './components/DoorsSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { StoryTimeline } from './components/StoryTimeline';
import { FooterCTA } from './components/FooterCTA';
import { HireModal } from './components/HireModal';
import { AbilityCardModal } from './components/AbilityCardModal';

export function App() {
  const [darkRoom, setDarkRoom] = useState(false);
  const [activeDoor, setActiveDoor] = useState<DoorId | null>(null);
  const [enteringDoor, setEnteringDoor] = useState<DoorId | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [hireOpen, setHireOpen] = useState(false);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);

  // Sync dark-room theme class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark-room', darkRoom);
  }, [darkRoom]);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
      const storyEl = document.getElementById('story');
      if (storyEl) {
        const rect = storyEl.getBoundingClientRect();
        setActiveSection(rect.top < window.innerHeight * 0.5 ? 'story' : 'home');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToElement = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -40, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnterDoor = (doorId: DoorId) => {
    if (enteringDoor) return;
    setEnteringDoor(doorId);
    window.setTimeout(() => {
      setActiveDoor(doorId);
      setEnteringDoor(null);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 520);
  };

  const handleSelectDoorDirect = (doorId: DoorId) => {
    if (activeDoor) {
      setActiveDoor(doorId);
      scrollToTop();
    } else {
      handleEnterDoor(doorId);
    }
  };

  const handleBackToDoors = () => {
    setActiveDoor(null);
    window.setTimeout(() => {
      scrollToElement('doors');
    }, 60);
  };

  const handleNavigateHome = () => {
    if (activeDoor) {
      setActiveDoor(null);
      window.setTimeout(scrollToTop, 60);
    } else {
      scrollToTop();
    }
  };

  const handleNavigateSection = (sectionId: string) => {
    if (activeDoor) {
      setActiveDoor(null);
      window.setTimeout(() => scrollToElement(sectionId), 80);
    } else {
      scrollToElement(sectionId);
    }
  };

  const currentDoor = activeDoor ? DOORS.find((d) => d.id === activeDoor) ?? null : null;

  return (
    <div className="plaster-bg min-h-screen text-[var(--text-primary)] relative selection:bg-[#5d6e58] selection:text-white">
      {/* Subtle 3D Three.js WebGL Ambient Scene */}
      <AmbientCanvas darkRoom={darkRoom} />

      {/* Top Navigation */}
      <Navbar
        activeSection={activeSection}
        activeDoor={activeDoor}
        darkRoom={darkRoom}
        onNavigateHome={handleNavigateHome}
        onSelectDoor={handleSelectDoorDirect}
        onNavigateSection={handleNavigateSection}
        onOpenHire={() => setHireOpen(true)}
      />

      {/* Interactive Hanging Pull-Cord */}
      <PullCord darkRoom={darkRoom} onToggle={() => setDarkRoom((v) => !v)} />

      {/* Main Content */}
      <main>
        {currentDoor ? (
          <ProjectShowcase
            door={currentDoor}
            darkRoom={darkRoom}
            onBackToDoors={handleBackToDoors}
            onSwitchDoor={(doorId) => {
              setActiveDoor(doorId);
              scrollToTop();
            }}
            onOpenHire={() => setHireOpen(true)}
          />
        ) : (
          <>
            <HeroSection
              darkRoom={darkRoom}
              onOpenHire={() => setHireOpen(true)}
              onSeeWork={() => scrollToElement('doors')}
              onOpenAbilityCard={() => setAbilityOpen(true)}
            />

            <DoorsSection
              darkRoom={darkRoom}
              enteringDoor={enteringDoor}
              onEnterDoor={handleEnterDoor}
            />

            <StoryTimeline darkRoom={darkRoom} />
          </>
        )}

        <FooterCTA
          onOpenHire={() => setHireOpen(true)}
          onSeeWork={() => handleNavigateSection('doors')}
          onSelectDoor={handleSelectDoorDirect}
          onNavigateHome={handleNavigateHome}
          onNavigateStory={() => handleNavigateSection('story')}
          onOpenAbilityCard={() => setAbilityOpen(true)}
          onBackToTop={scrollToTop}
        />
      </main>

      {/* Floating Scroll-to-Top Circle */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={`fixed bottom-6 right-5 sm:right-7 z-40 flex h-10 w-10 items-center justify-center rounded-full shadow-lg transition hover:scale-110 cursor-pointer ${
            darkRoom
              ? 'bg-[#f2efea] text-[#171616]'
              : 'bg-[#171616] text-[#f2efea]'
          }`}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Modals */}
      <AbilityCardModal
        open={abilityOpen}
        onClose={() => setAbilityOpen(false)}
        onOpenHire={() => setHireOpen(true)}
      />
      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </div>
  );
}

export default App;
