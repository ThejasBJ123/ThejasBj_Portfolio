import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowUp } from 'lucide-react';
import { DoorId, PageRoute, ROUTE_PATHS } from './data/portfolioData';
import { AmbientCanvas } from './components/AmbientCanvas';
import { Navbar } from './components/Navbar';
import { PullCord } from './components/PullCord';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { RecentProjectsSection } from './components/RecentProjectsSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { StoryPage } from './components/StoryPage';
import { FooterCTA } from './components/FooterCTA';
import { HireModal } from './components/HireModal';
import { AbilityCardModal } from './components/AbilityCardModal';

gsap.registerPlugin(ScrollTrigger);

function routeFromPathname(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const match = (Object.entries(ROUTE_PATHS) as [PageRoute, string][]).find(
    ([, path]) => path === clean,
  );
  return match ? match[0] : 'home';
}

export function App() {
  const [darkRoom, setDarkRoom] = useState(false);
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    routeFromPathname(window.location.pathname),
  );
  const [activeHomeSection, setActiveHomeSection] = useState('home');
  const [hireOpen, setHireOpen] = useState(false);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);

  // Sync dark-room theme class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark-room', darkRoom);
  }, [darkRoom]);

  // Initialize Lenis synced 1:1 with GSAP ticker + ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
      const midY = window.innerHeight * 0.45;
      const projectsEl = document.getElementById('projects');
      const processEl = document.getElementById('process');

      if (projectsEl && projectsEl.getBoundingClientRect().top < midY) {
        setActiveHomeSection('projects');
      } else if (processEl && processEl.getBoundingClientRect().top < midY) {
        setActiveHomeSection('process');
      } else {
        setActiveHomeSection('home');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onPopState = () => {
      setCurrentRoute(routeFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('popstate', onPopState);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Refresh ScrollTrigger when switching pages so scroll positions recalibrate smoothly
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [currentRoute]);

  const scrollToTop = useCallback((instant = false) => {
    if (lenisRef.current && !instant) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else if (lenisRef.current && instant) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: instant ? 'auto' : 'smooth' });
    }
  }, []);

  const scrollToElement = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -40, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const navigateToRoute = useCallback(
    (route: PageRoute, scrollTargetId?: string) => {
      const targetPath = ROUTE_PATHS[route];
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }

      if (route === currentRoute) {
        if (scrollTargetId) {
          scrollToElement(scrollTargetId);
        } else {
          scrollToTop(false);
        }
        return;
      }

      setCurrentRoute(route);
      scrollToTop(true);

      if (scrollTargetId) {
        window.setTimeout(() => {
          scrollToElement(scrollTargetId);
        }, 90);
      }
    },
    [currentRoute, scrollToElement, scrollToTop],
  );

  const handleOpenCategory = useCallback(
    (doorId: DoorId) => navigateToRoute(doorId),
    [navigateToRoute],
  );

  return (
    <div className="plaster-bg min-h-screen text-[var(--text-primary)] relative selection:bg-[#5d6e58] selection:text-white">
      {/* Subtle 3D Three.js WebGL Ambient Scene */}
      <AmbientCanvas darkRoom={darkRoom} />

      {/* Top Navigation */}
      <Navbar
        currentRoute={currentRoute}
        activeHomeSection={activeHomeSection}
        darkRoom={darkRoom}
        onNavigateRoute={navigateToRoute}
        onOpenHire={() => setHireOpen(true)}
      />

      {/* Interactive Hanging Pull-Cord */}
      <PullCord darkRoom={darkRoom} onToggle={() => setDarkRoom((v) => !v)} />

      {/* Main Content with Smooth Page Transition */}
      <main>
        <div key={currentRoute} className="animate-page-enter">
          {currentRoute === 'home' && (
            <>
              <HeroSection
                darkRoom={darkRoom}
                onOpenHire={() => setHireOpen(true)}
                onSeeWork={() => scrollToElement('projects')}
                onOpenAbilityCard={() => setAbilityOpen(true)}
                onOpenCategory={handleOpenCategory}
              />

              <ProcessSection darkRoom={darkRoom} />

              <RecentProjectsSection
                darkRoom={darkRoom}
                onOpenCategoryPage={handleOpenCategory}
                onOpenHire={() => setHireOpen(true)}
              />
            </>
          )}

          {currentRoute === 'story' && (
            <StoryPage darkRoom={darkRoom} onBackHome={() => navigateToRoute('home')} />
          )}

          {currentRoute !== 'home' && currentRoute !== 'story' && (
            <ProjectShowcase
              categoryId={currentRoute}
              darkRoom={darkRoom}
              onBackHome={() => navigateToRoute('home')}
              onSelectCategory={handleOpenCategory}
              onOpenHire={() => setHireOpen(true)}
            />
          )}
        </div>

        <FooterCTA
          onOpenHire={() => setHireOpen(true)}
          onSeeWork={() => navigateToRoute('home', 'projects')}
          onSelectDoor={handleOpenCategory}
          onNavigateHome={() => navigateToRoute('home')}
          onNavigateStory={() => navigateToRoute('story')}
          onOpenAbilityCard={() => setAbilityOpen(true)}
          onBackToTop={() => scrollToTop(false)}
        />
      </main>

      {/* Floating Scroll-to-Top Circle */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => scrollToTop(false)}
          aria-label="Scroll to top"
          className={`fixed bottom-6 right-5 sm:right-7 z-40 flex h-10 w-10 items-center justify-center rounded-full shadow-lg transition-transform duration-300 hover:scale-110 cursor-pointer ${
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
